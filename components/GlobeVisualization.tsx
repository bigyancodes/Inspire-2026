'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';

type Region = 'All' | 'GCC' | 'APAC' | 'Europe' | 'Americas';
type Vector = [number, number, number];
type View = { longitude: number; latitude: number };

const destinations = [
  { name: 'United Arab Emirates', city: 'Dubai', latitude: 25.20, longitude: 55.27, region: 'GCC' },
  { name: 'Saudi Arabia', city: 'Riyadh', latitude: 24.71, longitude: 46.68, region: 'GCC' },
  { name: 'Qatar', city: 'Doha', latitude: 25.29, longitude: 51.53, region: 'GCC' },
  { name: 'Oman', city: 'Muscat', latitude: 23.59, longitude: 58.41, region: 'GCC' },
  { name: 'Bahrain', city: 'Manama', latitude: 26.22, longitude: 50.59, region: 'GCC' },
  { name: 'Kuwait', city: 'Kuwait City', latitude: 29.38, longitude: 47.98, region: 'GCC' },
  { name: 'Brunei Darussalam', city: 'Bandar Seri Begawan', latitude: 4.90, longitude: 114.94, region: 'APAC' },
  { name: 'Malaysia', city: 'Kuala Lumpur', latitude: 3.14, longitude: 101.69, region: 'APAC' },
  { name: 'Japan', city: 'Tokyo', latitude: 35.68, longitude: 139.69, region: 'APAC' },
  { name: 'Poland', city: 'Warsaw', latitude: 52.23, longitude: 21.01, region: 'Europe' },
] as const;

const HOME: View = { longitude: 80, latitude: 23 };
const HUB = { latitude: 27.7172, longitude: 85.3240 };
const RAD = Math.PI / 180;
const RADIUS = 192.5;

function coordinates(latitude: number, longitude: number): Vector {
  const lat = latitude * RAD;
  const lon = longitude * RAD;
  return [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];
}

function basis(view: View): [Vector, Vector, Vector] {
  const lon = view.longitude * RAD;
  const lat = view.latitude * RAD;
  return [
    [-Math.sin(lon), 0, Math.cos(lon)],
    [-Math.sin(lat) * Math.cos(lon), Math.cos(lat), -Math.sin(lat) * Math.sin(lon)],
    [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)],
  ];
}

function dot(a: Vector, b: Vector) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function project(point: Vector, view: View, altitude = 1) {
  const [east, north, front] = basis(view);
  return { x: 250 + RADIUS * dot(point, east) * altitude, y: 250 - RADIUS * dot(point, north) * altitude, visible: dot(point, front) > 0.035 };
}

function journeyPoint(latitude: number, longitude: number, progress: number, view: View) {
  const start = coordinates(HUB.latitude, HUB.longitude);
  const end = coordinates(latitude, longitude);
  const angle = Math.acos(Math.min(1, Math.max(-1, dot(start, end))));
  const a = Math.sin((1 - progress) * angle) / Math.sin(angle);
  const b = Math.sin(progress * angle) / Math.sin(angle);
  const point: Vector = [a * start[0] + b * end[0], a * start[1] + b * end[1], a * start[2] + b * end[2]];
  return project(point, view, 1 + 0.13 * Math.sin(progress * Math.PI));
}

function route(latitude: number, longitude: number, view: View, progress = 1) {
  let path = '';
  let penDown = false;
  for (let step = 0; step <= 48; step++) {
    const t = step / 48 * progress;
    const position = journeyPoint(latitude, longitude, t, view);
    if (!position.visible) { penDown = false; continue; }
    path += `${penDown ? 'L' : 'M'}${position.x.toFixed(2)},${position.y.toFixed(2)} `;
    penDown = true;
  }
  return path;
}

// Ray-cast a sphere from a full-screen quad. Surface UVs and map markers use
// the same geographic basis, so locations stay attached when the globe turns.
const VERTEX = `attribute vec2 position;
varying vec2 uv;
void main() { uv = position; gl_Position = vec4(position, 0.0, 1.0); }`;
const FRAGMENT = `precision highp float;
varying vec2 uv;
uniform sampler2D earth;
uniform vec3 east;
uniform vec3 north;
uniform vec3 front;
void main() {
  vec2 p = uv / 0.77;
  float r2 = dot(p, p);
  if (r2 > 1.0) {
    float halo = exp(-(sqrt(r2) - 1.0) * 44.0) * 0.22;
    gl_FragColor = vec4(0.16, 0.60, 0.78, halo);
    return;
  }
  vec3 normal = vec3(p, sqrt(1.0 - r2));
  vec3 world = normal.x * east + normal.y * north + normal.z * front;
  vec2 tex = vec2(atan(world.z, world.x) / 6.28318530718 + 0.5, 0.5 - asin(clamp(world.y, -1.0, 1.0)) / 3.14159265359);
  vec3 color = texture2D(earth, tex).rgb;
  vec3 light = normalize(vec3(-0.48, 0.62, 0.82));
  float diffuse = max(dot(normal, light), 0.0);
  color *= 0.25 + 0.95 * diffuse;
  float ocean = smoothstep(0.01, 0.12, color.b - color.r);
  float specular = pow(max(dot(reflect(-light, normal), vec3(0.0, 0.0, 1.0)), 0.0), 36.0);
  color += vec3(0.44, 0.65, 0.75) * specular * ocean * 0.3;
  float atmosphere = pow(1.0 - normal.z, 3.2);
  color = mix(color, vec3(0.12, 0.48, 0.68), atmosphere * 0.52);
  float alpha = 1.0 - smoothstep(0.994, 1.0, r2);
  gl_FragColor = vec4(color, alpha);
}`;

function createRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) return null;
  const shader = (type: number, source: string) => {
    const result = gl.createShader(type);
    if (!result) throw new Error('Globe shader unavailable');
    gl.shaderSource(result, source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
      gl.deleteShader(result);
      throw new Error('Globe shader compilation failed');
    }
    return result;
  };
  const vertex = shader(gl.VERTEX_SHADER, VERTEX);
  const fragment = shader(gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!program) throw new Error('Globe program unavailable');
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Globe linking failed');
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program, 'earth'), 0);
  const east = gl.getUniformLocation(program, 'east');
  const north = gl.getUniformLocation(program, 'north');
  const front = gl.getUniformLocation(program, 'front');
  return {
    draw(view: View) {
      const size = Math.min(1200, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2)));
      if (canvas.width !== size) { canvas.width = size; canvas.height = size; }
      gl.viewport(0, 0, size, size);
      const axes = basis(view);
      gl.uniform3fv(east, axes[0]);
      gl.uniform3fv(north, axes[1]);
      gl.uniform3fv(front, axes[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    },
    dispose() {
      gl.deleteTexture(texture); gl.deleteBuffer(buffer);
      gl.deleteProgram(program); gl.deleteShader(vertex); gl.deleteShader(fragment);
    },
  };
}

export default function GlobeVisualization() {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className="relative h-full w-full overflow-hidden">
            {/* Video Container with Masking for Edge Blending */}
            <div
                className={`relative h-full w-full transition-opacity duration-1000 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                style={{
                    maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)'
                }}
            >
                <video
                    className="h-full w-full object-cover scale-110" // Slight scale to ensure coverage during movement
                    autoPlay
                    loop
                    muted
                    playsInline
                    onPlay={() => setIsLoaded(true)}
                    src="/videos/globe.mp4"
                />

                {/* Subtle Vignette Overlay for Depth */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(15,23,42,0.2)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.4)_100%)]" />
            </div>
        </div>
    );
}

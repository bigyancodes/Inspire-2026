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

export default function GlobeVisualization({ region = 'All' }: { region?: Region }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<ReturnType<typeof createRenderer>>(null);
  const viewRef = useRef(HOME);
  const panelRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState({ view: HOME, index: 0, progress: 0, cycle: 0 });
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const effectId = useId().replace(/:/g, '');
  const clockRef = useRef(0);
  const visibleDestinations = useMemo(() => destinations.filter(item => region === 'All' || item.region === region), [region]);
  const selected = visibleDestinations[frame.index % visibleDestinations.length] ?? destinations[0];
  const { view, progress } = frame;
  const hub = project(coordinates(HUB.latitude, HUB.longitude), view);
  const destination = project(coordinates(selected.latitude, selected.longitude), view);
  const flight = Math.max(0, Math.min(1, (progress - 0.1) / 0.66));
  const arrival = flight === 1;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    const texture = new window.Image();
    const resize = new ResizeObserver(() => rendererRef.current?.draw(viewRef.current));
    resize.observe(canvas);
    texture.onload = () => {
      if (disposed) return;
      try {
        rendererRef.current = createRenderer(canvas, texture);
        if (!rendererRef.current) { setStatus('fallback'); return; }
        rendererRef.current.draw(viewRef.current);
        setStatus('ready');
      } catch { setStatus('fallback'); }
    };
    texture.onerror = () => { if (!disposed) setStatus('fallback'); };
    const lost = (event: Event) => { event.preventDefault(); setStatus('fallback'); };
    canvas.addEventListener('webglcontextlost', lost);
    texture.src = '/images/earth-day.jpg';
    return () => {
      disposed = true;
      texture.onload = null; texture.onerror = null;
      resize.disconnect();
      canvas.removeEventListener('webglcontextlost', lost);
      rendererRef.current?.dispose();
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    clockRef.current = 0;
    setFrame({ view: HOME, index: 0, progress: 0, cycle: 0 });
    viewRef.current = HOME;
    rendererRef.current?.draw(HOME);
  }, [region]);

  // One clock drives the globe, the route tracer, the travelling particles and
  // the arrival pulse. Stop spending frames when off-screen or in a hidden tab.
  useEffect(() => {
    if (status !== 'ready' || paused || reducedMotion || !visibleDestinations.length) return;
    let request = 0;
    let last = 0;
    let lastPaint = 0;
    let inView = false;
    const observer = new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
    }, { threshold: 0.1 });
    if (panelRef.current) observer.observe(panelRef.current);
    const animate = (now: number) => {
      request = window.requestAnimationFrame(animate);
      if (!inView || document.hidden) { last = 0; return; }
      if (!last) last = now;
      const delta = Math.min(now - last, 80);
      last = now;
      clockRef.current += delta;
      if (now - lastPaint < 32) return;
      const elapsed = now - lastPaint;
      lastPaint = now;
      const cycle = Math.floor(clockRef.current / 4800);
      const index = cycle % visibleDestinations.length;
      const progress = clockRef.current % 4800 / 4800;
      const country = visibleDestinations[index];
      const targetLongitude = (HUB.longitude + country.longitude) / 2 + Math.sin(progress * Math.PI) * 4;
      const targetLatitude = 21 + Math.sin(clockRef.current / 14000) * 4;
      const blend = 1 - Math.exp(-Math.min(elapsed, 80) / 650);
      const current = viewRef.current;
      const next = {
        longitude: current.longitude + (targetLongitude - current.longitude) * blend,
        latitude: current.latitude + (targetLatitude - current.latitude) * blend,
      };
      viewRef.current = next;
      rendererRef.current?.draw(next);
      setFrame({ view: next, index, progress, cycle });
    };
    request = window.requestAnimationFrame(animate);
    return () => { window.cancelAnimationFrame(request); observer.disconnect(); };
  }, [status, paused, reducedMotion, visibleDestinations]);

  return (
    <div ref={panelRef} className={`inspire-globe-panel ${paused || reducedMotion ? 'is-paused' : ''}`}>
      <div className="inspire-globe-header">
        <div><span className="inspire-globe-eyebrow">From Nepal, across the world</span><p>One connection. A new possibility.</p></div>
        <span className="inspire-network-status"><i /> Global connections</span>
      </div>
      <div className="inspire-globe-stage" role="img" aria-label={`Animated network from Kathmandu to ${visibleDestinations.map(item => item.name).join(', ')}`}>
        <div className="inspire-globe-orbit" aria-hidden="true" />
        <canvas ref={canvasRef} className={`inspire-globe-canvas ${status === 'ready' ? 'is-ready' : ''}`} aria-hidden="true" />
        {status === 'loading' && <div className="inspire-globe-loading" role="status">Preparing the globe…</div>}
        {status === 'fallback' && <div className="inspire-globe-fallback"><span>NEPAL → THE WORLD</span><p>Connected across GCC, Asia Pacific and Europe.</p><p>10 destinations. One connected network.</p></div>}
        {status === 'ready' && <>
          <svg className="inspire-globe-routes" viewBox="0 0 500 500" fill="none" aria-hidden="true">
            <defs>
              <filter id={`${effectId}-glow`} x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="3" /></filter>
            </defs>
            {visibleDestinations.map(item => <path key={item.name} d={route(item.latitude, item.longitude, view)} stroke="#6bd9c1" strokeWidth="0.7" opacity={item.name === selected.name ? 0.34 : 0.18} />)}
            <path className="inspire-active-route" d={route(selected.latitude, selected.longitude, view, reducedMotion ? 1 : flight)} stroke="#8bf4d0" strokeWidth="6" opacity="0.32" filter={`url(#${effectId}-glow)`} />
            <path d={route(selected.latitude, selected.longitude, view, reducedMotion ? 1 : flight)} stroke="#c4ffe7" strokeWidth="1.6" />
            {visibleDestinations.map(item => {
              const point = project(coordinates(item.latitude, item.longitude), view);
              return point.visible ? <circle key={item.name} cx={point.x} cy={point.y} r={item.name === selected.name ? 4 : 2.5} fill={item.name === selected.name ? '#e7fff3' : '#8ae5d1'} stroke="#102b36" strokeWidth="1" /> : null;
            })}
            {!reducedMotion && flight > 0 && flight < 1 && [0, 0.035, 0.07, 0.105, 0.14].map((offset, index) => {
              const position = journeyPoint(selected.latitude, selected.longitude, Math.max(0, flight - offset), view);
              return position.visible ? <g key={index} className="inspire-travelling-dot">
                {index === 0 && <circle cx={position.x} cy={position.y} r="10" fill="#5dfac4" opacity="0.6" filter={`url(#${effectId}-glow)`} />}
                <circle cx={position.x} cy={position.y} r={index === 0 ? 3.5 : 2.5 - index * 0.35} fill={index === 0 ? '#ffffff' : '#93ffd4'} opacity={1 - index * 0.18} />
              </g> : null;
            })}
            {arrival && destination.visible && <g key={frame.cycle}>
              <circle className="inspire-arrival-ring" cx={destination.x} cy={destination.y} r="6" fill="none" stroke="#9affd6" strokeWidth="1.3" />
              <circle className="inspire-arrival-ring is-delayed" cx={destination.x} cy={destination.y} r="6" fill="none" stroke="#9affd6" strokeWidth="1" />
            </g>}
            {hub.visible && <><circle className="inspire-hub-halo" cx={hub.x} cy={hub.y} r="15" fill="#56e8c1" fillOpacity="0.12" stroke="#56e8c1" strokeOpacity="0.4" /><circle cx={hub.x} cy={hub.y} r="5" fill="#78f4ca" stroke="#fff" strokeWidth="1.5" /></>}
          </svg>
          {hub.visible && <div className="inspire-globe-label is-hub" style={{ left: `${hub.x / 5}%`, top: `${hub.y / 5}%` }}><span>Kathmandu</span><strong>NEPAL HQ</strong></div>}
          {destination.visible && <div key={selected.name} className={`inspire-globe-label is-destination ${arrival ? 'has-arrived' : ''}`} style={{ left: `${destination.x / 5}%`, top: `${destination.y / 5}%` }}><span>{selected.city}</span><strong>{selected.name}</strong></div>}
        </>}
      </div>
      <div className="inspire-globe-footer">
        <div className="inspire-globe-connection"><span className="inspire-connection-caption">A world of opportunity</span><p>Kathmandu <span aria-hidden="true">→</span> <strong key={selected.name}>{selected.city}</strong></p></div>
        <div className="inspire-globe-playback"><span>{String(frame.index % visibleDestinations.length + 1).padStart(2, '0')} <i>/ {String(visibleDestinations.length).padStart(2, '0')}</i></span>{status === 'ready' && !reducedMotion && <button type="button" aria-label={paused ? 'Resume globe animation' : 'Pause globe animation'} onClick={() => setPaused(previous => !previous)}>{paused ? '▶' : 'Ⅱ'}</button>}</div>
      </div>
      <div className="inspire-connection-sequence" aria-hidden="true">{visibleDestinations.map((item, index) => <span key={item.name} className={index === frame.index % visibleDestinations.length ? 'is-current' : ''}><i style={{ transform: `scaleX(${index === frame.index % visibleDestinations.length ? progress : index < frame.index % visibleDestinations.length ? 1 : 0})` }} /></span>)}</div>
      <div className="inspire-globe-note"><span>Animated destination network</span><span>Earth imagery: NASA Blue Marble</span></div>
    </div>
  );
}

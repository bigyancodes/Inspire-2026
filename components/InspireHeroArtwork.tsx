'use client';

import { useEffect, useRef, useState } from 'react';

const regions = [
  { name: 'japan', points: '20,285 390,285 390,365 440,405 440,585 20,585', top: 285, bottom: 585, button: 'left-[2%] top-[20%] h-[27%] w-[33%]' },
  { name: 'tower', points: '775,585 775,535 820,535 820,480 838,480 838,330 846,330 846,240 853,240 853,115 880,115 880,240 891,240 891,330 900,330 900,380 1110,380 1110,585', top: 115, bottom: 585, button: 'left-[63%] top-[5%] h-[42%] w-[25%]' },
  { name: 'city', points: '1018,680 1060,680 1060,653 1140,653 1140,735 1225,735 1225,887 895,887 895,834 1018,834', top: 653, bottom: 887, button: 'left-[81%] top-[54%] h-[20%] w-[17%]' },
  { name: 'temple', points: '20,830 370,830 370,895 515,895 515,969 677,1033 677,1070 600,1050 600,1130 20,1130', top: 830, bottom: 1130, button: 'left-[2%] top-[70%] h-[26%] w-[46%]' },
  { name: 'kingdom', points: '770,815 870,815 870,942 1055,942 1055,1130 608,1130 608,1080 677,1080 677,963 720,963 720,937 770,937', top: 815, bottom: 1130, button: 'left-[51%] top-[70%] h-[26%] w-[32%]' },
] as const;

const clouds = [
  [640, 276, 180, 72], [928, 302, 185, 76], [1055, 596, 158, 73],
  [517, 898, 173, 70], [975, 905, 177, 81],
] as const;

export default function InspireHeroArtwork() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ambientAnimations = useRef<Animation[]>([]);
  const entranceAnimations = useRef<Animation[]>([]);
  const hasAppearedRef = useRef(false);
  const [activeLandmark, setActiveLandmark] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');

    const startAnimations = () => {
      if (hasAppearedRef.current) return;
      hasAppearedRef.current = true;

      if (media.matches) return;

      // 1. Ambient animations: subtle clouds + continuous airplane flight loop
      root.querySelectorAll<SVGGElement>('[data-cloud]').forEach((cloud, index) => {
        ambientAnimations.current.push(cloud.animate(
          [{ transform: 'translateX(-3px)' }, { transform: 'translateX(5px)' }],
          { duration: 7000 + index * 1300, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' },
        ));
      });

      const plane = root.querySelector<SVGGElement>('[data-plane]');
      const trail = root.querySelector<SVGPathElement>('[data-flight-trail]');
      if (plane && trail) {
        const length = trail.getTotalLength();
        const planeFrames: Keyframe[] = [];
        const trailFrames: Keyframe[] = [];
        for (let index = 0; index <= 100; index += 1) {
          const progress = index / 100;
          const point = trail.getPointAtLength(progress * length);
          const ahead = trail.getPointAtLength(Math.min(length, progress * length + 2));
          const behind = trail.getPointAtLength(Math.max(0, progress * length - 2));
          const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI;
          const opacity = Math.min(1, progress / 0.07, (1 - progress) / 0.08);
          planeFrames.push({ offset: progress * 0.78, transform: `translate(${point.x}px,${point.y}px) rotate(${angle}deg)`, opacity });
          trailFrames.push({ offset: progress * 0.78, strokeDasharray: `${progress * length} ${length}`, opacity: 0.42 * Math.min(1, progress / 0.12) });
        }
        const finalPlaneFrame = planeFrames[planeFrames.length - 1];
        planeFrames.push({ ...finalPlaneFrame, offset: 1, opacity: 0 });
        trailFrames.push({ offset: 0.94, strokeDasharray: `${length} ${length}`, opacity: 0 }, { offset: 1, strokeDasharray: `0 ${length}`, opacity: 0 });
        const timing: KeyframeAnimationOptions = { duration: 12500, iterations: Infinity, easing: 'linear' };
        ambientAnimations.current.push(plane.animate(planeFrames, timing), trail.animate(trailFrames, timing));
      }

      // 2. Entrance animation: runs once when appearing for the first time
      const base = root.querySelector<SVGGElement>('[data-base]');
      if (base) {
        entranceAnimations.current.push(base.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 750, easing: 'ease-out', fill: 'forwards' }
        ));
      }

      root.querySelectorAll<SVGRectElement>('[data-reveal]').forEach((rect, index) => {
        const top = Number(rect.dataset.top);
        const bottom = Number(rect.dataset.bottom);
        entranceAnimations.current.push(rect.animate(
          [{ y: `${bottom}px`, height: '0px' }, { y: `${top}px`, height: `${bottom - top}px` }],
          { duration: 1600, delay: 240 + index * 190, easing: 'cubic-bezier(.22,.68,.2,1)', fill: 'forwards' },
        ));
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startAnimations();
          observer.disconnect();
        }
      });
    }, { threshold: 0.1 });

    observer.observe(root);

    const visibilityHandler = () => {
      ambientAnimations.current.forEach((animation) => {
        if (document.hidden) animation.pause();
        else animation.play();
      });
    };
    document.addEventListener('visibilitychange', visibilityHandler);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibilityHandler);
      ambientAnimations.current.forEach((animation) => animation.cancel());
      entranceAnimations.current.forEach((animation) => animation.cancel());
      ambientAnimations.current = [];
      entranceAnimations.current = [];
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-[740px] lg:max-w-[790px] xl:max-w-[830px] transition-transform duration-300" aria-label="Animated Inspire international landmarks">
      <svg viewBox="0 65 1254 1110" className="h-auto w-full overflow-visible" role="img" aria-labelledby="inspire-art-title inspire-art-desc">
        <title id="inspire-art-title">Inspire, connected to the world</title>
        <desc id="inspire-art-desc">The Inspire identity surrounded by landmarks from international employment destinations. Buildings rise into view and a plane follows a curved route.</desc>
        <defs>
          <image id="inspire-art-source" href="/images/inspire-interactive-artwork.png" width="1254" height="1254" />
          {regions.map((region) => (
            <g key={region.name}>
              <clipPath id={`shape-${region.name}`}><polygon points={region.points} /></clipPath>
              <clipPath id={`reveal-${region.name}`}><rect data-reveal data-top={region.top} data-bottom={region.bottom} x="0" y={region.top} width="1254" height={region.bottom - region.top} /></clipPath>
            </g>
          ))}
          {clouds.map(([x, y, width, height], index) => <clipPath id={`cloud-${index}`} key={index}><rect x={x} y={y} width={width} height={height} /></clipPath>)}
          <mask id="stationary-art" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
            <rect width="1254" height="1254" fill="white" />
            {regions.map((region) => <polygon key={region.name} points={region.points} fill="black" />)}
            {clouds.map(([x, y, width, height], index) => <rect key={index} x={x} y={y} width={width} height={height} fill="black" />)}
            <rect x="542" y="105" width="300" height="160" fill="black" />
          </mask>
        </defs>

        <g data-base><use href="#inspire-art-source" mask="url(#stationary-art)" /></g>
        {regions.map((region) => (
          <g key={region.name} data-landmark={region.name}>
            <g className={`origin-bottom transition duration-500 ease-out ${activeLandmark === region.name ? '-translate-y-1 drop-shadow-[0_4px_3px_rgba(6,111,87,0.18)]' : ''}`}>
              <g clipPath={`url(#reveal-${region.name})`}><use href="#inspire-art-source" clipPath={`url(#shape-${region.name})`} /></g>
            </g>
          </g>
        ))}
        {clouds.map((_, index) => <g data-cloud key={index}><use href="#inspire-art-source" clipPath={`url(#cloud-${index})`} /></g>)}
        <path data-flight-trail d="M550 205C670 188 716 122 813 105S1060 88 1180 195" fill="none" stroke="#6c9b86" strokeWidth="2" strokeLinecap="round" opacity="0" />
        <g data-plane transform="translate(813 105)">
          <path fill="#075337" d="M48 0Q43-7 30-7H9L-19-33H-30L-14-7H-32L-43-18H-51L-44 0-51 18H-43L-32 7H-14L-30 33H-19L9 7H30Q43 7 48 0Z" />
          <path d="M29-5l7 1m-7 9 7-1" stroke="#b6d4c0" strokeWidth="1.4" fill="none" />
        </g>
      </svg>

      <div className="absolute inset-0" aria-label="Explore the landmarks">
        {regions.map((region) => (
          <button
            key={region.name}
            type="button"
            aria-label={`Animate ${region.name} landmark`}
            className={`absolute rounded-2xl outline-none ring-emerald-600/0 transition focus-visible:ring-2 focus-visible:ring-emerald-600/70 ${region.button}`}
            onPointerEnter={() => setActiveLandmark(region.name)}
            onPointerLeave={() => setActiveLandmark(null)}
            onFocus={() => setActiveLandmark(region.name)}
            onBlur={() => setActiveLandmark(null)}
          />
        ))}
      </div>

      {activeLandmark && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-emerald-500/30 bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#075337] shadow-lg backdrop-blur dark:bg-slate-900/90 dark:text-emerald-300 animate-fade-up">
          Active Corridor · {activeLandmark}
        </div>
      )}
    </div>
  );
}

'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import Link from 'next/link';
import {
  ArrowLeftIcon, ArrowRightIcon, ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon, DocumentTextIcon, AcademicCapIcon,
  PaperAirplaneIcon, UserPlusIcon, PauseIcon, PlayIcon, CheckIcon,
} from '@heroicons/react/24/outline';
import styles from './ProcessFlow.module.css';

interface ProcessStep { number: number; title: string; description: string; icon?: string }
interface ProcessFlowProps { title?: string; subtitle?: string; steps: ProcessStep[]; accentColor?: string }

const icons = [UserPlusIcon, ChatBubbleLeftRightIcon, ClipboardDocumentCheckIcon, DocumentTextIcon, AcademicCapIcon, PaperAirplaneIcon];
const stageDetails = [
  { headline: ['Start with', 'your story.'], summary: 'Your profile', items: ['Your skills and experience', 'The work you are looking for', 'Your preferred destination'] },
  { headline: ['A conversation.', 'A new possibility.'], summary: 'Meet the employer', items: ['Discuss the role', 'Share your experience', 'Ask your questions'] },
  { headline: ['Know the offer.', 'Make your choice.'], summary: 'Understand the offer', items: ['Job responsibilities', 'Pay and contract terms', 'The next steps'] },
  { headline: ['Put every detail', 'in place.'], summary: 'Prepare the paperwork', items: ['Required documents', 'Application checks', 'Placement approvals'] },
  { headline: ['Arrive prepared.', 'Begin with confidence.'], summary: 'Get ready for the move', items: ['Workplace preparation', 'Life at your destination', 'Practical travel guidance'] },
  { headline: ['Your next chapter', 'starts here.'], summary: 'Begin your journey', items: ['Travel arrangements', 'Employer contact details', 'Arrival information'] },
];

const routePath = 'M30 90 C90 90 120 35 220 35 C320 35 350 90 410 90';
function routePoint(position: number, count: number) {
  const progress = count > 1 ? position / (count - 1) : 0;
  const first = progress <= 0.5;
  const t = first ? progress * 2 : (progress - 0.5) * 2;
  const points = first ? [[30,90],[90,90],[120,35],[220,35]] : [[220,35],[320,35],[350,90],[410,90]];
  const coordinate = (axis: number) => (1-t)**3*points[0][axis]+3*(1-t)**2*t*points[1][axis]+3*(1-t)*t*t*points[2][axis]+t**3*points[3][axis];
  return { x: coordinate(0), y: coordinate(1) };
}

export default function ProcessFlow({
  title = 'Your journey starts here',
  subtitle = 'Six connected stages, from your first application to your departure.',
  steps = [],
}: ProcessFlowProps) {
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    if (section.current) observer.observe(section.current);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) setPaused(true);
    };
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    preference.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  const playing = !paused && visible && pageVisible && steps.length > 1;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive(previous => (previous + 1) % steps.length), 6000);
    return () => window.clearTimeout(timer);
  }, [active, playing, steps.length]);

  if (!steps.length) return null;
  const index = Math.min(active, steps.length - 1);
  const current = steps[index];
  const CurrentIcon = icons[index % icons.length];
  const content = stageDetails[index % stageDetails.length];
  const point = routePoint(index, steps.length);
  const progress = steps.length > 1 ? index / (steps.length - 1) : 0;
  const stepLabel = String(index + 1).padStart(2, '0');
  const totalLabel = String(steps.length).padStart(2, '0');

  function select(next: number, focus = false) {
    const wrapped = (next + steps.length) % steps.length;
    setActive(wrapped);
    setPaused(true);
    if (focus) tabs.current[wrapped]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, position: number) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault(); select(position + 1, true);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault(); select(position - 1, true);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault(); select(event.key === 'Home' ? 0 : steps.length - 1, true);
    }
  }

  return (
    <section ref={section} className={styles.process} aria-labelledby={`${id}-heading`} data-playing={playing}>
      <header className={styles.header}>
        <div><p className={styles.eyebrow}>The recruitment journey</p>
          <h2 id={`${id}-heading`}>{title}<span>.</span></h2>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
        <div className={styles.controls} aria-label="Walkthrough controls">
          <button type="button" className={styles.playButton} onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play recruitment walkthrough' : 'Pause recruitment walkthrough'}>{paused ? <PlayIcon aria-hidden="true" /> : <PauseIcon aria-hidden="true" />}<span>{paused ? 'Play tour' : 'Pause tour'}</span></button>
          <button type="button" onClick={() => select(index - 1)} aria-label="Previous recruitment stage"><ArrowLeftIcon aria-hidden="true" /></button>
          <button type="button" onClick={() => select(index + 1)} aria-label="Next recruitment stage"><ArrowRightIcon aria-hidden="true" /></button>
        </div>
      </header>

      <div className={styles.journey}>
        <div className={styles.sidebar}>
          <div className={styles.sidebarHeader}><span>Your path forward</span><span>{stepLabel} / {totalLabel}</span></div>
          <div className={styles.steps} role="tablist" aria-label="Recruitment stages" aria-orientation="vertical">
            {steps.map((step, position) => {
              const Icon = icons[position % icons.length];
              return (
                <button key={step.number} ref={element => { tabs.current[position] = element; }}
                  type="button" role="tab" id={`${id}-step-${position}`} aria-selected={index === position} aria-label={`${String(position + 1).padStart(2,'0')} ${step.title}`}
                  aria-controls={`${id}-detail`} tabIndex={index === position ? 0 : -1}
                  className={styles.step} data-active={index === position} data-past={position < index}
                  onClick={() => select(position)} onKeyDown={event => onKeyDown(event, position)}>
                  <span className={styles.number}>{String(position + 1).padStart(2,'0')}</span>
                  <span className={styles.stepText}><span className={styles.stepTitle}>{step.title}</span><span className={styles.stepSummary}>{stageDetails[position % stageDetails.length].summary}</span></span>
                  <Icon className={styles.stepIcon} aria-hidden="true" />
                  {position === index && <span key={`${index}-${playing}`} className={styles.timer} data-running={playing && !reducedMotion} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.detail} role="tabpanel" id={`${id}-detail`} aria-labelledby={`${id}-step-${index}`} tabIndex={0}>
          <div key={index} className={styles.detailContent} data-motion={!reducedMotion}>
            <div className={styles.detailKicker}><CurrentIcon aria-hidden="true" /><span>Step {stepLabel} <span>/ {current.title}</span></span></div>
            <h3>{content.headline[0]}<br/><span>{content.headline[1]}</span></h3>
            <p className={styles.description}>{current.description}</p>
            <ul className={styles.checklist}>{content.items.map(item=><li key={item}><CheckIcon aria-hidden="true"/>{item}</li>)}</ul>
          </div>
          <div className={styles.routePanel} aria-hidden="true">
            <div className={styles.routeLabels}><span>NEPAL</span><span>YOUR NEXT CHAPTER</span></div>
            <svg className={styles.route} viewBox="0 0 440 120" fill="none">
              <path d={routePath} className={styles.routeBase}/>
              <path d={routePath} className={styles.routeFlow}/>
              <path d={routePath} className={styles.routeProgress} pathLength="100" strokeDasharray={`${progress * 100} 100`}/>
              {steps.map((step,position)=>{const p=routePoint(position,steps.length);return <circle key={step.number} cx={p.x} cy={p.y} r="4" className={styles.routeStop} data-past={position <= index}/>;})}
              <g className={styles.routeCursor} style={{transform:`translate(${point.x}px,${point.y}px)`}}><circle r="13" className={styles.routeHalo}/><circle r="5" className={styles.routeDot}/></g>
            </svg>
          </div>
          <div className={styles.detailFooter}><span>{stepLabel} <span>of {totalLabel} stages</span></span><Link href="/jobs">Explore open roles <ArrowRightIcon aria-hidden="true"/></Link></div>
        </div>
      </div>
      <div className={styles.caption}>
        <p><span className={styles.statusDot} data-playing={playing}/>{paused ? 'Tour paused. Explore at your own pace.' : 'An automatic tour of the recruitment process.'}</p>
        <p>Timing varies by role, employer and required approvals.</p>
      </div>
    </section>
  );
}

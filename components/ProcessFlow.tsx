'use client';

import { useEffect, useRef, useState } from 'react';

interface ProcessStep {
  number: number;
  title: string;
  description: string;
  icon?: string;
}

interface ProcessFlowProps {
  title?: string;
  subtitle?: string;
  steps: ProcessStep[];
  accentColor?: string;
}

export default function ProcessFlow({
  title = 'How It Works',
  subtitle = 'From application to deployment',
  steps = [],
  accentColor = 'emerald',
}: ProcessFlowProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-advance through steps (respects pause state)
  useEffect(() => {
    if (!isVisible || isPaused || !steps || steps.length === 0) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % (steps.length || 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible, isPaused, steps]);

  const progressPercentage = steps && steps.length > 0 ? ((activeStep + 1) / steps.length) * 100 : 0;

  return (
    <section ref={sectionRef} className="relative">
      <div className="relative mx-auto max-w-7xl">
        {/* Premium Header */}
        <div className="mb-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-50 to-amber-50 px-5 py-2.5 shadow-lg shadow-orange-100/50 ring-1 ring-orange-200/40">
              <div className="relative flex h-2 w-2">
                <span className={`absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75 ${!isPaused ? 'animate-ping' : ''}`}></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500"></span>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                6 Simple Steps
              </span>
            </div>

            {/* Pause/Play Button - WCAG 2.1 Requirement */}
            <button
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
              className="flex items-center justify-center h-9 w-9 rounded-full bg-white shadow-md hover:shadow-lg border border-slate-200 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 dark:bg-slate-800 dark:border-slate-700"
            >
              {isPaused ? (
                <svg className="h-4 w-4 text-slate-700 dark:text-slate-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg className="h-4 w-4 text-slate-700 dark:text-slate-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              )}
            </button>
          </div>

          <h2
            className={`mb-4 font-sans text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
          >
            <span className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent dark:from-white dark:to-slate-200">
              {title}
            </span>
          </h2>

          <p
            className={`text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            style={{ transitionDelay: '100ms' }}
          >
            {subtitle}
          </p>
        </div>

        {/* Premium Flowing Timeline - Desktop */}
        <div className="relative mx-auto max-w-7xl hidden lg:block">
          {/* Flowing curved connection line */}
          <div className="relative mb-16">
            {/* Base curved line - SVG for smooth curves */}
            <svg className="absolute inset-0 w-full h-32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 1000 120">
              {/* Background path */}
              <path
                d="M 0,60 Q 250,20 500,60 T 1000,60"
                fill="none"
                stroke="rgba(148, 163, 184, 0.3)"
                strokeWidth="3"
                className="dark:stroke-slate-700"
              />
              {/* Animated progress path */}
              <path
                d="M 0,60 Q 250,20 500,60 T 1000,60"
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="4"
                strokeDasharray="1000"
                strokeDashoffset={1000 - (progressPercentage * 10)}
                className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
              </defs>
            </svg>

            {/* Premium Step Circles */}
            <div className="relative flex items-start justify-between pt-8">
              {(steps || []).map((step, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;
                const isHovered = index === hoveredStep;

                return (
                  <button
                    key={step.number}
                    type="button"
                    role="button"
                    aria-label={`Step ${index + 1}: ${step.title}`}
                    aria-pressed={isActive}
                    aria-current={isActive ? 'step' : undefined}
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    onClick={() => setActiveStep(index)}
                    className={`group relative flex w-full max-w-[140px] flex-col items-center cursor-pointer transition-all duration-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-4 rounded-lg ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                      }`}
                    style={{ transitionDelay: `${200 + index * 100}ms` }}
                  >
                    {/* Premium Circle Container */}
                    <div className="relative mb-6">
                      {/* Outer glow ring - always visible for active */}
                      {(isActive || isHovered) && (
                        <div className="absolute -inset-4 animate-pulse">
                          <div className="h-full w-full rounded-full bg-gradient-to-r from-orange-400/20 via-amber-400/30 to-orange-400/20 blur-2xl" />
                        </div>
                      )}

                      {/* Middle ring - animated rotation */}
                      <div
                        className={`absolute -inset-2 rounded-full transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                          }`}
                      >
                        <div className="h-full w-full rounded-full bg-gradient-to-tr from-orange-500/30 via-amber-500/20 to-transparent animate-spin"
                          style={{ animationDuration: '3s' }}
                        />
                      </div>

                      {/* Main circle */}
                      <div
                        className={`relative flex h-20 w-20 items-center justify-center rounded-full transition-all duration-500 ${isActive || isCompleted
                          ? 'bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 shadow-2xl shadow-orange-500/50 scale-110'
                          : 'bg-white/80 backdrop-blur-sm shadow-lg shadow-slate-200/60 hover:shadow-xl hover:scale-105 border-2 border-slate-200/60'
                          }`}
                      >
                        {/* Inner glow */}
                        <div className={`absolute inset-0 rounded-full bg-gradient-to-t from-white/20 to-transparent ${isActive || isCompleted ? 'opacity-100' : 'opacity-0'}`} />

                        {/* Icon/Number */}
                        <div className="relative z-10">
                          {isCompleted && !isActive ? (
                            <svg
                              className="h-8 w-8 text-white animate-[checkmark_0.5s_ease-in-out]"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={3}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : step.icon ? (
                            <span className={`text-2xl transition-all duration-300 ${isActive || isCompleted ? 'text-white scale-110' : 'text-slate-400 group-hover:text-orange-500 group-hover:scale-110'
                              }`}>
                              {step.icon}
                            </span>
                          ) : (
                            <span className={`text-xl font-bold transition-all duration-300 ${isActive || isCompleted ? 'text-white' : 'text-slate-400 group-hover:text-orange-500'
                              }`}>
                              {step.number}
                            </span>
                          )}
                        </div>

                        {/* Active pulse ring */}
                        {isActive && (
                          <div className="absolute -inset-1">
                            <div className="h-full w-full rounded-full border-2 border-white/50 animate-ping" style={{ animationDuration: '2s' }} />
                          </div>
                        )}
                      </div>

                      {/* Step number badge */}
                      <div className={`absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all duration-500 ${isActive || isCompleted
                        ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/50 scale-110'
                        : 'bg-white text-slate-600 shadow-md border border-slate-200'
                        }`}>
                        {index + 1}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className={`text-center text-sm font-bold transition-all duration-300 px-2 ${isActive
                      ? 'text-slate-900 dark:text-white scale-105'
                      : isHovered
                        ? 'text-orange-600 dark:text-orange-400'
                        : 'text-slate-600 dark:text-slate-400'
                      }`}>
                      {step.title}
                    </h3>

                    {/* Subtitle indicator for active step */}
                    {isActive && (
                      <div className="mt-2 flex items-center gap-1 text-xs text-orange-600 font-medium animate-fade-in">
                        <div className="h-1 w-1 rounded-full bg-orange-500 animate-pulse" />
                        Active
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Premium Active Step Card */}
          <div
            className={`mx-auto max-w-3xl mt-12 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            style={{ transitionDelay: `${400 + (steps?.length || 0) * 100}ms` }}
          >
            <div className="group relative">
              {/* Glow effect */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-orange-500/20 opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100" />

              {/* Card */}
              <div className="relative rounded-3xl bg-gradient-to-br from-white via-white to-orange-50/30 p-8 shadow-2xl shadow-slate-200/60 border border-white/60 backdrop-blur-sm dark:from-slate-900 dark:via-slate-900 dark:to-orange-900/20 dark:shadow-slate-900/60 dark:border-slate-700/60">
                {/* Decorative gradient overlay */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-orange-500/10 via-transparent to-transparent rounded-3xl" />

                <div className="relative flex items-start gap-6">
                  {/* Premium Icon */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      {/* Icon glow */}
                      <div className="absolute -inset-2 bg-gradient-to-r from-orange-400/30 to-amber-400/30 rounded-2xl blur-xl" />

                      {/* Icon container */}
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 shadow-xl shadow-orange-500/50">
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-white/0 to-white/20" />
                        <span className="relative text-3xl text-white">
                          {steps[activeStep]?.icon || steps[activeStep]?.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                        {steps[activeStep]?.title}
                      </h4>

                      {/* Step counter badge */}
                      <div className="flex-shrink-0 px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30">
                        <span className="text-sm font-bold text-white">
                          {activeStep + 1}/{(steps?.length || 0)}
                        </span>
                      </div>
                    </div>

                    <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
                      {steps[activeStep]?.description}
                    </p>

                    {/* Progress bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-orange-600 min-w-[3rem] text-right">
                        {Math.round(progressPercentage)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Badge - Premium version */}
          <div
            className={`mt-10 flex justify-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95'
              }`}
            style={{ transitionDelay: `${500 + (steps?.length || 0) * 100}ms` }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-slate-50 to-orange-50/50 shadow-lg shadow-slate-200/60 border border-slate-200/60 dark:from-slate-900 dark:to-orange-900/20 dark:shadow-slate-900/60 dark:border-slate-700/60">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 shadow-md">
                <svg
                  className="h-4 w-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Deployment Velocity</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">14-25 days (GCC) · 45-60 days (Japan/EU)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-6">
          {(steps || []).map((step, index) => {
            const isActive = index === activeStep;
            const isCompleted = index < activeStep;

            return (
              <button
                key={step.number}
                type="button"
                role="button"
                aria-label={`Step ${index + 1}: ${step.title}`}
                aria-pressed={isActive}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => setActiveStep(index)}
                className={`relative w-full text-left transition-all duration-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 rounded-lg ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                  }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="flex gap-4">
                  {/* Left: Circle and connecting line */}
                  <div className="flex flex-col items-center">
                    {/* Circle */}
                    <div className="relative flex-shrink-0">
                      {/* Glow for active */}
                      {isActive && (
                        <div className="absolute -inset-3 animate-pulse">
                          <div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-400/20 via-amber-400/30 to-orange-400/20 blur-xl" />
                        </div>
                      )}

                      <div
                        className={`relative flex h-16 w-16 items-center justify-center rounded-full transition-all duration-500 ${isActive || isCompleted
                          ? 'bg-gradient-to-br from-emerald-500 via-amber-500 to-orange-600 shadow-xl shadow-orange-500/50'
                          : 'bg-white/80 backdrop-blur-sm shadow-md border-2 border-slate-200'
                          }`}
                      >
                        {isCompleted && !isActive ? (
                          <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : step.icon ? (
                          <span className={`text-xl ${isActive || isCompleted ? 'text-white' : 'text-slate-400'}`}>
                            {step.icon}
                          </span>
                        ) : (
                          <span className={`text-lg font-bold ${isActive || isCompleted ? 'text-white' : 'text-slate-400'}`}>
                            {step.number}
                          </span>
                        )}
                      </div>

                      {/* Step number badge */}
                      <div className={`absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${isActive || isCompleted
                        ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md'
                        : 'bg-white text-slate-600 shadow-sm border border-slate-200'
                        }`}>
                        {index + 1}
                      </div>
                    </div>

                    {/* Connecting line */}
                    {index < (steps?.length || 0) - 1 && (
                      <div className="w-0.5 flex-1 my-2 bg-gradient-to-b from-emerald-300 via-amber-300 to-orange-300" style={{ minHeight: '2rem' }} />
                    )}
                  </div>

                  {/* Right: Content */}
                  <div className="flex-1 pb-6">
                    <h3 className={`text-lg font-bold mb-2 ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                      }`}>
                      {step.title}
                    </h3>

                    {isActive && (
                      <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
                        {step.description}
                      </p>
                    )}

                    {isActive && (
                      <div className="flex items-center gap-2 text-xs">
                        <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-orange-500 rounded-full transition-all duration-1000"
                            style={{ width: `${progressPercentage}%` }}
                          />
                        </div>
                        <span className="text-orange-600 font-semibold">{Math.round(progressPercentage)}%</span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}

          {/* Mobile Timeline Badge */}
          <div className="flex justify-center pt-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-slate-50 to-orange-50/50 shadow-md border border-slate-200/60 dark:from-slate-900 dark:to-orange-900/20 dark:border-slate-700/60">
              <svg className="h-4 w-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-bold text-slate-900 dark:text-white">14-30 days</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

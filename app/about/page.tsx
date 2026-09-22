'use client';

import Link from 'next/link';
import { useState, useRef, MouseEvent, useEffect } from 'react';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'framer-motion';
import {
  UserGroupIcon,
  GlobeAltIcon,
  BriefcaseIcon,
  HeartIcon,
  ShieldCheckIcon,
  LightBulbIcon,
  SparklesIcon,
  CheckBadgeIcon,
  BuildingOfficeIcon,
  TrophyIcon,
  ComputerDesktopIcon,
  RocketLaunchIcon,
  FlagIcon,
  CheckCircleIcon,
  HandThumbUpIcon,
  CalendarDaysIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

// ============================================================================
// TYPES & DATA
// ============================================================================

const coreValues = [
  {
    icon: ShieldCheckIcon,
    title: 'Ethical Recruitment',
    description: 'Zero tolerance for exploitation. Every placement is fair, transparent, and dignified.',
    gradient: 'from-emerald-400 to-cyan-500',
    iconColor: 'text-emerald-500',
    border: 'group-hover:border-emerald-500/50',
  },
  {
    icon: GlobeAltIcon,
    title: 'Global Standards',
    description: 'We maintain international compliance and best practices in every market we serve.',
    gradient: 'from-blue-400 to-indigo-500',
    iconColor: 'text-blue-500',
    border: 'group-hover:border-blue-500/50',
  },
  {
    icon: BriefcaseIcon,
    title: 'Professional Excellence',
    description: 'From screening to placement, we uphold the highest standards of service quality.',
    gradient: 'from-purple-400 to-pink-500',
    iconColor: 'text-purple-500',
    border: 'group-hover:border-purple-500/50',
  },
  {
    icon: HeartIcon,
    title: 'Candidate-First',
    description: 'Your success is our success. We invest in your journey every step of the way.',
    gradient: 'from-rose-400 to-red-500',
    iconColor: 'text-rose-500',
    border: 'group-hover:border-rose-500/50',
  },
  {
    icon: CheckBadgeIcon,
    title: 'Transparency',
    description: 'Clear communication, honest processes, and no hidden fees or surprises.',
    gradient: 'from-amber-400 to-orange-500',
    iconColor: 'text-amber-500',
    border: 'group-hover:border-amber-500/50',
  },
  {
    icon: LightBulbIcon,
    title: 'Innovation',
    description: 'We continuously improve our services with technology and modern practices.',
    gradient: 'from-cyan-400 to-teal-500',
    iconColor: 'text-cyan-500',
    border: 'group-hover:border-cyan-500/50',
  },
  {
    icon: HeartIcon,
    title: 'On-Ground Pastoral Care',
    description: 'Airport welcome pods, 30/60/90-day wellbeing visits, and 24/7 emergency response desks in Doha and Dubai.',
    gradient: 'from-emerald-400 to-teal-500',
    iconColor: 'text-emerald-500',
    border: 'group-hover:border-emerald-500/50',
  },
];

const milestones = [
  {
    year: '2017',
    title: 'Foundation & NAFEA',
    description: 'Founded with a vision for ethical recruitment. Proudly joined Nepal Association of Foreign Employment Agencies (NAFEA) in our first year.',
    achievement: 'Company Established',
    stats: 'NAFEA Member',
    icon: FlagIcon,
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    year: '2018',
    title: 'GCC Expansion',
    description: 'Established strong partnerships across UAE, Saudi Arabia, and Qatar. First 500 placements achieved.',
    achievement: '500+ Placements',
    stats: '15 Partner Companies',
    icon: GlobeAltIcon,
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    year: '2019',
    title: 'Expanding Horizons',
    description: 'Strengthened our recruitment network and implemented rigorous pre-departure training programs for all candidates.',
    achievement: 'Training Focus',
    stats: 'Quality Assurance',
    icon: ShieldCheckIcon,
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    description: 'Launched online platform for seamless candidate registration and employer matching during pandemic.',
    achievement: 'Zero Placement Delays',
    stats: '100% Digital Processing',
    icon: ComputerDesktopIcon,
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    year: '2021',
    title: 'Resilience & Care',
    description: 'During the global pandemic, we prioritized worker safety, organizing repatriation flights and providing emergency support funds.',
    achievement: 'Worker Safety First',
    stats: 'COVID Response Team',
    icon: HeartIcon,
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    year: '2022',
    title: 'Global Rebound',
    description: 'Supported the post-pandemic surge by re-establishing strong corridors with enhanced safety protocols and new employer partnerships.',
    achievement: 'Market Recovery',
    stats: 'Growth Phase',
    icon: BuildingOfficeIcon,
    gradient: 'from-rose-500 to-red-500',
  },
  {
    year: '2023',
    title: 'Pacific Expansion',
    description: 'Officially launched recruitment for Japan (SSW) and Malaysia, diversifying opportunities for Nepali talent.',
    achievement: 'Japan & Malaysia',
    stats: 'New Corridors',
    icon: RocketLaunchIcon,
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    year: '2024',
    title: '5,000+ Milestone',
    description: 'Successfully placed over 5,000 Nepali professionals globally with 227+ partner employers.',
    achievement: 'Industry Leader',
    stats: '227+ Partner Employers',
    icon: SparklesIcon,
    gradient: 'from-yellow-400 to-amber-500',
  },
  {
    year: '2025',
    title: 'European & Pacific Expansion',
    description: 'Scaled verified deployment corridors across Poland, Romania, and Japan SSW programs, establishing on-ground pastoral care desks.',
    achievement: 'EU Work Permits',
    stats: '12 Active Corridors',
    icon: LightBulbIcon,
    gradient: 'from-emerald-400 to-cyan-500',
  },
  {
    year: '2026',
    title: 'Excellence & Global Mobility',
    description: 'Operating with 250+ vetted global partners, digitized pre-departure verification, and continuous pastoral care from Kathmandu to destination hubs.',
    achievement: '5,500+ Deployments',
    stats: 'Zero Exploitation Rate',
    icon: TrophyIcon,
    gradient: 'from-amber-400 to-emerald-500',
  },
  {
    year: '2026 Q3',
    title: 'Biometric Integration & FEIMS API',
    description: 'Direct synchronization with the Nepal Ministry of Labour FEIMS portal and biometric verification kiosk deployed at Battisputali HQ.',
    achievement: '100% Paperless Clearance',
    stats: 'Instant Verification',
    icon: SparklesIcon,
    gradient: 'from-blue-500 to-emerald-500',
  },
];

const achievements = [
  { label: 'Workers Placed', value: 5000, suffix: '+', icon: UserGroupIcon, color: 'text-emerald-500', gradient: 'from-emerald-400 to-cyan-500' },
  { label: 'Countries Served', value: 10, suffix: '+', icon: GlobeAltIcon, color: 'text-blue-500', gradient: 'from-blue-400 to-indigo-500' },
  { label: 'Partner Employers', value: 227, suffix: '+', icon: HandThumbUpIcon, color: 'text-purple-500', gradient: 'from-purple-400 to-pink-500' },
  { label: 'Client Satisfaction', value: 98, suffix: '%', icon: HeartIcon, color: 'text-rose-500', gradient: 'from-rose-400 to-red-500' },
  { label: 'Years Experience', value: 7, suffix: '+', icon: CalendarDaysIcon, color: 'text-amber-500', gradient: 'from-amber-400 to-orange-500' },
  { label: 'Success Rate', value: 96, suffix: '%', icon: ChartBarIcon, color: 'text-cyan-500', gradient: 'from-cyan-400 to-teal-500' },
];

const certifications = [
  { name: 'DOFE Registered', badge: 'License #1363/074-075' },
  { name: 'NAFEA Member', badge: 'Active Member' },
  { name: 'ISO 9001:2015', badge: 'Quality Certified' },
  { name: 'Welfare Fund Compliant', badge: '100% Insured Deployments' },
  { name: 'Global Payroll Partners', badge: 'Verified Partner' },
];

// ============================================================================
// COMPONENTS
// ============================================================================

function StarDust() {
  const [stars, setStars] = useState<Array<{ x: number; y: number; opacity: number; duration: number; yMove: number }>>([]);

  useEffect(() => {
    const generateStars = () => {
      return [...Array(30)].map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        opacity: Math.random() * 0.5 + 0.2,
        duration: Math.random() * 10 + 10,
        yMove: Math.random() * -100,
      }));
    };
    setStars(generateStars());
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute h-0.5 w-0.5 rounded-full bg-white"
          initial={{
            x: star.x,
            y: star.y,
            opacity: star.opacity,
          }}
          animate={{
            y: [null, star.yMove],
            opacity: [null, 0],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

function AnimatedCounter({ value, suffix = '', prefix = '' }: { value: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = value / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setCount(Math.min(Math.floor(increment * currentStep), value));

      if (currentStep >= steps) {
        clearInterval(timer);
        setCount(value);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

function SpotlightCard({ children, className = '', gradient = 'from-slate-200 to-slate-100' }: { children: React.ReactNode; className?: string; gradient?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -3; // Increased tilt
    const rotateY = ((x - centerX) / centerX) * 3;

    setRotation({ x: rotateX, y: rotateY });
    setSpotlight({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setSpotlight(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      ref={cardRef}
      className={`group relative cursor-pointer perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="relative h-full transition-transform duration-200 ease-out"
        style={{
          transformStyle: "preserve-3d",
          rotateX: rotation.x,
          rotateY: rotation.y,
        }}
      >
        {/* Outer Glow */}
        <div className={`absolute -inset-0.5 rounded-[32px] bg-gradient-to-br ${gradient} opacity-0 blur-xl transition-all duration-500 group-hover:opacity-40`} />

        {/* Card Body */}
        <div className="relative h-full overflow-hidden rounded-[28px] border border-slate-200/60 bg-white/60 p-8 backdrop-blur-xl transition-all duration-300 dark:border-slate-700/60 dark:bg-slate-900/60">
          {/* Spotlight */}
          <div
            className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(600px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255,255,255,0.15), transparent 40%)`,
              opacity: spotlight.opacity,
            }}
          />
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

function MilestoneCard({ milestone, index, isLeft }: { milestone: any; index: number; isLeft: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      className={`relative w-full md:w-[45%] ${isLeft ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'} mb-12 md:mb-20`}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 50 }}
    >
      {/* Connection Line to Center (Desktop) */}
      <div className={`hidden md:block absolute top-1/2 ${isLeft ? 'right-0' : 'left-0'} w-12 h-[2px] bg-gradient-to-r ${milestone.gradient} opacity-50`} />

      {/* Mobile Connection Line */}
      <div className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800" />

      <div className="relative ml-12 md:ml-0 group">
        {/* Hover Glow */}
        <div className={`absolute -inset-4 rounded-3xl bg-gradient-to-br ${milestone.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20`} />

        {/* Card Content */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/80 p-6 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl dark:border-slate-700/60 dark:bg-slate-900/80">
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${milestone.gradient} opacity-[0.03]`} />

          {/* Icon & Year Header */}
          <div className="flex items-center justify-between mb-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${milestone.gradient} text-white shadow-lg`}>
              <milestone.icon className="h-6 w-6" />
            </div>
            <span className={`text-2xl font-bold bg-gradient-to-br ${milestone.gradient} bg-clip-text text-transparent`}>
              {milestone.year}
            </span>
          </div>

          <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
            {milestone.title}
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {milestone.description}
          </p>

          {/* Stats Tags */}
          <div className="flex flex-wrap gap-2">
            <span className={`inline-flex items-center rounded-lg bg-gradient-to-r ${milestone.gradient} px-3 py-1 text-xs font-bold text-white shadow-sm`}>
              <TrophyIcon className="mr-1 h-3 w-3" />
              {milestone.achievement}
            </span>
            <span className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-300">
              <ChartBarIcon className="mr-1 h-3 w-3" />
              {milestone.stats}
            </span>
          </div>
        </div>
      </div>

      {/* Center Node (Desktop) */}
      <div className={`hidden md:flex absolute top-1/2 ${isLeft ? '-right-[58px]' : '-left-[58px]'} -translate-y-1/2 w-5 h-5 rounded-full border-4 border-white dark:border-slate-900 bg-gradient-to-br ${milestone.gradient} shadow-lg z-20`} />
    </motion.div>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 overflow-x-hidden" ref={containerRef}>
      <MarketingNavbar offsetTop={false} />
      <StarDust />

      {/* Background Ambient Effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute -left-[10%] -top-[10%] h-[800px] w-[800px] rounded-full bg-teal-200/20 blur-[120px] mix-blend-multiply filter dark:bg-teal-900/20"
        />
        <motion.div
          style={{ y: backgroundY }}
          className="absolute -right-[10%] top-[20%] h-[800px] w-[800px] rounded-full bg-violet-200/20 blur-[120px] mix-blend-multiply filter dark:bg-violet-900/20"
        />
        <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03]" />
      </div>

      <main className="relative z-10 pt-16">
        {/* Hero Section */}
        <section className="relative px-4 pb-16 pt-20 sm:px-6 lg:px-8 min-h-[60vh] flex items-center justify-center">
          <div className="relative mx-auto max-w-6xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex"
            >
              <div className="group relative rounded-full border border-slate-200 bg-white/50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-500 backdrop-blur-md transition-colors hover:border-slate-300 hover:bg-white/80 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <SparklesIcon className="h-4 w-4 text-emerald-500 animate-pulse" />
                  <span>About Inspire</span>
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-8xl"
            >
              Empowering Dreams,<br />
              <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent animate-gradient-x">
                Connecting Futures
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mx-auto mb-12 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-2xl"
            >
              Since 2017, Inspire International Employment has been Nepal's most trusted partner in ethical international recruitment, transforming lives through dignified global opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                href="/jobs"
                className="inline-flex h-14 items-center justify-center rounded-full bg-slate-900 px-8 text-base font-bold text-white transition-transform hover:scale-105 dark:bg-white dark:text-slate-900"
              >
                Explore Opportunities
              </Link>
              <Link
                href="/leadership"
                className="inline-flex h-14 items-center justify-center rounded-full border border-slate-200 bg-white/50 px-8 text-base font-bold text-slate-900 backdrop-blur-sm transition-colors hover:bg-white/80 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white dark:hover:bg-slate-900/80"
              >
                Meet Our Team
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="relative px-4 pb-20 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-6xl">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {achievements.map((stat, index) => (
                <SpotlightCard key={stat.label} gradient={stat.gradient} className="h-full">
                  <div className="relative overflow-hidden">
                    <div className="relative z-10">
                      <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.gradient} text-white shadow-lg`}>
                        <stat.icon className="h-7 w-7" />
                      </div>

                      <div className={`text-4xl font-bold bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`}>
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </div>

                      <p className="mt-2 text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">{stat.label}</p>
                    </div>
                    {/* Decorative Blur */}
                    <div className={`absolute -right-4 -top-4 h-32 w-32 rounded-full bg-gradient-to-br ${stat.gradient} opacity-10 blur-3xl`} />
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* Premium Timeline Section */}
        <section className="relative px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
          <div className="relative mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mb-6 inline-flex"
              >
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 to-cyan-50 px-6 py-3 text-sm font-bold uppercase tracking-widest text-emerald-700 shadow-xl dark:border-emerald-800 dark:from-emerald-900/30 dark:to-cyan-900/30 dark:text-emerald-400">
                  <CalendarDaysIcon className="h-5 w-5" />
                  <span>Our Journey</span>
                </span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6"
              >
                Milestones That <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">Matter</span>
              </motion.h2>
            </div>

            <div className="relative">
              {/* Central Line (Desktop) */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 right-0 bg-gradient-to-b from-emerald-500 via-cyan-500 to-purple-500"
                  style={{ height: "100%", scaleY: scrollYProgress, transformOrigin: "top" }}
                />
              </div>

              {/* Milestones */}
              <div className="relative z-10">
                {milestones.map((milestone, index) => (
                  <MilestoneCard
                    key={milestone.year}
                    milestone={milestone}
                    index={index}
                    isLeft={index % 2 === 0}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="relative px-4 pb-20 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">What We Stand For</h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {coreValues.map((value, index) => (
                <SpotlightCard key={value.title} gradient={value.gradient} className="h-full">
                  <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800 ${value.iconColor}`}>
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{value.description}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* Welfare and DOFE Compliance Guarantee */}
        <section className="relative px-4 pb-20 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-50/60 to-cyan-50/40 p-8 dark:border-emerald-500/30 dark:bg-slate-900/60 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                  Government Regulated Protection
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  Comprehensive Candidate Welfare & Insurance Coverage
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Every deployed professional is enrolled in the Foreign Employment Welfare Fund (Baideshik Rojgar Kalyan Kosh) and covered by mandatory term life insurance up to NPR 2,000,000 before departure. We provide continuous liaison support through our destination desks.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Insurance Cover</p>
                  <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">NPR 2M</p>
                  <p className="mt-1 text-[11px] text-slate-500">Government mandatory term insurance</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Emergency Desk</p>
                  <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">24/7</p>
                  <p className="mt-1 text-[11px] text-slate-500">On-ground pastoral care in Doha & Dubai</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-4xl font-bold text-slate-900 dark:text-white">Ready to Start Your Journey?</h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
              Join thousands of Nepali professionals who have transformed their careers with Inspire International Employment.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/jobs"
                className="inline-flex h-14 items-center justify-center rounded-full bg-emerald-500 px-8 text-base font-bold text-white transition-transform hover:scale-105 hover:bg-emerald-600"
              >
                Browse Jobs
              </Link>
              <Link
                href="/partners"
                className="inline-flex h-14 items-center justify-center rounded-full border border-slate-200 bg-white px-8 text-base font-bold text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter variant="full" />
    </div>
  );
}

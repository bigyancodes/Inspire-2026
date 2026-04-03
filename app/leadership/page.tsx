'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';

// Design constants matching landing page
const SURFACE = 'bg-white ring-1 ring-slate-200/60 shadow-[0_25px_80px_rgba(15,23,42,0.12)] dark:bg-slate-950 dark:ring-white/10 dark:shadow-[0_30px_110px_rgba(0,0,0,0.65)]';
const CARD = `rounded-[34px] ${SURFACE}`;

const capsStyles = {
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
  stat: 'text-sm font-medium uppercase tracking-[0.2em]',
} as const;

// Leadership Team Data
interface LeaderData {
  id: string;
  name: string;
  title: string;
  tagline: string;
  focus?: string;
  message: string;
  image: string;
  stats: Array<{ value: string; label: string }>;
  isFeatured?: boolean;
  linkTo?: string;
}

const leadershipTeam: LeaderData[] = [
  {
    id: 'chairman',
    name: 'Devi Prasad Kafle',
    title: 'Chairman & Founder',
    tagline: 'Dignity, Trust, People.',
    message: '',
    image: '/images/team/chairman-hq.png',
    stats: [
      { value: '2017', label: 'Founded' },
      { value: '35+', label: 'Countries' },
      { value: '100%', label: 'Ethical' },
    ],
    isFeatured: true,
    linkTo: '/chairman-message',
  },
  {
    id: 'md',
    name: 'Prakash Acharya',
    title: 'Managing Director',
    tagline: 'Excellence in Execution',
    focus: 'Execution & Compliance',
    message: "At Inspire, execution is everything. I oversee our end-to-end recruitment operations, ensuring every placement meets our rigorous standards for speed, compliance, and candidate care. With live tracking, single-point contact, and 100% document verification, we turn employer requirements into fast, dependable deployments. To our candidates: you'll find clarity at every step. To our partners: we deliver quality, on time, every time. Let's build success together.",
    image: '/images/team/managing-director-hq.png',
    stats: [
      { value: '15+', label: 'Years' },
      { value: '5000+', label: 'Placements' },
    ],
  },
  {
    id: 'partner',
    name: 'Rajan Shrestha',
    title: 'Managing Partner',
    tagline: 'Middle East Excellence',
    focus: 'Delivery & Oversight (Qatar)',
    message: "Dependable delivery starts with on-ground oversight. From our Qatar office, I ensure JD calibration, pre-deployment preparation, and 30/60/90-day after-care for every candidate we place in the Middle East. Our candidates aren't just numbers—they're professionals we support throughout their journey. Our employers know they can count on responsive service and real accountability. That's the Inspire difference in the GCC.",
    image: '/images/team/managing-partner-hq.png',
    stats: [
      { value: 'Doha', label: 'Office' },
      { value: '50+', label: 'GCC Partners' },
    ],
  },
  {
    id: 'gm',
    name: 'Rajan Luitel',
    title: 'General Manager',
    tagline: 'Operational Excellence',
    focus: 'Operations & Transparency',
    message: "Clarity builds trust. As General Manager, I ensure our operations run smooth, transparent, and accountable at every touchpoint. From candidate intake to employer delivery, our processes are built on efficiency without shortcuts. We track every step, communicate proactively, and resolve issues before they escalate. Because our reputation is built on your success—and we take that seriously.",
    image: '/images/team/general-manager-hq.png',
    stats: [
      { value: '25+', label: 'Team' },
      { value: '98%', label: 'Satisfaction' },
    ],
  },
];

// Core Principles (from Chairman page)
const corePrinciples = [
  {
    icon: '🤝',
    title: 'Dignity First',
    description: 'Every person deserves respect, fair treatment, and transparent communication throughout their journey.',
    gradient: 'from-emerald-500/20 to-emerald-600/10',
    ring: 'ring-emerald-200/40 dark:ring-emerald-500/20',
  },
  {
    icon: '✅',
    title: 'Ethics Always',
    description: 'We never compromise on compliance, verification, or our commitment to fair recruitment practices.',
    gradient: 'from-orange-500/20 to-orange-600/10',
    ring: 'ring-orange-200/40 dark:ring-orange-500/20',
  },
  {
    icon: '🌍',
    title: 'Trust Earned',
    description: 'Building lasting partnerships across 35+ countries through reliable service and consistent delivery.',
    gradient: 'from-emerald-500/20 via-orange-500/10 to-orange-600/10',
    ring: 'ring-emerald-200/40 dark:ring-emerald-500/20',
  },
];

// Modal Component
interface LeaderModalProps {
  leader: LeaderData;
  isOpen: boolean;
  onClose: () => void;
}

function LeaderModal({ leader, isOpen, onClose }: LeaderModalProps) {
  // Keyboard support
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl"
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-6xl max-h-[90vh] overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Premium glow effect */}
          <div className="absolute -inset-8 rounded-[56px] bg-gradient-to-br from-emerald-200/40 via-orange-200/30 to-orange-300/40 opacity-60 blur-[140px] dark:from-emerald-400/30 dark:via-orange-400/20 dark:to-orange-500/25" />

          <div className={`relative overflow-hidden ${CARD.replace('p-6', '')}`}>
            {/* Glassmorphism overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-transparent backdrop-blur-3xl dark:from-slate-950/80 dark:via-slate-950/60 dark:to-slate-950/40" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-6 top-6 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-slate-900 ring-1 ring-slate-200/60 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-slate-100 hover:shadow-lg dark:bg-slate-950/90 dark:text-white dark:ring-white/10 dark:hover:bg-slate-900"
              aria-label="Close modal"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Scrollable content */}
            <div className="relative max-h-[90vh] overflow-y-auto">
              <div className="grid gap-0 lg:grid-cols-[40%_60%]">
                {/* Left Side - Leader Image */}
                <div className="relative flex flex-col lg:block lg:min-h-[700px]">
                  <div className="relative h-[400px] w-full lg:absolute lg:inset-0 lg:h-auto">
                    <Image
                      src={leader.image}
                      alt={`${leader.name} - ${leader.title}`}
                      fill
                      className="object-cover object-center"
                      priority
                    />
                    {/* Sophisticated gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-transparent to-orange-600/15" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/20 dark:ring-white/10" />
                  </div>

                  {/* Floating credentials badge */}
                  <div className="relative -mt-12 px-4 pb-8 lg:absolute lg:bottom-8 lg:left-8 lg:right-8 lg:mt-0 lg:px-0 lg:pb-0">
                    <div className="rounded-[24px] bg-white/95 p-6 shadow-2xl backdrop-blur-xl ring-1 ring-slate-200/60 dark:bg-slate-950/95 dark:ring-white/10">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-orange-500">
                          <span className="text-2xl">⭐</span>
                        </div>
                        <div>
                          <p className="text-xl font-bold text-slate-900 dark:text-white">
                            {leader.name}
                          </p>
                          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                            {leader.title}
                          </p>
                        </div>
                      </div>

                      {/* Quick impact stats */}
                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                        {leader.stats.map((stat, index) => (
                          <div key={index} className="text-center">
                            <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                              {stat.value}
                            </div>
                            <div className={`${capsStyles.meta} text-slate-600 dark:text-slate-400`}>
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Message Content */}
                <div className="relative flex flex-col justify-center px-8 py-12 lg:px-16 lg:py-20">
                  {/* Main heading */}
                  <div className="mb-8">
                    <h2
                      id="modal-title"
                      className="mb-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl"
                    >
                      {leader.tagline}
                    </h2>
                    {leader.focus && (
                      <p className="text-lg font-medium text-slate-600 dark:text-slate-400">
                        {leader.focus}
                      </p>
                    )}
                  </div>

                  {/* Premium quote/tagline */}
                  <div className="mb-10 border-l-4 border-gradient-to-b from-emerald-500 to-orange-500 bg-gradient-to-r from-emerald-500/10 via-orange-500/5 to-transparent px-6 py-5 dark:from-emerald-500/20 dark:to-transparent">
                    <p className="text-xl font-semibold italic leading-relaxed text-slate-900 dark:text-white lg:text-2xl">
                      "A message from our {leader.title}"
                    </p>
                  </div>

                  {/* Message */}
                  <div className="space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 lg:text-lg">
                    <p>{leader.message}</p>
                  </div>

                  {/* Signature */}
                  <div className="mt-10 border-t border-slate-200 pt-8 dark:border-slate-800">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">
                          {leader.name}
                        </div>
                        <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                          {leader.title}
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          Inspire International Employment Pvt. Ltd.
                        </div>
                      </div>
                      <div className="text-right text-sm text-slate-500 dark:text-slate-400">
                        <div>Kathmandu, Nepal</div>
                        <div>{new Date().getFullYear()}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// Leadership Card Component
interface LeaderCardProps {
  leader: LeaderData;
  index: number;
  onOpenModal: (leader: LeaderData) => void;
}

function LeaderCard({ leader, index, onOpenModal }: LeaderCardProps) {
  const isChairman = leader.isFeatured;

  const CardContent = (
    <div className="group relative h-full animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
      {/* Hover glow effect */}
      <div className="absolute -inset-4 rounded-[42px] bg-gradient-to-br from-emerald-200/40 via-orange-200/30 to-orange-300/40 opacity-0 blur-[120px] transition-opacity duration-500 group-hover:opacity-100 dark:from-emerald-400/30 dark:via-orange-400/20 dark:to-orange-500/25" />

      <div className={`relative flex h-full flex-col overflow-hidden ${CARD} p-0 transition-all duration-300 group-hover:-translate-y-2`}>
        {/* Featured badge for Chairman */}
        {isChairman && (
          <div className="absolute left-6 top-6 z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-orange-500 px-4 py-2 text-white shadow-lg">
              <span className="text-sm">🏆</span>
              <span className={`${capsStyles.badge} text-white`}>Featured</span>
            </div>
          </div>
        )}

        {/* Leader Image */}
        <div className="relative aspect-square w-full overflow-hidden">
          <Image
            src={leader.image}
            alt={`${leader.name} - ${leader.title}`}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            priority={index < 2}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

          {/* Leader info overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="mb-1 text-2xl font-bold text-white lg:text-3xl">
              {leader.name}
            </h3>
            <p className="text-sm font-semibold text-emerald-400">
              {leader.title}
            </p>
          </div>
        </div>

        {/* Card content */}
        <div className="flex flex-1 flex-col p-6">
          {/* Tagline */}
          <div className="mb-6">
            <p className="text-xl font-bold leading-snug text-slate-900 dark:text-white lg:text-2xl">
              {leader.tagline}
            </p>
            <div className="mt-2 min-h-[24px]">
              {leader.focus && (
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {leader.focus}
                </p>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="mb-6 grid grid-cols-3 gap-3 rounded-[24px] bg-slate-50 p-4 dark:bg-slate-900/50">
            {leader.stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  {stat.value}
                </div>
                <div className={`${capsStyles.meta} text-slate-600 dark:text-slate-400`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="mt-auto flex items-center justify-center">
            <div className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-orange-500 px-6 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/30">
              <span>Read Message</span>
              <svg
                className="h-5 w-5 transition-transform group-hover/btn:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // If Chairman, wrap in Link; otherwise, make it clickable for modal
  if (leader.linkTo) {
    return (
      <Link href={leader.linkTo} className="block h-full">
        {CardContent}
      </Link>
    );
  }

  return (
    <button
      onClick={() => onOpenModal(leader)}
      className="block h-full w-full text-left transition-transform focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
      aria-label={`Read message from ${leader.name}`}
    >
      {CardContent}
    </button>
  );
}

// Main Leadership Page Component
export default function LeadershipPage() {
  const [selectedLeader, setSelectedLeader] = useState<LeaderData | null>(null);

  const handleOpenModal = (leader: LeaderData) => {
    setSelectedLeader(leader);
  };

  const handleCloseModal = () => {
    setSelectedLeader(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingNavbar />
      {/* Unified gradient background matching landing page */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-slate-50 via-50% to-orange-50/40 dark:from-emerald-950/20 dark:via-slate-950 dark:to-orange-950/20" />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        {/* Accent glow - Left */}
        <div className="pointer-events-none absolute -left-24 top-24 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.20),_rgba(5,150,105,0.12),_transparent_65%)] blur-[120px] dark:bg-[radial-gradient(circle,_rgba(16,185,129,0.30),_rgba(5,150,105,0.18),_transparent_65%)]" />

        {/* Accent glow - Right */}
        <div className="pointer-events-none absolute -right-24 top-48 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,_rgba(249,115,22,0.22),_rgba(251,146,60,0.14),_transparent_65%)] blur-[140px] dark:bg-[radial-gradient(circle,_rgba(249,115,22,0.28),_rgba(251,146,60,0.18),_transparent_65%)]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Leadership Badge */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 ring-1 ring-emerald-200/60 backdrop-blur-sm dark:bg-emerald-500/10 dark:ring-emerald-500/30">
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 animate-pulse" />
              <span className={`${capsStyles.badge} text-emerald-600 dark:text-emerald-300`}>
                Leadership Team
              </span>
            </div>
          </div>

          {/* Main Heading */}
          <div className="mb-6 text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
              Meet the Leaders Behind{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-orange-500 bg-clip-text text-transparent">
                Inspire International
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-slate-600 dark:text-slate-300">
              Our leadership team combines decades of expertise in recruitment, operations, and client delivery.
              Together, we're building a fairer world of work—one dignified placement at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Grid */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2">
            {leadershipTeam.map((leader, index) => (
              <LeaderCard
                key={leader.id}
                leader={leader}
                index={index}
                onOpenModal={handleOpenModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        {/* Accent glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(249,115,22,0.14),_rgba(16,185,129,0.10),_transparent_70%)] blur-[160px]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 ${capsStyles.badge} text-orange-600 ring-1 ring-orange-200/60 backdrop-blur-sm dark:bg-orange-500/10 dark:text-orange-300 dark:ring-orange-500/30`}>
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
              Our Foundation
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Built on These{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-orange-500 bg-clip-text text-transparent">
                Principles
              </span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {corePrinciples.map((principle, index) => (
              <div
                key={index}
                className="group relative animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute -inset-1 rounded-[32px] bg-gradient-to-br ${principle.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`} />
                <div className={`relative h-full rounded-[32px] bg-white p-8 ring-1 ${principle.ring} backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 dark:bg-slate-950/80`}>
                  <div className="mb-5 text-5xl">{principle.icon}</div>
                  <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden px-4 pb-32 pt-12 sm:px-6 lg:px-8">
        {/* Gradient background */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-slate-50 to-orange-50/50 dark:from-emerald-950/30 dark:via-slate-950 dark:to-orange-950/30" />

        <div className="relative mx-auto max-w-4xl">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[42px] bg-gradient-to-br from-emerald-300/40 via-orange-300/30 to-orange-400/40 blur-3xl dark:from-emerald-400/30 dark:via-orange-400/20 dark:to-orange-500/25" />
            <div className={`relative rounded-[42px] bg-white/90 p-12 text-center ring-1 ring-slate-200/60 backdrop-blur-xl dark:bg-slate-950/90 dark:ring-white/10`}>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Join Our{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-orange-500 bg-clip-text text-transparent">
                  Journey
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                Whether you're seeking opportunities abroad or looking for trusted talent,
                we're here to support you with ethical, transparent, people-first service.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-orange-500 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30"
                >
                  <span>Get in Touch</span>
                  <svg
                    className="h-5 w-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>

                <Link
                  href="/about"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-slate-900 ring-2 ring-slate-300 transition-all duration-300 hover:bg-slate-50 hover:ring-slate-400 dark:bg-slate-900 dark:text-white dark:ring-slate-700 dark:hover:bg-slate-800 dark:hover:ring-slate-600"
                >
                  <span>Learn More</span>
                  <svg
                    className="h-5 w-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter variant="full" />

      {/* Leader Modal */}
      {selectedLeader && (
        <LeaderModal
          leader={selectedLeader}
          isOpen={!!selectedLeader}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

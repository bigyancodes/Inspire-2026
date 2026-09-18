'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { BriefcaseIcon } from '@heroicons/react/24/outline';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface SectorItem {
  name: string;
  description: string;
  image: string;
  alt: string;
  placements: number;
  openings: number;
  salaryRange?: string;
  topCorridor?: string;
}

interface SectorsWeServeProps {
  sectors?: SectorItem[];
  className?: string;
}

// ============================================================================
// DEFAULT DATA
// ============================================================================

const DEFAULT_SECTORS: SectorItem[] = [
  {
    name: 'Healthcare',
    description:
      'Connecting skilled medical professionals with global healthcare institutions. From nurses to specialized physicians, we ensure quality care worldwide.',
    image: '/images/sectors/healthcare.png',
    alt: 'Healthcare professionals in modern medical facility',
    placements: 320,
    openings: 45,
    salaryRange: '¥220K–260K / $1,200+',
    topCorridor: 'Japan · UAE',
  },
  {
    name: 'Hospitality',
    description:
      'Placing talented hospitality professionals in premium hotels, resorts, and restaurants. Excellence in service starts with exceptional talent.',
    image: '/images/sectors/hospitality.png',
    alt: 'Hospitality service in luxury hotel environment',
    placements: 580,
    openings: 87,
    salaryRange: '2,500–4,500 SAR / AED',
    topCorridor: 'Saudi Arabia · Qatar',
  },
  {
    name: 'Construction',
    description:
      'Deploying skilled construction workers, engineers, and project managers to build the infrastructure of tomorrow with precision and safety.',
    image: '/images/sectors/construction.png',
    alt: 'Construction workers at development site',
    placements: 450,
    openings: 62,
    salaryRange: '1,500–3,500 QAR / AED',
    topCorridor: 'Qatar · UAE',
  },
  {
    name: 'IT & Telecom',
    description:
      'Sourcing cutting-edge tech talent for software development, network engineering, and digital transformation projects across the globe.',
    image: '/images/sectors/it-telecom.png',
    alt: 'IT professionals working with advanced technology',
    placements: 125,
    openings: 28,
    salaryRange: '4,000–8,000 AED',
    topCorridor: 'UAE · Malaysia',
  },
  {
    name: 'Facility Management',
    description:
      'Providing comprehensive facility management teams to maintain world-class operations, cleanliness, and security for commercial spaces.',
    image: '/images/sectors/facility.png',
    alt: 'Facility management team maintaining modern building',
    placements: 390,
    openings: 54,
    salaryRange: '1,400–2,200 AED',
    topCorridor: 'Oman · Kuwait',
  },
  {
    name: 'Automobiles',
    description:
      'Supplying skilled automotive technicians, engineers, and specialists to drive innovation in the dynamic automobile industry.',
    image: '/images/sectors/automobiles.png',
    alt: 'Automotive technicians working with modern vehicles',
    placements: 210,
    openings: 35,
    salaryRange: '¥240K / $1,400+',
    topCorridor: 'Japan · Poland',
  },
  {
    name: 'Sales & Retail',
    description:
      'Recruiting customer-focused sales professionals and retail specialists who deliver exceptional shopping experiences and drive business growth.',
    image: '/images/sectors/sales.png',
    alt: 'Retail professionals providing customer service',
    placements: 275,
    openings: 41,
    salaryRange: '2,000–3,200 AED',
    topCorridor: 'Dubai · Bahrain',
  },
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const getGradientForCard = (index: number): string => {
  const gradients = [
    // Healthcare - Teal to Cyan
    'from-teal-500/20 via-cyan-500/15 to-blue-500/10',
    // Hospitality - Amber to Orange
    'from-amber-500/20 via-orange-500/15 to-rose-500/10',
    // Construction - Slate to Gray
    'from-slate-500/20 via-gray-500/15 to-zinc-500/10',
    // IT & Telecom - Violet to Purple
    'from-violet-500/20 via-purple-500/15 to-indigo-500/10',
    // Facility - Emerald to Teal
    'from-emerald-500/20 via-teal-500/15 to-cyan-500/10',
    // Automobiles - Red to Orange
    'from-red-500/20 via-orange-500/15 to-amber-500/10',
    // Sales & Retail - Pink to Rose
    'from-pink-500/20 via-rose-500/15 to-fuchsia-500/10',
  ];
  return gradients[index % gradients.length];
};

const getBorderGradient = (index: number): string => {
  const gradients = [
    'from-teal-500 to-cyan-500',
    'from-amber-500 to-orange-500',
    'from-slate-500 to-gray-500',
    'from-violet-500 to-purple-500',
    'from-emerald-500 to-teal-500',
    'from-red-500 to-orange-500',
    'from-pink-500 to-rose-500',
  ];
  return gradients[index % gradients.length];
};

const getHoverGlow = (index: number): string => {
  const glows = [
    'group-hover:shadow-teal-500/25',
    'group-hover:shadow-amber-500/25',
    'group-hover:shadow-slate-500/25',
    'group-hover:shadow-violet-500/25',
    'group-hover:shadow-emerald-500/25',
    'group-hover:shadow-red-500/25',
    'group-hover:shadow-pink-500/25',
  ];
  return glows[index % glows.length];
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function SectorsWeServe({
  sectors = DEFAULT_SECTORS,
  className = '',
}: SectorsWeServeProps) {
  const router = useRouter();

  const handleSectorClick = (sectorName: string) => {
    // Map sector names to match job vacancy sector names
    const sectorMapping: Record<string, string> = {
      'IT & Telecom': 'IT & Technology',
      'Sales & Retail': 'Retail',
    };

    const mappedSector = sectorMapping[sectorName] || sectorName;

    // Navigate to jobs page with sector filter
    router.push(`/jobs?sector=${encodeURIComponent(mappedSector)}`);
  };

  return (
    <section
      className={`relative overflow-hidden px-4 pb-24 pt-16 sm:px-6 lg:px-8 ${className}`}
    >
      {/* ================================================================
          BACKGROUND AMBIENT EFFECTS
          ================================================================ */}

      {/* Premium mesh gradient background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Base gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />

        {/* Top-left aurora glow - Teal/Cyan */}
        <div className="absolute -left-32 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(20,184,166,0.12),_rgba(6,182,212,0.08),_transparent_70%)] blur-[140px] dark:bg-[radial-gradient(circle,_rgba(20,184,166,0.15),_rgba(6,182,212,0.10),_transparent_70%)]" />

        {/* Center-right glow - Violet/Purple */}
        <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,_rgba(139,92,246,0.12),_rgba(168,85,247,0.08),_transparent_70%)] blur-[130px] dark:bg-[radial-gradient(circle,_rgba(139,92,246,0.15),_rgba(168,85,247,0.10),_transparent_70%)]" />

        {/* Bottom-center glow - Orange/Rose */}
        <div className="absolute bottom-0 left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(251,146,60,0.10),_rgba(244,63,94,0.06),_transparent_70%)] blur-[120px] dark:bg-[radial-gradient(circle,_rgba(251,146,60,0.12),_rgba(244,63,94,0.08),_transparent_70%)]" />

        {/* Subtle grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.015] dark:opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* ================================================================
          CONTENT CONTAINER
          ================================================================ */}

      <div className="relative mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="mb-16 text-center">
          {/* Premium badge with animated gradient border */}
          <div className="mb-6 inline-flex">
            <div className="group/badge relative">
              {/* Animated gradient border */}
              <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-teal-500 via-violet-500 to-orange-500 opacity-60 blur-sm transition-all duration-500 group-hover/badge:opacity-100 group-hover/badge:blur-md" />

              {/* Badge content */}
              <span className="relative inline-flex items-center gap-2.5 rounded-full bg-white/90 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-700 backdrop-blur-xl ring-1 ring-slate-200/50 transition-all duration-300 dark:bg-slate-900/90 dark:text-slate-200 dark:ring-slate-700/50">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500" />
                </span>
                Industries We Serve
              </span>
            </div>
          </div>

          {/* Title with gradient text */}
          <h2 className="mb-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-4xl font-bold tracking-tight text-transparent dark:from-white dark:via-slate-100 dark:to-white sm:text-5xl lg:text-6xl">
            Sectors We Serve
          </h2>

          {/* Subtitle */}
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            From healthcare to hospitality, construction to IT, we deliver
            world-class talent across diverse industries with precision and care.
          </p>
        </div>

        {/* ================================================================
            SECTOR CARDS GRID
            ================================================================ */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {sectors.map((sector, index) => (
            <SectorCard
              key={sector.name}
              sector={sector}
              index={index}
              onClick={() => handleSectorClick(sector.name)}
            />
          ))}
        </div>

        {/* View All Jobs Button */}
        <div className="mt-16 text-center">
          <button
            onClick={() => router.push('/jobs')}
            className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-4 text-lg font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/25"
          >
            <BriefcaseIcon className="h-6 w-6" />
            View All Job Opportunities
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTOR CARD COMPONENT
// ============================================================================

interface SectorCardProps {
  sector: SectorItem;
  index: number;
  onClick: () => void;
}

function SectorCard({ sector, index, onClick }: SectorCardProps) {
  return (
    <div
      className="group relative cursor-pointer"
      onClick={onClick}
      style={{
        animation: 'slide-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        animationDelay: `${index * 120}ms`,
        opacity: 0,
      }}
    >
      {/* Outer glow on hover */}
      <div
        className={`absolute -inset-1 rounded-[32px] bg-gradient-to-br ${getGradientForCard(
          index
        )} opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100 ${getHoverGlow(
          index
        )}`}
      />

      {/* Main card */}
      <div className="relative h-full overflow-hidden rounded-[28px] bg-white/80 backdrop-blur-xl ring-1 ring-slate-200/60 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl dark:bg-slate-900/80 dark:ring-slate-700/60">
        {/* Top gradient accent */}
        <div
          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${getBorderGradient(
            index
          )}`}
        />

        {/* Floating gradient orbs (subtle) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
          <div
            className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${getGradientForCard(
              index
            )} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
          />
          <div
            className={`absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-gradient-to-br ${getGradientForCard(
              index
            )} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
          />
        </div>

        {/* Card content */}
        <div className="relative flex h-full flex-col">
          {/* Image Section */}
          <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
            {/* Image container with scale effect */}
            <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
              <Image
                src={sector.image}
                alt={sector.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>

            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Premium corner accent */}
            <div
              className={`absolute right-4 top-4 h-12 w-12 rounded-full bg-gradient-to-br ${getBorderGradient(
                index
              )} p-0.5 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 group-hover:scale-110`}
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white/95 backdrop-blur-sm dark:bg-slate-900/95">
                <svg
                  className={`h-6 w-6 bg-gradient-to-br ${getBorderGradient(
                    index
                  )} bg-clip-text text-transparent`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex flex-1 flex-col p-6">
            {/* Title */}
            <h3 className="mb-3 text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-300 dark:text-white">
              {sector.name}
            </h3>

            {/* Animated underline */}
            <div
              className={`mb-4 h-1 w-12 rounded-full bg-gradient-to-r ${getBorderGradient(
                index
              )} transition-all duration-300 group-hover:w-20`}
            />

            {/* Description */}
            <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {sector.description}
            </p>

            {/* Statistics */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className={`rounded-xl bg-gradient-to-br ${getGradientForCard(index)} p-3 backdrop-blur-sm`}>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Total Placements
                </p>
                <p className={`mt-1 text-2xl font-bold bg-gradient-to-r ${getBorderGradient(index)} bg-clip-text text-transparent`}>
                  {sector.placements}+
                </p>
              </div>
              <div className={`rounded-xl bg-gradient-to-br ${getGradientForCard(index)} p-3 backdrop-blur-sm`}>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Active Openings
                </p>
                <p className={`mt-1 text-2xl font-bold bg-gradient-to-r ${getBorderGradient(index)} bg-clip-text text-transparent`}>
                  {sector.openings}
                </p>
              </div>
            </div>

            {sector.salaryRange && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Pay: <strong className="text-slate-800 dark:text-slate-200">{sector.salaryRange}</strong></span>
                {sector.topCorridor && (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">{sector.topCorridor}</span>
                )}
              </div>
            )}

            {/* Learn More Link */}
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold">
              <span
                className={`bg-gradient-to-r ${getBorderGradient(
                  index
                )} bg-clip-text text-transparent transition-all duration-300`}
              >
                Explore Opportunities
              </span>
              <svg
                className={`h-4 w-4 bg-gradient-to-r ${getBorderGradient(
                  index
                )} bg-clip-text text-transparent transition-transform duration-300 group-hover:translate-x-1`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom gradient accent bar */}
        <div
          className={`h-1.5 bg-gradient-to-r ${getBorderGradient(
            index
          )} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        />

        {/* Shimmer effect on hover */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full rounded-[28px] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full dark:via-white/10" />
      </div>
    </div>
  );
}

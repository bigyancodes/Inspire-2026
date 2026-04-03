'use client';

import Image from 'next/image';
import Link from 'next/link';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';

// Design constants matching landing page
const SURFACE = 'bg-white ring-1 ring-slate-200/60 shadow-[0_25px_80px_rgba(15,23,42,0.12)] dark:bg-slate-950 dark:ring-white/10 dark:shadow-[0_30px_110px_rgba(0,0,0,0.65)]';
const CARD = `rounded-[34px] ${SURFACE}`;

const capsStyles = {
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
} as const;

export default function ChairmanMessagePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingNavbar />
      {/* Unified gradient background matching landing page */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-slate-50 via-50% to-orange-50/40 dark:from-emerald-950/20 dark:via-slate-950 dark:to-orange-950/20" />

      {/* Hero Section with Large Chairman Image */}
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
                Leadership Message
              </span>
            </div>
          </div>

          {/* Main Hero Card with Split Layout */}
          <div className="relative">
            {/* Ultra premium glow effect */}
            <div className="absolute -inset-8 rounded-[56px] bg-gradient-to-br from-emerald-200/40 via-orange-200/30 to-orange-300/40 opacity-60 blur-[140px] dark:from-emerald-400/30 dark:via-orange-400/20 dark:to-orange-500/25" />

            <div className={`relative overflow-hidden ${CARD.replace('p-6', '')}`}>
              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-transparent backdrop-blur-3xl dark:from-slate-950/80 dark:via-slate-950/60 dark:to-slate-950/40" />

              <div className="relative grid gap-0 lg:grid-cols-[45%_55%]">
                {/* Left Side - LARGE Chairman Image */}
                <div className="relative flex flex-col lg:block lg:min-h-[700px]">
                  {/* Image container with gradient overlay */}
                  <div className="relative h-[400px] w-full lg:absolute lg:inset-0 lg:h-auto">
                    <Image
                      src="/images/team/chairman-hq.png"
                      alt="Devi Prasad Kafle - Chairman"
                      fill
                      className="object-cover object-center"
                      priority
                    />
                    {/* Sophisticated gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-transparent to-orange-600/15" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

                    {/* Premium accent border */}
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/20 dark:ring-white/10" />
                  </div>

                  {/* Floating credentials badge */}
                  <div className="relative -mt-12 px-4 pb-8 lg:absolute lg:bottom-8 lg:left-8 lg:right-8 lg:mt-0 lg:px-0 lg:pb-0">
                    <div className="rounded-[24px] bg-white/95 p-6 shadow-2xl backdrop-blur-xl ring-1 ring-slate-200/60 dark:bg-slate-950/95 dark:ring-white/10">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-orange-500">
                          <span className="text-2xl">🏆</span>
                        </div>
                        <div>
                          <p className="text-xl font-bold text-slate-900 dark:text-white">
                            Devi Prasad Kafle
                          </p>
                          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                            Chairman & Founder
                          </p>
                        </div>
                      </div>

                      {/* Quick impact stats */}
                      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                        <div className="text-center">
                          <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">2017</div>
                          <div className={`${capsStyles.meta} text-slate-600 dark:text-slate-400`}>Founded</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-orange-600 dark:text-orange-400">35+</div>
                          <div className={`${capsStyles.meta} text-slate-600 dark:text-slate-400`}>Countries</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">100%</div>
                          <div className={`${capsStyles.meta} text-slate-600 dark:text-slate-400`}>Ethical</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - SHORT, IMPACTFUL Message */}
                <div className="relative flex flex-col justify-center px-8 py-12 lg:px-16 lg:py-20">
                  {/* Main heading */}
                  <div className="mb-8">
                    <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                      Dignity,{' '}
                      <span className="bg-gradient-to-r from-emerald-600 to-orange-500 bg-clip-text text-transparent">
                        Trust, People.
                      </span>
                    </h1>
                    <p className="text-lg font-medium text-slate-600 dark:text-slate-400">
                      A message from our Chairman
                    </p>
                  </div>

                  {/* Premium quote/tagline */}
                  <div className="mb-10 border-l-4 border-gradient-to-b from-emerald-500 to-orange-500 bg-gradient-to-r from-emerald-500/10 via-orange-500/5 to-transparent px-6 py-5 dark:from-emerald-500/20 dark:to-transparent">
                    <p className="text-xl font-semibold italic leading-relaxed text-slate-900 dark:text-white lg:text-2xl">
                      "Recruitment is not about numbers. It's about lives, families, and the dignity every person deserves in their work."
                    </p>
                  </div>

                  {/* SHORT, powerful message - only 3-4 paragraphs */}
                  <div className="space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 lg:text-lg">
                    <p>
                      When we founded <span className="font-semibold text-emerald-600 dark:text-emerald-400">Inspire International</span> in 2017,
                      we made a promise: to build a recruitment agency where <span className="font-semibold text-slate-900 dark:text-white">ethics come first</span>,
                      transparency is standard, and every candidate is treated with respect and dignity.
                    </p>

                    <p>
                      Over the years, I've witnessed families transformed and careers launched through fair opportunities abroad.
                      But I've also seen the challenges—the uncertainty, the trust required, the weight of expectations.
                      That's why at Inspire, we don't just process applications.
                      <span className="font-semibold text-slate-900 dark:text-white"> We build pathways. We create opportunities. We forge partnerships.</span>
                    </p>

                    <p>
                      From Kathmandu to Qatar and across <span className="font-semibold text-orange-600 dark:text-orange-400">35+ countries</span>,
                      our mission remains unchanged: helping people build better lives through dignified,
                      fairly compensated work—supported by honest guidance, thorough preparation, and unwavering commitment.
                    </p>

                    <p className="text-base italic text-slate-600 dark:text-slate-400 lg:text-lg">
                      To our candidates: you are not applicants—you are individuals with dreams and families counting on you.
                      To our partners: thank you for trusting us to represent your needs with excellence.
                      Together, we're building not just careers, but a fairer world of work.
                    </p>
                  </div>

                  {/* Signature */}
                  <div className="mt-10 border-t border-slate-200 pt-8 dark:border-slate-800">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="mb-1 text-2xl font-bold text-slate-900 dark:text-white">
                          Devi Prasad Kafle
                        </div>
                        <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                          Chairman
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
            {[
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
            ].map((principle, index) => (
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

      {/* Premium Stats Showcase */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-32 w-10/12 max-w-4xl rounded-[48px] bg-[radial-gradient(circle,_rgba(5,150,105,0.20),_transparent_65%)] blur-[100px] dark:bg-[radial-gradient(circle,_rgba(5,150,105,0.35),_transparent_70%)]" />

        <div className="relative mx-auto max-w-5xl">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[42px] bg-gradient-to-br from-emerald-200/40 via-orange-200/30 to-orange-200/40 blur-3xl dark:from-emerald-400/25 dark:via-orange-400/15 dark:to-orange-500/20" />
            <div className={`relative rounded-[42px] bg-white/80 p-12 ring-1 ring-slate-200/60 backdrop-blur-2xl dark:bg-slate-950/80 dark:ring-white/10 md:p-16`}>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { value: '7+', label: 'Years', sublabel: 'Building Trust' },
                  { value: '100+', label: 'Employers', sublabel: 'Global Partners' },
                  { value: '35+', label: 'Countries', sublabel: 'Worldwide Reach' },
                  { value: '100%', label: 'Ethical', sublabel: 'Always Compliant' },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="mb-2 text-5xl font-extrabold tracking-tight text-transparent bg-gradient-to-br from-emerald-600 to-orange-500 bg-clip-text">
                      {stat.value}
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      {stat.label}
                    </div>
                    <div className={`mt-1 ${capsStyles.meta} text-slate-600 dark:text-slate-400`}>
                      {stat.sublabel}
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
    </div>
  );
}

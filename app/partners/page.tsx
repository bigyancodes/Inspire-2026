'use client';

import Link from 'next/link';
import Image from 'next/image';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';

const capsStyles = {
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
  stat: 'text-sm font-medium uppercase tracking-[0.2em]',
} as const;

const SURFACE = 'bg-white ring-1 ring-slate-200/60 shadow-[0_25px_80px_rgba(15,23,42,0.12)] dark:bg-slate-950 dark:ring-white/10 dark:shadow-[0_30px_110px_rgba(0,0,0,0.65)]';
const CARD = `rounded-[34px] ${SURFACE}`;

const benefits = [
  {
    icon: '⚡',
    title: 'Fast Deployment',
    description: '14-30 days from requisition to arrival. Our streamlined process gets quality talent to you quickly.',
  },
  {
    icon: '✅',
    title: 'Pre-screened Talent',
    description: 'Every candidate undergoes rigorous screening, skill testing, and background verification.',
  },
  {
    icon: '📋',
    title: 'Full Compliance',
    description: 'We handle all documentation, visas, and legal requirements ensuring 100% compliance.',
  },
  {
    icon: '🤝',
    title: 'Dedicated Support',
    description: 'Single point of contact with 24/7 support throughout the recruitment and deployment process.',
  },
  {
    icon: '🎯',
    title: 'Quality Guarantee',
    description: 'Free replacement within 90 days if a candidate does not meet your expectations.',
  },
  {
    icon: '💰',
    title: 'Transparent Pricing',
    description: 'No hidden fees. Clear, upfront pricing with detailed cost breakdowns.',
  },
];

const sectors = [
  { name: 'Hospitality & F&B', workers: '3,500+', icon: '🏨' },
  { name: 'Construction', workers: '2,800+', icon: '🏗️' },
  { name: 'Healthcare & Nursing', workers: '1,200+', icon: '🏥' },
  { name: 'Manufacturing & CNC', workers: '900+', icon: '🏭' },
  { name: 'Facility Management', workers: '800+', icon: '🏢' },
  { name: 'Retail & Sales', workers: '600+', icon: '🛍️' },
  { name: 'Agriculture & Food Processing', workers: '450+', icon: '🌾' },
  { name: 'Automotive & Heavy Equipment', workers: '350+', icon: '🚗' },
];

const process = [
  {
    step: 1,
    title: 'Share Requirements',
    description: 'Send us your job descriptions and requirements. We will confirm receipt within 24 hours.',
  },
  {
    step: 2,
    title: 'Candidate Sourcing',
    description: 'We tap into our database of 50,000+ pre-registered candidates and conduct targeted recruitment.',
  },
  {
    step: 3,
    title: 'Screening & Selection',
    description: 'Rigorous screening including skills testing, interviews, and background verification.',
  },
  {
    step: 4,
    title: 'Client Interviews',
    description: 'We coordinate video interviews with shortlisted candidates at your convenience.',
  },
  {
    step: 5,
    title: 'Documentation',
    description: 'Complete visa processing, medical tests, and all required documentation.',
  },
  {
    step: 6,
    title: 'Deployment',
    description: 'Pre-departure orientation and travel arrangements. Workers arrive ready to contribute.',
  },
];

const testimonials = [
  {
    company: 'International Hotel Chain',
    location: 'Dubai, UAE',
    quote: 'Inspire delivered 50 hospitality professionals in just 21 days. Their quality and speed are unmatched.',
    person: 'HR Director',
  },
  {
    company: 'Construction Conglomerate',
    location: 'Doha, Qatar',
    quote: 'We have hired over 200 workers through Inspire. Their compliance support and worker quality are excellent.',
    person: 'Operations Manager',
  },
  {
    company: 'Healthcare Group',
    location: 'Riyadh, KSA',
    quote: 'Professional, ethical, and reliable. Inspire is our preferred partner for healthcare recruitment.',
    person: 'Chief HR Officer',
  },
  {
    company: 'Elder Care Cooperative',
    location: 'Tokyo, Japan',
    quote: 'Inspire’s SSW Caregiver candidates arrived with exceptional Japanese fluency and respectful workplace manners. Highly recommended.',
    person: 'Managing Director',
  },
];

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingNavbar />

      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-emerald-50/30 via-slate-50 via-50% to-amber-50/40 dark:from-emerald-950/20 dark:via-slate-950 dark:to-amber-950/20" />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -left-24 top-24 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.20),_rgba(5,150,105,0.12),_transparent_65%)] blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 top-48 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,_rgba(245,158,11,0.22),_rgba(251,191,36,0.14),_transparent_65%)] blur-[140px]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Partner With Us
            </span>

            <h1 className="text-5xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-6xl lg:text-7xl">
              Your Trusted Partner for
              <br />
              <span className="bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] bg-clip-text text-transparent">
                Global Recruitment
              </span>
            </h1>

            <p className="mx-auto max-w-3xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
              Join 227+ global employers who trust Inspire International for ethical, efficient, and quality recruitment from Nepal.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00BFA6] via-[#00CAB7] to-[#00D4C6] px-8 py-4 text-base font-semibold text-white shadow-[0_25px_70px_rgba(0,180,164,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_35px_95px_rgba(0,180,164,0.45)]"
              >
                Start Hiring
                <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <button className="inline-flex items-center justify-center gap-2 rounded-full border border-[#00C2B5]/60 bg-white px-8 py-4 text-base font-semibold text-[#008F7C] shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 dark:border-emerald-200/30 dark:bg-slate-900/50 dark:text-emerald-200">
                Download Brochure
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                </svg>
              </button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            <div className={`${CARD} p-6 text-center`}>
              <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">227+</div>
              <div className={`mt-2 ${capsStyles.stat} text-slate-600 dark:text-slate-400`}>Partner Employers</div>
            </div>
            <div className={`${CARD} p-6 text-center`}>
              <div className="text-4xl font-bold text-amber-600 dark:text-amber-400">5,000+</div>
              <div className={`mt-2 ${capsStyles.stat} text-slate-600 dark:text-slate-400`}>Workers Deployed</div>
            </div>
            <div className={`${CARD} p-6 text-center`}>
              <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">98%</div>
              <div className={`mt-2 ${capsStyles.stat} text-slate-600 dark:text-slate-400`}>Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          <div className="text-center space-y-5 mb-12">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Why Partner With Inspire
            </span>
            <h2 className="text-4xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white">
              Benefits of Working With Us
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className={`group ${CARD} p-6 transition-all hover:-translate-y-2 hover:shadow-xl`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 text-4xl">{benefit.icon}</div>
                <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="relative overflow-hidden px-4 pb-20 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 via-emerald-50/30 to-slate-50 dark:from-slate-950 dark:via-emerald-950/10 dark:to-slate-950">
        <div className="relative mx-auto max-w-6xl">
          <div className="text-center space-y-5 mb-12">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Industries We Serve
            </span>
            <h2 className="text-4xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white">
              Specialized Recruitment Across Sectors
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector) => (
              <div key={sector.name} className={`group ${CARD} p-6 transition-all hover:scale-105`}>
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{sector.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 dark:text-white">{sector.name}</h3>
                    <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                      {sector.workers}
                    </p>
                    <p className={`mt-1 ${capsStyles.meta} text-slate-500 dark:text-slate-400`}>
                      Workers Deployed
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          <div className="text-center space-y-5 mb-12">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Our Process
            </span>
            <h2 className="text-4xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white">
              Simple, Fast, Reliable
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((item) => (
              <div key={item.step} className="relative">
                <div className={`${CARD} p-6 h-full`}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-xl font-bold text-white">
                    {item.step}
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
                {item.step < process.length && (
                  <div className="absolute -right-3 top-1/2 hidden h-0.5 w-6 -translate-y-1/2 bg-gradient-to-r from-emerald-500 to-cyan-500 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          <div className="text-center space-y-5 mb-12">
            <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
              <span className="h-2 w-2 rounded-full bg-[#066f57]" />
              Client Testimonials
            </span>
            <h2 className="text-4xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white">
              What Our Partners Say
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`${CARD} p-6`}>
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-4 italic text-slate-600 dark:text-slate-300">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{testimonial.person}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{testimonial.company}</p>
                  <p className={`mt-1 ${capsStyles.meta} text-slate-500 dark:text-slate-400`}>{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl">
          <div className={`${CARD} bg-gradient-to-br from-emerald-500 via-cyan-500 to-emerald-600 p-12 text-center text-white`}>
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to Find Your Perfect Talent?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
              Join 227+ satisfied employers who trust Inspire for their recruitment needs.
              Let's build your dream team together.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-emerald-600 shadow-lg transition hover:bg-emerald-50"
              >
                Schedule a Consultation
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </Link>
              <a
                href="tel:+97715919190"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white bg-transparent px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10"
              >
                Call Office (01-5919190)
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
              <a
                href="https://wa.me/9779700684245"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700/80 px-8 py-4 text-base font-semibold text-white shadow-md transition hover:bg-emerald-800"
              >
                WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter variant="full" />
    </div>
  );
}
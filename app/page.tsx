'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import ProcessFlow from '@/components/ProcessFlow';
import SectorsWeServe from '@/components/SectorsWeServe';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';
import GlobeVisualization from '@/components/GlobeVisualization';
import JobApplicationModal from '@/components/JobApplicationModal';
import InspireHeroArtwork from '@/components/InspireHeroArtwork';
import { jobCategories } from '@/components/constants';

const credentialTags = ['DOFE 1363/074/075', 'NAFEA Member', 'Global Payroll Partners'];

const premiumStats = [
  { label: 'Workers Placed', value: '5,000+' },
  { label: 'Countries Served', value: '10' },
  { label: 'Client Satisfaction', value: '98%' },
  { label: 'Years Experience', value: '7+' },
];

const premiumBenefits = [
  {
    title: 'For Job Seekers',
    icon: '👤',
    items: ['Free Career Counseling', 'Visa Processing Support', 'Pre-departure Training', 'Verified Employers Only', 'Lifetime Career Support'],
  },
  {
    title: 'For Employers',
    icon: '🏢',
    items: ['Pre-screened Talent', 'Fast Deployment (14–30 days)', 'Compliance Guaranteed', 'Post-placement Support', 'Quality Assurance'],
  },
  {
    title: 'Our Promise',
    icon: '🛡️',
    items: ['Ethical Recruitment', 'Transparent Processes', '24/7 Global Support', 'Success Guaranteed', 'Fair, Clear Pricing'],
  },
];

const processSteps = [
  {
    number: 1,
    title: 'Register',
    description: 'Upload your CV and complete our simple registration form. Our team reviews your profile within 24 hours.',
    icon: '📝',
  },
  {
    number: 2,
    title: 'Interview',
    description: 'We match you with verified employers. Schedule interviews and connect with opportunities that fit your skills.',
    icon: '🤝',
  },
  {
    number: 3,
    title: 'Selection',
    description: 'Receive your official job offer letter. We verify all terms and ensure everything is clear and fair.',
    icon: '✉️',
  },
  {
    number: 4,
    title: 'Documentation',
    description: 'We handle all paperwork, visa applications, and compliance requirements. Sit back while we process everything.',
    icon: '📋',
  },
  {
    number: 5,
    title: 'Training',
    description: 'Attend our comprehensive pre-departure orientation covering culture, language, and professional expectations.',
    icon: '🎓',
  },
  {
    number: 6,
    title: 'Departure',
    description: 'Fly to your new job with confidence. We provide ongoing support even after you arrive at your destination.',
    icon: '✈️',
  },
];

const capsStyles = {
  nav: 'text-base font-semibold uppercase tracking-[0.18em]',
  badge: 'text-xs font-semibold uppercase tracking-[0.26em]',
  meta: 'text-xs font-semibold uppercase tracking-[0.22em]',
  stat: 'text-sm font-medium uppercase tracking-[0.2em]',
  strap: 'text-sm font-semibold uppercase tracking-[0.24em]',
} as const;

const SURFACE = 'bg-white ring-1 ring-slate-200/60 shadow-[0_25px_80px_rgba(15,23,42,0.12)] dark:bg-slate-950 dark:ring-white/10 dark:shadow-[0_30px_110px_rgba(0,0,0,0.65)]';
const CARD = `rounded-[34px] ${SURFACE}`;

type DestinationRegion = 'GCC' | 'Europe' | 'APAC' | 'Americas';
type RegionFilter = 'All' | DestinationRegion;

interface CountryShowcaseItem {
  name: string;
  flag: string;
  cityHub: string;
  region: DestinationRegion;
  sectors: string[];
  partners: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  accent: string;
  flightDuration?: string;
  highlight?: boolean;
}

interface CorridorNode {
  label: string;
  x: string;
  y: string;
  labelPosition?: 'left' | 'right';
  labelOffsetX?: number;
  labelOffsetY?: number;
}

const destinationRegions: RegionFilter[] = ['All', 'GCC', 'APAC', 'Europe'];

const destinationHighlights = [
  {
    title: 'Top Corridors',
    body: 'GCC • APAC • Europe',
    detail: 'Integrated visa, payroll, and pastoral care pods on both sides of every move.',
  },
  {
    title: 'Care Hubs',
    body: 'On-ground in Qatar',
    detail: 'Destination welcome lounges staffed by Inspire alumni and compliance leads.',
  },
  {
    title: 'Clearance Velocity',
    body: '7-14 day avg deployment',
    detail: 'Always-on documentation cells spanning Kathmandu and Qatar.',
  },
];

const destinationProofs = [
  { quote: '130+ restaurant and hospitality partners across KSA', location: 'Saudi Arabia · 2024' },
  { quote: 'Full hospitality staff deployment in 14 days', location: 'Doha · 2025' },
  { quote: 'On-ground Qatar office for real-time support', location: 'Doha Operations Hub' },
  { quote: '35 active UAE partners across construction and hospitality', location: 'Dubai · 2025' },
];

const countryShowcase: CountryShowcaseItem[] = [
  {
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    cityHub: 'Dubai Operations Hub',
    region: 'GCC',
    sectors: ['Construction & Manufacturing', 'Hospitality', 'Facility & Services'],
    partners: '35 partners',
    metricLabel: 'Active Placements',
    metricValue: '1,200+',
    flightDuration: '~4.5 hrs direct',
    image: '/images/countries/uae.png',
    accent: 'from-emerald-500/20 via-transparent to-amber-500/20',
    highlight: true,
  },
  {
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    cityHub: 'Riyadh & Jeddah Centers',
    region: 'GCC',
    sectors: ['Healthcare', 'Hospitality & F&B', 'Construction & Manufacturing'],
    partners: '130+ partners',
    metricLabel: 'Market Leader',
    metricValue: '#1 in GCC',
    flightDuration: '~5 hrs direct',
    image: '/images/countries/saudi-arabia.png',
    accent: 'from-emerald-400/25 via-emerald-200/5 to-slate-900/50',
    highlight: true,
  },
  {
    name: 'Qatar',
    flag: '🇶🇦',
    cityHub: 'Doha Office (On-Ground)',
    region: 'GCC',
    sectors: ['Hospitality', 'Construction', 'Healthcare'],
    partners: '18 partners',
    metricLabel: 'Deployment Speed',
    metricValue: '14 days',
    flightDuration: '~4.5 hrs direct',
    image: '/images/countries/qatar.png',
    accent: 'from-rose-400/20 via-transparent to-emerald-400/10',
    highlight: true,
  },
  {
    name: 'Oman',
    flag: '🇴🇲',
    cityHub: 'Muscat Operations',
    region: 'GCC',
    sectors: ['Hospitality', 'Construction', 'Facility Management'],
    partners: '14+ partners',
    metricLabel: 'Visa Approvals',
    metricValue: '7 days',
    flightDuration: '~4.5 hrs direct',
    image: '/images/countries/oman.png',
    accent: 'from-amber-300/20 via-transparent to-emerald-500/10',
  },
  {
    name: 'Bahrain',
    flag: '🇧🇭',
    cityHub: 'Manama Hub',
    region: 'GCC',
    sectors: ['Hospitality & F&B', 'Facility Services', 'Retail'],
    partners: '6 partners',
    metricLabel: 'Retention Rate',
    metricValue: '94%',
    flightDuration: '~5 hrs direct',
    image: '/images/countries/bahrain.png',
    accent: 'from-pink-300/20 via-transparent to-indigo-400/20',
  },
  {
    name: 'Kuwait',
    flag: '🇰🇼',
    cityHub: 'Kuwait City Office',
    region: 'GCC',
    sectors: ['Hospitality & Restaurants', 'Retail', 'Facility Management'],
    partners: '10 partners',
    metricLabel: 'Client Satisfaction',
    metricValue: '98%',
    flightDuration: '~5 hrs direct',
    image: '/images/countries/kuwait.png',
    accent: 'from-cyan-400/25 via-transparent to-emerald-400/10',
  },
  {
    name: 'Brunei Darussalam',
    flag: '🇧🇳',
    cityHub: 'Bandar Seri Begawan',
    region: 'APAC',
    sectors: ['Hospitality & F&B', 'Retail', 'Services'],
    partners: '7 partners',
    metricLabel: 'Success Rate',
    metricValue: '96%',
    flightDuration: '~7 hrs transit',
    image: '/images/countries/brunei.png',
    accent: 'from-yellow-300/20 via-transparent to-sky-400/20',
  },
  {
    name: 'Malaysia',
    flag: '🇲🇾',
    cityHub: 'Kuala Lumpur Hub',
    region: 'APAC',
    sectors: ['Manufacturing', 'Construction', 'Healthcare'],
    partners: '5 partners',
    metricLabel: 'Processing Time',
    metricValue: '12 days',
    flightDuration: '~4.5 hrs direct',
    image: '/images/countries/malaysia.png',
    accent: 'from-red-400/25 via-transparent to-cyan-400/20',
  },
  {
    name: 'Japan',
    flag: '🇯🇵',
    cityHub: 'Technical Training Program',
    region: 'APAC',
    sectors: ['Manufacturing', 'Agriculture', 'Construction'],
    partners: '1 partner',
    metricLabel: 'Recruitment Status',
    metricValue: 'Candidates Full',
    flightDuration: '~9 hrs flight',
    image: '/images/countries/japan.png',
    accent: 'from-rose-400/25 via-transparent to-indigo-500/20',
  },
  {
    name: 'Poland',
    flag: '🇵🇱',
    cityHub: 'European Gateway',
    region: 'Europe',
    sectors: ['Manufacturing', 'Logistics', 'Construction'],
    partners: '1 partner',
    metricLabel: 'Work Permits',
    metricValue: 'Verified',
    flightDuration: '~11 hrs transit',
    image: '/images/countries/poland.png',
    accent: 'from-red-300/25 via-transparent to-slate-900/40',
  },
];

const corridorPlacements: Record<string, Omit<CorridorNode, 'label'>> = {
  'United Arab Emirates': { x: '58%', y: '50%', labelPosition: 'right', labelOffsetY: -24 },
  'Saudi Arabia': { x: '60%', y: '43%', labelPosition: 'right', labelOffsetY: 6 },
  'Qatar': { x: '57%', y: '56%', labelPosition: 'left', labelOffsetY: 10, labelOffsetX: 4 },
  'Oman': { x: '67%', y: '62%', labelPosition: 'right', labelOffsetY: 20 },
  'Bahrain': { x: '54%', y: '49%', labelPosition: 'left', labelOffsetY: -20, labelOffsetX: 6 },
  'Kuwait': { x: '59%', y: '37%', labelPosition: 'left', labelOffsetY: -4, labelOffsetX: 6 },
  'Malaysia': { x: '78%', y: '68%', labelPosition: 'right', labelOffsetY: 2 },
  'Brunei Darussalam': { x: '82%', y: '63%', labelPosition: 'right', labelOffsetY: 22 },
};

const corridorNodes: CorridorNode[] = countryShowcase
  .map((country) => {
    const placement = corridorPlacements[country.name];
    if (!placement) return null;
    return {
      label: country.name,
      ...placement,
    };
  })
  .filter((node): node is CorridorNode => Boolean(node));

const nepalHub: CorridorNode = {
  label: 'Nepal HQ',
  x: '40%',
  y: '62%',
  labelPosition: 'right',
  labelOffsetX: 8,
};

const faqItems = [
  {
    q: 'How do I verify that an overseas job demand is approved by DOFE?',
    a: 'Every vacancy managed by Inspire International Employment (License #1363/074/075) is officially registered with the Department of Foreign Employment (DOFE). Candidates can verify the demand Lot Number, approved vacancy quotas, and minimum salary directly on the official DOFE FEIMS portal (dofe.gov.np) before submitting their passport.',
  },
  {
    q: 'What are the costs involved and does Inspire charge hidden fees?',
    a: 'We strictly uphold ethical recruitment and the Nepal Government’s "Free Visa, Free Ticket" guidelines where applicable. We guarantee zero hidden or informal commissions. All mandatory statutory expenditures (pre-departure medical, insurance, and Foreign Employment Welfare Fund) are accompanied by formal receipts.',
  },
  {
    q: 'How long does the visa processing and deployment usually take?',
    a: 'Deployment velocity depends on the corridor. GCC corridors (Qatar, UAE, Saudi Arabia, Kuwait, Oman) typically take 14 to 25 days from interview selection to flight departure. Japan (SSW/TITP) and European permits involve language competency, embassy submissions, and take approximately 45 to 60 days.',
  },
  {
    q: 'What on-ground pastoral care does Inspire provide after arrival?',
    a: 'Our care continues throughout your deployment. We maintain an on-ground operations hub in Doha, Qatar, and dedicated liaison desks across Dubai and Riyadh. We assist with airport reception, civil ID/labor card issuance, initial accommodation settling, and conduct regular 30/60/90-day wellbeing check-ins.',
  },
  {
    q: 'Can fresh candidates without prior foreign employment apply?',
    a: 'Yes! We recruit for both experienced tradespeople and enthusiastic first-time candidates. Through the Inspire Academy in Kathmandu, we offer pre-interview skill brush-ups, interview coaching, workplace safety orientation, and foundational language guidance (including Japanese JFT/JLPT and workplace English).',
  },
];

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('All');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isGeneralApplication, setIsGeneralApplication] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Auto-rotate carousel when "All" is selected
  useEffect(() => {
    if (selectedRegion !== 'All') {
      setCarouselIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setCarouselIndex((prev) => {
        const totalCountries = countryShowcase.length;
        const cardsPerView = 6;
        const maxIndex = Math.ceil(totalCountries / cardsPerView) - 1;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 5000); // Rotate every 5 seconds

    return () => clearInterval(interval);
  }, [selectedRegion]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Get countries to display based on selection
  const filteredCountries = selectedRegion === 'All'
    ? countryShowcase
    : countryShowcase.filter((country) => country.region === selectedRegion);

  // Always display exactly 6 cards - cycle through if fewer than 6, paginate if more
  const getDisplayedCountries = (): CountryShowcaseItem[] => {
    const CARDS_TO_SHOW = 6;

    if (selectedRegion === 'All') {
      // For "All" view, paginate through all countries
      return filteredCountries.slice(carouselIndex * CARDS_TO_SHOW, carouselIndex * CARDS_TO_SHOW + CARDS_TO_SHOW);
    }

    // For specific regions, cycle through available countries to always show 6
    if (filteredCountries.length === 0) return [];

    const displayed: CountryShowcaseItem[] = [];
    for (let i = 0; i < CARDS_TO_SHOW; i++) {
      displayed.push(filteredCountries[i % filteredCountries.length]);
    }
    return displayed;
  };

  const displayedCountries = getDisplayedCountries();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fafaf7] text-[#0F172A] transition-colors dark:bg-slate-950 dark:text-slate-100 isolate">

      <div className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-40">
        <div className="absolute inset-x-0 top-[-164px] mx-auto h-[620px] w-full max-w-7xl bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_70%)] dark:bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.25),_transparent_80%)]" />
        <div className="absolute -left-24 top-24 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,_rgba(0,191,166,0.18),_transparent_60%)] blur-[120px] dark:opacity-40" />
        <div className="absolute right-[-64px] bottom-4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(245,158,11,0.15),_transparent_65%)] blur-[140px] dark:opacity-40" />
      </div>

      <MarketingNavbar offsetTop={false} />

      <JobApplicationModal
        isOpen={isGeneralApplication}
        onClose={() => setIsGeneralApplication(false)}
        jobTitle=""
        isGeneralApplication={true}
        jobCategories={jobCategories}
      />

      <main className="relative z-10 pt-28">
        <section id="home" className="relative bg-[#fafaf7] px-4 pb-16 pt-10 dark:bg-slate-950 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14">
          <div className="relative mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 lg:gap-14">
            <div className="space-y-8 font-[family:'Inter',_Poppins,_sans-serif] animate-fade-up">
              <div className="flex flex-wrap items-center gap-2.5 lg:flex-nowrap">
                {credentialTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex whitespace-nowrap rounded-full bg-white/75 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#315f52] shadow-[0_3px_14px_rgba(15,23,42,0.06)] ring-1 ring-emerald-950/5 backdrop-blur dark:bg-slate-900/60 dark:text-emerald-200/80 dark:ring-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-5">
                <h1 className="text-[2.35rem] font-[family:'Poppins',_Inter,_sans-serif] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#123d31] sm:text-[2.8rem] lg:text-[3.25rem] dark:text-white">
                  <span className="block">From Nepal to the</span>
                  <span className="block">World — With Pride</span>
                  <span className="block">and <span className="text-[#f26a21]">Purpose.</span></span>
                </h1>
                <p className="max-w-xl text-base leading-[1.75] text-[#52645e] sm:text-[1.05rem] dark:text-slate-300">
                  Inspire International Employment bridges talent and trust, helping Nepali professionals reach respected global destinations with confidence.
                </p>
              </div>

              <div className="relative flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => setIsGeneralApplication(true)}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#075337] px-7 py-3.5 text-base font-semibold text-white shadow-[0_14px_35px_rgba(7,83,55,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#06472f] hover:shadow-[0_18px_42px_rgba(7,83,55,0.24)] sm:px-9"
                >
                  Apply Now
                  <svg className="h-5 w-5 text-[#ff8a3d] transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>

                <a
                  href="#sectors"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#075337]/25 bg-transparent px-7 py-3.5 text-base font-semibold text-[#075337] transition duration-300 hover:-translate-y-0.5 hover:border-[#075337]/50 hover:bg-white/70 dark:border-emerald-200/30 dark:text-emerald-200 sm:px-9"
                >
                  Explore Sectors
                  <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>DOFE Licensed #1363/074/075</span>
                </div>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <a href="#faq" className="transition hover:text-emerald-600 dark:hover:text-emerald-300 underline underline-offset-4 decoration-emerald-500/40">
                  Read Candidate FAQs
                </a>
              </div>
            </div>

            <div className="relative animate-fade-right" style={{ animationDelay: '0.12s' }}>
              <div className="relative px-1 pb-4 pt-1 sm:px-3">
                <InspireHeroArtwork />
              </div>
            </div>
          </div>
        </section>

        <section className="relative px-4 pt-0 pb-20 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-x-0 top-4 mx-auto h-32 w-10/12 max-w-5xl rounded-[48px] bg-[radial-gradient(circle,_rgba(0,191,166,0.18),_transparent_65%)] blur-[90px] dark:bg-[radial-gradient(circle,_rgba(5,150,105,0.35),_transparent_70%)]" />
          <div className="relative mx-auto max-w-7xl">
            {/* Transparent blend at top of stats card */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 rounded-t-[40px] bg-gradient-to-b from-slate-50/80 via-slate-50/40 to-transparent dark:from-slate-950/80 dark:via-slate-950/40" />

            {/* Transparent blend at bottom of stats card */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-[40px] bg-gradient-to-t from-slate-50/80 via-slate-50/40 to-transparent dark:from-slate-950/80 dark:via-slate-950/40" />

            <div className={`relative rounded-[40px] ${SURFACE} p-6 sm:p-8`}>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {premiumStats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center rounded-[28px] bg-white px-6 py-6 text-center ring-1 ring-slate-200/60 transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-slate-900 dark:ring-white/10 dark:hover:shadow-slate-900/30 animate-rise-delayed"
                    style={{ animationDelay: `${0.1 * index}s` }}
                  >
                    <p className="text-3xl font-extrabold tracking-tight text-[#066f57] dark:text-emerald-300">{stat.value}</p>
                    <p className={`mt-2 ${capsStyles.stat} text-[#4B5563] dark:text-slate-400`}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* Unified Why Choose + Journey Section - ONE background, NO line */}
        <section className="relative overflow-hidden px-4 pb-16 pt-16 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950">

          {/* ONE unified diagonal gradient overlay for ENTIRE section */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-slate-50 via-50% to-amber-50/40 dark:from-emerald-950/30 dark:via-slate-950 dark:via-50% dark:to-amber-950/40" />

          {/* Accent glow - Left side (Why Choose area) */}
          <div className="pointer-events-none absolute -left-24 top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.15),_rgba(5,150,105,0.10),_transparent_65%)] blur-[100px]" />

          {/* Accent glow - Right side (Journey area) */}
          <div className="pointer-events-none absolute -right-24 bottom-24 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(245,158,11,0.15),_rgba(251,191,36,0.10),_transparent_65%)] blur-[120px]" />

          <div className="relative mx-auto max-w-7xl space-y-20">

            {/* WHY CHOOSE INSPIRE */}
            <div className="space-y-10 text-center">
              <div className="space-y-5">
                <span className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 ${capsStyles.badge} text-emerald-600 ring-1 ring-emerald-200/60 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/30`}>
                  <span className="h-2 w-2 rounded-full bg-[#066f57]" />
                  Inspire Advantage
                </span>
                <h2 className="text-3xl font-[family:'Poppins',_Inter,_sans-serif] font-semibold tracking-tight text-[#0F172A] dark:text-white">
                  Why Choose Inspire?
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-300">
                  We orchestrate every journey with ethical rigor, concierge deployment, and on-call support for both talent and employers.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {premiumBenefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className={`group relative flex flex-col overflow-hidden rounded-[36px] ${SURFACE} p-7 text-left transition duration-300 hover:-translate-y-1`}
                  >
                    <div
                      className="absolute inset-0 opacity-0 blur-[120px] transition group-hover:opacity-100"
                      style={{ background: 'radial-gradient(circle at top, rgba(245,158,11,0.15), rgba(251,191,36,0.10), rgba(252,211,77,0.05), transparent 70%)' }}
                    />
                    <div className="relative flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-100 text-xl text-amber-600 shadow-inner shadow-amber-100 dark:from-emerald-500/20 dark:to-amber-500/20 dark:text-emerald-200">
                        {benefit.icon}
                      </div>
                      <div>
                        <p className={`${capsStyles.badge} text-emerald-500 dark:text-emerald-300`}>Premium</p>
                        <h3 className="text-xl font-semibold text-[#0F172A] dark:text-white">{benefit.title}</h3>
                      </div>
                    </div>
                    <div className="relative mt-6 space-y-4">
                      {benefit.items.map((item) => (
                        <div key={item} className="flex items-start gap-4 text-sm text-slate-600 dark:text-slate-200">
                          <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#00BFA6] via-[#00C9B2] to-[#F59E0B] text-white shadow-lg shadow-emerald-200/60 dark:shadow-emerald-900/50">
                            <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l3 3 7-7" />
                            </svg>
                          </span>
                          <span className="flex-1 py-1 text-base font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* YOUR JOURNEY STARTS HERE */}
            <div id="process">
              <ProcessFlow
                title="Your Journey Starts Here"
                subtitle="From application to deployment in 14-30 days"
                steps={processSteps}
                accentColor="emerald"
              />
            </div>

          </div>
        </section>

        <section id="destinations" className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white px-4 pb-24 pt-24 sm:px-6 lg:px-8 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950">
          {/* Ambient glow */}
          <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[560px] w-full max-w-7xl">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-100/60 via-cyan-100/40 to-white blur-[140px] dark:from-emerald-500/10 dark:via-cyan-500/5 dark:to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(16,185,129,0.25),_transparent_60%)] blur-[130px] opacity-70 dark:bg-[radial-gradient(circle,_rgba(16,185,129,0.2),_transparent_70%)]" />
          </div>

          <div className="relative mx-auto max-w-7xl space-y-14 px-0 sm:px-2">
            <div className="grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-center">
              <div className="space-y-8">
                {/* Premium badge */}
                <div>
                  <span className={`inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600 shadow-[0_10px_35px_rgba(16,185,129,0.2)] ring-1 ring-emerald-100/80 dark:bg-slate-900 dark:text-emerald-200 dark:ring-emerald-500/30`}>
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
                    </span>
                    Operating Countries
                  </span>
                </div>

                <div className="space-y-4">
                  <h2 className="text-4xl font-[family:'Poppins',_Inter,_sans-serif] font-bold leading-tight text-[#0F172A] dark:text-white">
                    Nepal-trained talent thriving across 10 trusted destinations
                  </h2>
                  <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                    We pair each corridor with bilingual compliance squads, concierge arrival care, and employers that uphold Inspire&apos;s ethical code.
                  </p>
                </div>

                {/* Premium stat cards simplified */}
                <div className="grid gap-4 sm:grid-cols-2">
                  {destinationHighlights.map((highlight, idx) => (
                    <div
                      key={highlight.title}
                      className={`rounded-[32px] bg-white px-6 py-6 text-left shadow-[0_18px_40px_rgba(15,23,42,0.08)] ring-1 ring-white/70 dark:bg-slate-900/80 dark:ring-white/10 ${idx === 2 ? 'sm:col-span-2' : ''}`}
                    >
                      <p className={`${capsStyles.badge} text-emerald-500 dark:text-emerald-300`}>{highlight.title}</p>
                      <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{highlight.body}</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{highlight.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map visualization - True 3D Interactive Globe */}
              <div className="relative h-[500px] w-full perspective-[2000px] group/map">
                <div className="absolute inset-0 z-0">
                  <GlobeVisualization />
                </div>

                {/* Floating UI Overlay (HTML on top of Canvas) */}
                <div className="pointer-events-none absolute inset-0 z-10">
                  {/* Nepal HQ marker - Command Node */}
                  <div
                    className="absolute left-[58%] top-[45%] z-20 -translate-x-1/2 -translate-y-1/2 transform-style-3d"
                  >
                    <div className="absolute -inset-6 animate-[spin_10s_linear_infinite] rounded-full border border-dashed border-emerald-500/30" />
                    <div className="absolute -inset-4 rounded-full bg-emerald-500/20 blur-xl animate-pulse" />

                    <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.6)] ring-4 ring-emerald-900/40">
                      <div className="h-2 w-2 rounded-full bg-white animate-pulse" />
                    </div>

                    <div
                      className="absolute left-[calc(100%+16px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded border border-emerald-500/50 bg-slate-900/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] backdrop-blur-md"
                    >
                      Nepal HQ
                    </div>
                  </div>

                  {/* Live badge - Glass Pill Floating */}
                  <div
                    className="absolute bottom-5 left-5 z-20 flex items-center gap-3 rounded-full border border-white/10 bg-slate-900/60 px-4 py-2 text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-emerald-400 backdrop-blur-xl shadow-lg transition-transform duration-500 hover:scale-105"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    Live Intelligence
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              {/* Enhanced filter section */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <p className={`${capsStyles.meta} text-slate-500 dark:text-slate-400`}>
                    {selectedRegion === 'All'
                      ? 'Showing 6 countries at a time. Auto-rotating every 5 seconds.'
                      : `Showing ${selectedRegion} destinations. Cards flip to show all available countries.`}
                  </p>
                </div>

                {/* Premium filter buttons */}
                <div className="flex flex-wrap gap-3">
                  {destinationRegions.map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setSelectedRegion(region)}
                      className="group relative"
                    >
                      {/* Animated glow for active button */}
                      {selectedRegion === region && (
                        <div className="absolute -inset-0.5 animate-pulse rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 opacity-75 blur-md" style={{ animationDuration: '3s' }} />
                      )}

                      <span className={`relative inline-flex items-center rounded-full border px-6 py-2.5 ${capsStyles.strap} font-medium backdrop-blur-sm transition-all duration-300 ${selectedRegion === region
                        ? 'border-transparent bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] text-white shadow-[0_15px_40px_rgba(0,180,164,0.4)] hover:shadow-[0_20px_50px_rgba(0,180,164,0.5)]'
                        : 'border-emerald-100/80 bg-white/80 text-emerald-700 hover:border-emerald-200 hover:bg-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-100/50 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-emerald-200 dark:hover:border-slate-600 dark:hover:bg-slate-900'
                        }`}
                      >
                        {region}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Enhanced countries grid with premium animations */}
              <div className="relative transition-all duration-500 ease-in-out" style={{ transform: 'translateZ(0)' }}>
                {/* Subtle gradient overlay for depth */}
                <div className="pointer-events-none absolute -inset-4 -z-10 bg-gradient-to-b from-transparent via-emerald-50/30 to-transparent blur-3xl dark:via-emerald-500/5" />

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" style={{ perspective: '1500px', gridAutoRows: '1fr' }}>
                  {[0, 1, 2, 3, 4, 5].map((slotIndex) => {
                    const country = displayedCountries[slotIndex];
                    if (!country) return null;

                    return (
                      <div
                        key={`slot-${slotIndex}`}
                        className="group relative flex"
                      >
                        {/* Premium glow on hover */}
                        <div className="absolute -inset-2 rounded-[36px] bg-gradient-to-br from-emerald-400/0 via-cyan-400/0 to-amber-400/0 opacity-0 blur-2xl transition-all duration-500 group-hover:from-emerald-400/20 group-hover:via-cyan-400/15 group-hover:to-amber-400/20 group-hover:opacity-100" />

                        {/* Card container */}
                        <div className={`relative flex h-full w-full flex-col overflow-hidden ${CARD} p-5 sm:p-6 backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_40px_120px_rgba(15,23,42,0.15)] dark:group-hover:shadow-[0_40px_120px_rgba(0,0,0,0.4)]`}>
                          {/* Gradient border overlay on hover */}
                          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-emerald-500/0 via-cyan-500/0 to-amber-500/0 opacity-0 transition-opacity duration-500 group-hover:from-emerald-500/10 group-hover:via-cyan-500/5 group-hover:to-amber-500/10 group-hover:opacity-100" />

                          {/* Shimmer effect */}
                          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

                          {/* Premium animated content wrapper */}
                          <div
                            key={`${country.name}-${selectedRegion}-${carouselIndex}`}
                            className="animate-premium-reveal flex h-full flex-col opacity-0"
                            style={{
                              animationDelay: `${slotIndex * 120}ms`,
                              animationFillMode: 'forwards',
                              animationDuration: '0.7s',
                              animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                              willChange: 'opacity, transform',
                            }}
                          >
                            <div className="relative flex h-full flex-col gap-5">
                              {/* Header */}
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <div className="h-1 w-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                                    <p className={`${capsStyles.meta} bg-gradient-to-r from-emerald-500 to-cyan-600 bg-clip-text font-semibold text-transparent dark:from-emerald-300 dark:to-cyan-300`}>
                                      {country.region} Corridor
                                    </p>
                                  </div>
                                  <h3 className="mt-2 flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                                    <span className="text-3xl transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                                      {country.flag}
                                    </span>
                                    {country.name}
                                  </h3>
                                </div>
                                {country.highlight && (
                                  <div className="relative">
                                    <div className="absolute -inset-1 animate-pulse rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-50 blur" />
                                    <span className={`relative inline-flex items-center rounded-full border border-emerald-200/80 bg-gradient-to-r from-emerald-500/20 to-cyan-500/30 px-3 py-1 ${capsStyles.meta} font-semibold text-emerald-700 backdrop-blur-sm dark:border-emerald-500/30 dark:text-emerald-200`}>
                                      Hallmark
                                    </span>
                                  </div>
                                )}
                              </div>

                              <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{country.cityHub}</p>
                                {country.flightDuration && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50/80 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-800/40 dark:bg-emerald-950/40 dark:text-emerald-300">
                                    ✈️ {country.flightDuration}
                                  </span>
                                )}
                              </div>

                              <div className="relative aspect-[5/3] overflow-hidden rounded-[28px] bg-slate-100 dark:bg-slate-900/40">
                                <Image
                                  src={country.image}
                                  alt={`${country.name} showcase`}
                                  fill
                                  sizes="(min-width: 1280px) 320px, (min-width: 768px) 45vw, 90vw"
                                  className="object-cover object-center"
                                  loading="lazy"
                                />
                              </div>

                              {/* Sector tags with glassmorphism */}
                              <div className="flex flex-wrap gap-2">
                                {country.sectors.map((sector) => (
                                  <span
                                    key={sector}
                                    className={`inline-flex items-center rounded-full bg-white/80 px-3 py-1.5 ${capsStyles.meta} font-medium text-slate-700 ring-1 ring-emerald-100/80 backdrop-blur-sm transition-all duration-300 hover:bg-emerald-50 hover:ring-emerald-200 dark:bg-slate-900/80 dark:text-slate-200 dark:ring-slate-700/80 dark:hover:bg-slate-800 dark:hover:ring-slate-600`}
                                  >
                                    {sector}
                                  </span>
                                ))}
                              </div>

                              {/* Stats with enhanced design */}
                              <div className="mt-auto flex w-full flex-wrap items-center gap-5 border-t border-slate-200/80 pt-5 dark:border-slate-700/80">
                                <div className="flex-1 min-w-[40%]">
                                  <p className={`${capsStyles.meta} text-slate-500 dark:text-slate-400`}>{country.metricLabel}</p>
                                  <p className="mt-1 bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-xl font-bold text-transparent dark:from-emerald-400 dark:to-cyan-400">
                                    {country.metricValue}
                                  </p>
                                </div>
                                <div className="hidden h-10 w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent dark:via-slate-700 sm:block" />
                                <div className="flex-1 min-w-[40%]">
                                  <p className={`${capsStyles.meta} text-slate-500 dark:text-slate-400`}>Trusted Employers</p>
                                  <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{country.partners}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Premium carousel indicators */}
                {selectedRegion === 'All' && (
                  <div className="mt-12 flex items-center justify-center gap-3">
                    {Array.from({ length: Math.ceil(countryShowcase.length / 6) }).map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setCarouselIndex(index)}
                        className="group relative"
                        aria-label={`Go to slide ${index + 1}`}
                      >
                        {/* Active indicator glow */}
                        {carouselIndex === index && (
                          <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-50 blur-md" />
                        )}

                        <span className={`relative block rounded-full transition-all duration-500 ${carouselIndex === index
                          ? 'h-2.5 w-10 bg-gradient-to-r from-[#00BFA6] via-[#00D4C6] to-[#00BFA6] shadow-lg shadow-emerald-500/40'
                          : 'h-2.5 w-2.5 bg-slate-300 group-hover:w-6 group-hover:bg-slate-400 dark:bg-slate-700 dark:group-hover:bg-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className={`${capsStyles.badge} text-emerald-500 dark:text-emerald-300`}>Destination Proof</p>
                  <p className="mt-1 text-base text-slate-600 dark:text-slate-200">Snapshots from the last 12 months of Inspire deployments.</p>
                </div>
                <a
                  href="/partners"
                  className={`inline-flex items-center rounded-full border border-transparent bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] px-6 py-3 ${capsStyles.strap} text-white shadow-[0_15px_40px_rgba(0,180,164,0.35)] transition hover:-translate-y-0.5`}
                >
                  Request Playbook
                </a>
              </div>
              <div className="mt-6 flex gap-4 overflow-x-auto pb-3">
                {destinationProofs.map((proof) => (
                  <div
                    key={proof.quote}
                    className="min-w-[220px] flex-1 rounded-[28px] bg-white p-4 text-sm shadow-[0_12px_35px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/60 dark:bg-slate-900/70 dark:text-slate-100 dark:ring-white/10"
                  >
                    <p className="font-semibold text-[#0F172A] dark:text-white">“{proof.quote}”</p>
                    <p className={`mt-3 ${capsStyles.meta} text-slate-500 dark:text-slate-400`}>{proof.location}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-r from-[#00BFA6] via-[#00CAB7] to-[#00D4C6] px-6 py-8 text-white sm:flex sm:items-center sm:justify-between sm:px-10">
              <div className="space-y-2 text-center sm:text-left">
                <p className={`${capsStyles.strap} text-white/80`}>Need a new market opened?</p>
                <p className="text-2xl font-semibold">We spin up compliant corridors in as little as 45 days.</p>
              </div>
              <div className="mt-5 flex justify-center sm:mt-0">
                <a
                  href="/partners"
                  className={`inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 ${capsStyles.strap} text-white transition hover:bg-white/20 ring-1 ring-white/50`}
                >
                  Country Onboarding
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h15" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="sectors" className="relative">
          <SectorsWeServe />
        </section>

        <section id="faq" className="relative px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-4xl">
            <div className="mb-14 text-center">
              <span className={`inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-4 py-1.5 ${capsStyles.badge} text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300`}>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Transparency & Guidance
              </span>
              <h2 className="mt-4 text-3xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                Clear, factual guidance for job seekers regarding DOFE labor permits, visa clearance timelines, and overseas welfare.
              </p>
            </div>

            <div className="space-y-4">
              {faqItems.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-[0_4px_20px_rgba(15,23,42,0.03)] backdrop-blur transition-all duration-200 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left text-base font-semibold text-slate-900 transition hover:text-emerald-600 dark:text-slate-100 dark:hover:text-emerald-400 sm:p-6"
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-600 dark:bg-slate-800 dark:text-emerald-400">
                          {index + 1}
                        </span>
                        {faq.q}
                      </span>
                      <svg
                        className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 dark:text-slate-500 ${isOpen ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : ''}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-300 sm:px-6 sm:pb-6">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>



        <section id="contact" className="relative px-4 pb-24 pt-16 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-emerald-50/30 to-transparent dark:via-emerald-500/5" />
          <div className="relative mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <div className={`overflow-hidden rounded-[48px] bg-gradient-to-br from-[#00BFA6] via-[#00CAB7] to-[#00D4C6] p-1 shadow-[0_30px_100px_rgba(0,180,164,0.4)]`}>
                  <div className="rounded-[44px] bg-white px-8 py-16 text-center dark:bg-slate-900 sm:px-12 lg:px-16">
                    <div className="mx-auto max-w-2xl space-y-6">
                      <span className={`inline-flex items-center gap-2 rounded-full bg-emerald-100 px-5 py-2 ${capsStyles.badge} text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200`}>
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        Ready to Start Your Journey?
                      </span>
                      <h2 className="text-4xl font-[family:'Poppins',_Inter,_sans-serif] font-bold tracking-tight text-[#0F172A] dark:text-white">
                        Let's Make Your Global Career a Reality
                      </h2>
                      <p className="text-lg text-slate-600 dark:text-slate-300">
                        Whether you're a job seeker looking for opportunities or an employer seeking talent, we're here to help you succeed.
                      </p>
                      <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-center">
                        <a
                          href="/jobs"
                          className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00BFA6] via-[#00CAB7] to-[#00D4C6] px-10 py-4 text-base font-semibold text-white shadow-[0_25px_70px_rgba(0,180,164,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_35px_95px_rgba(0,180,164,0.45)]"
                        >
                          Browse Jobs
                          <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </a>
                        <a
                          href="/partners"
                          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-emerald-500 bg-white px-10 py-4 text-base font-semibold text-emerald-700 transition duration-300 hover:-translate-y-1 hover:border-emerald-600 hover:bg-emerald-50 dark:border-emerald-400 dark:bg-slate-900 dark:text-emerald-200 dark:hover:bg-slate-800"
                        >
                          Partner With Us
                        </a>
                      </div>
                      <div className="pt-8">
                        <p className={`${capsStyles.meta} text-slate-500 dark:text-slate-400 mb-4`}>Get in Touch</p>
                        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
                          <a href="mailto:info@inspireintl.com.np" className="flex items-center gap-2 text-slate-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            info@inspireintl.com.np
                          </a>
                          <a href="tel:015919190" className="flex items-center gap-2 text-slate-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            01-5919190
                          </a>
                          <a href="https://maps.app.goo.gl/AP8whYUsTvCtHRg79" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Kathmandu, Nepal
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex-1 overflow-hidden rounded-[48px] border border-emerald-100/60 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.08)] dark:border-emerald-500/20 dark:bg-slate-900 dark:shadow-[0_30px_80px_rgba(15,23,42,0.6)]">
                  <iframe
                    title="Inspire International Employment office location"
                    src="https://maps.google.com/maps?q=Inspire%20International%20Employment%20Pvt.%20Ltd.&t=&z=17&ie=UTF8&iwloc=&output=embed"
                    className="h-full min-h-[360px] w-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                  We are located at <span className="font-semibold text-slate-900 dark:text-white">Battisputali, Kathmandu</span>.{' '}
                  <a
                    href="https://maps.app.goo.gl/AP8whYUsTvCtHRg79"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-300 dark:hover:text-emerald-200"
                  >
                    Open in Google Maps
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter variant="full" />

      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#00BFA6] to-[#00D4C6] text-white shadow-[0_15px_40px_rgba(0,180,164,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,180,164,0.5)]"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
} 

'use client';

import Link from 'next/link';
import { useState, useRef, MouseEvent } from 'react';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';
import {
  BriefcaseIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  ChatBubbleBottomCenterTextIcon,
  HeartIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  BoltIcon,
  ShieldCheckIcon,
  AdjustmentsHorizontalIcon,
  PresentationChartLineIcon,
  ArrowPathIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  DocumentCheckIcon,
  PaperAirplaneIcon,
  PhoneIcon,
  SparklesIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

// ============================================================================
// TYPES & DATA
// ============================================================================

type ServiceType = 'job-seekers' | 'employers';

const jobSeekerServices = [
  {
    icon: BriefcaseIcon,
    title: 'Job Matching & Placement',
    description: 'We match your skills with verified international opportunities across 10+ countries, ensuring the right fit for your career goals.',
    features: ['Personalized job matching', 'Interview coordination', 'Salary negotiation support', 'Multiple opportunity access'],
    gradient: 'from-emerald-500 to-cyan-500',
    iconColor: 'text-emerald-500',
    border: 'group-hover:border-emerald-500/50',
    shadow: 'group-hover:shadow-emerald-500/20',
  },
  {
    icon: DocumentTextIcon,
    title: 'Documentation & Visa Support',
    description: 'Complete assistance with all paperwork, visa processing, and legal documentation for hassle-free international employment.',
    features: ['Document verification', 'Visa application assistance', 'Work permit processing', 'Embassy coordination'],
    gradient: 'from-blue-500 to-indigo-500',
    iconColor: 'text-blue-500',
    border: 'group-hover:border-blue-500/50',
    shadow: 'group-hover:shadow-blue-500/20',
  },
  {
    icon: AcademicCapIcon,
    title: 'Pre-Departure Training',
    description: 'Comprehensive orientation and training programs to prepare you for success in your new role and country.',
    features: ['Cultural orientation', 'Job-specific training', 'Language basics', 'Safety guidelines'],
    gradient: 'from-purple-500 to-pink-500',
    iconColor: 'text-purple-500',
    border: 'group-hover:border-purple-500/50',
    shadow: 'group-hover:shadow-purple-500/20',
  },
  {
    icon: ChatBubbleBottomCenterTextIcon,
    title: 'Career Counseling',
    description: 'Professional guidance to help you make informed career decisions and plan your international employment journey.',
    features: ['One-on-one counseling', 'Career path planning', 'Resume optimization', 'Interview preparation'],
    gradient: 'from-amber-500 to-orange-500',
    iconColor: 'text-amber-500',
    border: 'group-hover:border-amber-500/50',
    shadow: 'group-hover:shadow-amber-500/20',
  },
  {
    icon: HeartIcon,
    title: 'Medical & Insurance',
    description: 'Coordination of medical examinations and insurance coverage required for international employment.',
    features: ['Medical check-up coordination', 'Insurance guidance', 'Health certificate processing', 'Pre-departure medical prep'],
    gradient: 'from-red-500 to-rose-500',
    iconColor: 'text-red-500',
    border: 'group-hover:border-red-500/50',
    shadow: 'group-hover:shadow-red-500/20',
  },
  {
    icon: HomeIcon,
    title: 'Post-Arrival Support',
    description: 'Continued support even after you reach your destination, ensuring smooth settlement and career success.',
    features: ['30/60/90 day check-ins', 'Issue resolution', 'Contract support', 'Career progression advice'],
    gradient: 'from-green-500 to-emerald-500',
    iconColor: 'text-green-500',
    border: 'group-hover:border-green-500/50',
    shadow: 'group-hover:shadow-green-500/20',
  },
];

const employerServices = [
  {
    icon: MagnifyingGlassIcon,
    title: 'Talent Sourcing & Screening',
    description: 'Access to our database of 50,000+ pre-registered candidates with rigorous screening and verification.',
    features: ['Database access', 'Skills assessment', 'Background verification', 'Reference checks'],
    gradient: 'from-cyan-500 to-blue-500',
    iconColor: 'text-cyan-500',
    border: 'group-hover:border-cyan-500/50',
    shadow: 'group-hover:shadow-cyan-500/20',
  },
  {
    icon: BoltIcon,
    title: 'Fast Deployment (14-30 Days)',
    description: 'Industry-leading deployment speed with streamlined processes from requisition to arrival.',
    features: ['Quick turnaround', 'Batch recruitment', 'Emergency deployment', 'Timeline tracking'],
    gradient: 'from-violet-500 to-purple-500',
    iconColor: 'text-violet-500',
    border: 'group-hover:border-violet-500/50',
    shadow: 'group-hover:shadow-violet-500/20',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Compliance & Legal Support',
    description: 'Full compliance with Nepal and destination country regulations, visa processing, and legal documentation.',
    features: ['Nepal DoFE compliance', 'Destination country regulations', 'Contract management', 'Legal documentation'],
    gradient: 'from-emerald-500 to-green-500',
    iconColor: 'text-emerald-500',
    border: 'group-hover:border-emerald-500/50',
    shadow: 'group-hover:shadow-emerald-500/20',
  },
  {
    icon: AdjustmentsHorizontalIcon,
    title: 'Customized Recruitment',
    description: 'Tailored recruitment solutions based on your industry, role requirements, and company culture.',
    features: ['Industry specialization', 'Role-specific sourcing', 'Cultural fit assessment', 'Custom selection criteria'],
    gradient: 'from-orange-500 to-amber-500',
    iconColor: 'text-orange-500',
    border: 'group-hover:border-orange-500/50',
    shadow: 'group-hover:shadow-orange-500/20',
  },
  {
    icon: PresentationChartLineIcon,
    title: 'Workforce Consulting',
    description: 'Strategic guidance on workforce planning, salary benchmarking, and market insights.',
    features: ['Market intelligence', 'Salary benchmarking', 'Workforce planning', 'Retention strategies'],
    gradient: 'from-pink-500 to-rose-500',
    iconColor: 'text-pink-500',
    border: 'group-hover:border-pink-500/50',
    shadow: 'group-hover:shadow-pink-500/20',
  },
  {
    icon: ArrowPathIcon,
    title: 'Replacement & SLA Guarantee',
    description: 'Comprehensive 90-day probationary replacement warranty with zero administrative surcharges.',
    features: ['90-day free replacement', '14-day re-deployment turnaround', 'DOFE bilateral compliant', 'Quality assurance oversight'],
    gradient: 'from-teal-500 to-cyan-500',
    iconColor: 'text-teal-500',
    border: 'group-hover:border-teal-500/50',
    shadow: 'group-hover:shadow-teal-500/20',
  },
];

const processSteps = [
  { number: 1, title: 'Initial Consultation', description: 'Understanding your specific requirements and goals.', icon: ChatBubbleLeftRightIcon },
  { number: 2, title: 'Matching & Selection', description: 'Connecting the right talent with the right opportunity.', icon: ClipboardDocumentCheckIcon },
  { number: 3, title: 'Documentation', description: 'Complete visa and legal documentation processing.', icon: DocumentCheckIcon },
  { number: 4, title: 'Preparation', description: 'Pre-departure training and medical coordination.', icon: AcademicCapIcon },
  { number: 5, title: 'Deployment', description: 'Travel arrangement and arrival coordination.', icon: PaperAirplaneIcon },
  { number: 6, title: 'Follow-up', description: 'Ongoing support and performance monitoring.', icon: PhoneIcon },
];

// ============================================================================
// COMPONENTS
// ============================================================================

function ServiceCard({ service, index }: { service: any; index: number }) {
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

    const rotateX = ((y - centerY) / centerY) * -2;
    const rotateY = ((x - centerX) / centerX) * 2;

    setRotation({ x: rotateX, y: rotateY });
    setSpotlight({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setSpotlight(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      className="group relative cursor-pointer perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        animation: 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        animationDelay: `${index * 100}ms`,
        opacity: 0,
      }}
    >
      <div
        className="relative h-full transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
      >
        {/* Outer Glow */}
        <div className={`absolute -inset-0.5 rounded-[32px] bg-gradient-to-br ${service.gradient} opacity-0 blur-xl transition-all duration-500 group-hover:opacity-40`} />

        {/* Card Body */}
        <div className={`relative h-full overflow-hidden rounded-[28px] border border-slate-200/60 bg-white/50 p-8 backdrop-blur-xl transition-all duration-300 dark:border-slate-700/60 dark:bg-slate-900/50 ${service.border}`}>

          {/* Spotlight */}
          <div
            className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(600px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255,255,255,0.1), transparent 40%)`,
              opacity: spotlight.opacity,
            }}
          />

          {/* Icon */}
          <div className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${service.gradient} p-0.5 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-white dark:bg-slate-900">
              <service.icon className={`h-8 w-8 ${service.iconColor}`} />
            </div>
          </div>

          {/* Content */}
          <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{service.title}</h3>
          <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{service.description}</p>

          {/* Features */}
          <ul className="space-y-3">
            {service.features.map((feature: string) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                <CheckCircleIcon className={`h-5 w-5 flex-shrink-0 bg-gradient-to-br ${service.gradient} bg-clip-text text-transparent`} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<ServiceType>('job-seekers');
  const currentServices = activeTab === 'job-seekers' ? jobSeekerServices : employerServices;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingNavbar />

      {/* Background Ambient Effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[10%] h-[800px] w-[800px] animate-blob rounded-full bg-teal-200/20 blur-[120px] mix-blend-multiply filter dark:bg-teal-900/20" />
        <div className="absolute -right-[10%] top-[20%] h-[800px] w-[800px] animate-blob animation-delay-2000 rounded-full bg-violet-200/20 blur-[120px] mix-blend-multiply filter dark:bg-violet-900/20" />
        <div className="absolute bottom-[10%] left-[20%] h-[800px] w-[800px] animate-blob animation-delay-4000 rounded-full bg-orange-200/20 blur-[120px] mix-blend-multiply filter dark:bg-orange-900/20" />
        <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.02]" />
      </div>

      {/* Hero Section */}
      <section className="relative px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex animate-fade-up">
            <div className="group relative rounded-full border border-slate-200 bg-white/50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-500 backdrop-blur-md transition-colors hover:border-slate-300 hover:bg-white/80 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <SparklesIcon className="h-4 w-4 text-teal-500" />
                <span>World-Class Recruitment</span>
              </span>
            </div>
          </div>

          <h1 className="mb-6 animate-fade-up text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl" style={{ animationDelay: '0.1s' }}>
            Comprehensive <span className="bg-gradient-to-r from-teal-500 via-violet-500 to-orange-500 bg-clip-text text-transparent">Solutions</span>
          </h1>

          <p className="mx-auto mb-12 max-w-2xl animate-fade-up text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-xl" style={{ animationDelay: '0.2s' }}>
            End-to-end recruitment services tailored for global success.
            Whether you're seeking talent or opportunity, we bridge the gap with precision.
          </p>

          {/* Tab Switcher */}
          <div className="mx-auto inline-flex animate-fade-up rounded-full border border-slate-200 bg-white/50 p-1.5 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/50" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={() => setActiveTab('job-seekers')}
              className={`relative rounded-full px-8 py-3 text-sm font-bold transition-all duration-300 ${activeTab === 'job-seekers'
                ? 'bg-slate-900 text-white shadow-lg dark:bg-white dark:text-slate-900'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
            >
              For Job Seekers
            </button>
            <button
              onClick={() => setActiveTab('employers')}
              className={`relative rounded-full px-8 py-3 text-sm font-bold transition-all duration-300 ${activeTab === 'employers'
                ? 'bg-slate-900 text-white shadow-lg dark:bg-white dark:text-slate-900'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
            >
              For Employers
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative px-4 pb-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {currentServices.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Preparation Curriculum & Ethical Standards */}
      <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <ShieldCheckIcon className="h-4 w-4" />
              <span>Inspire Academy & Excellence</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Comprehensive Candidate Readiness Curriculum
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
              Beyond placement, we invest in foundational skills, regulatory compliance, and cultural readiness so every candidate thrives from day one.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                <AcademicCapIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Language & Fluency</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Targeted Japanese (JFT-Basic/JLPT N4-N3), professional workplace English, and conversational Arabic for GCC environments.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">JLPT/JFT Prep</span>
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">Conversational</span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <ShieldCheckIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Workplace Safety & OSHA</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                International safety standards, hazardous equipment handling, emergency first aid, and site protocol certifications.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">Hazard Safety</span>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">First Aid Certified</span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <ChatBubbleLeftRightIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Cross-Cultural Etiquette</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Country-specific legal rights, local customs, civic norms, and professional workplace communication expectations.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">Local Laws</span>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">Cultural Norms</span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                <BoltIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Remittance & Financial Literacy</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Formal banking channels, zero-loss digital remittance to Nepal, personal savings planning, and fraud protection guidance.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700 dark:bg-purple-950/50 dark:text-purple-300">Bank Accounts</span>
                <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700 dark:bg-purple-950/50 dark:text-purple-300">Remittance Guide</span>
              </div>
            </div>
          </div>

          {/* Ethical Charter Banner */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent p-8 dark:border-emerald-500/30 dark:bg-slate-900/80">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <CheckCircleIcon className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">DOFE License #1363/074/075 · NAFEA Member</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Our Zero Hidden-Cost & Ethical Recruitment Guarantee</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Every employment contract through Inspire International Employment is backed by authentic demand letters verified by the Department of Foreign Employment (DOFE) and the respective Nepalese Embassies. We strictly enforce employer-pays principles where applicable and protect candidates against illegal intermediary commissions.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <Link
                  href="/legal-documents"
                  className="rounded-full bg-emerald-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-emerald-500 hover:shadow-emerald-500/25 dark:bg-emerald-500 dark:hover:bg-emerald-400"
                >
                  Verify Credentials
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative overflow-hidden bg-white/50 py-32 backdrop-blur-sm dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-20 text-center">
            <h2 className="mb-4 text-4xl font-bold text-slate-900 dark:text-white">Our Process</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Streamlined for speed, compliance, and quality.</p>
          </div>

          <div className="grid gap-12 md:grid-cols-3 lg:grid-cols-6">
            {processSteps.map((step, index) => (
              <div key={step.number} className="group relative text-center">
                {index < processSteps.length - 1 && (
                  <div className="absolute left-1/2 top-8 -z-10 hidden h-0.5 w-full bg-gradient-to-r from-slate-200 to-transparent dark:from-slate-800 lg:block" />
                )}

                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg ring-1 ring-slate-100 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl dark:bg-slate-800 dark:ring-slate-700">
                  <step.icon className="h-8 w-8 text-teal-500" />
                </div>

                <div className="mb-2 text-sm font-bold uppercase tracking-wider text-teal-500">Step 0{step.number}</div>
                <h3 className="mb-2 font-bold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-4 py-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[40px] bg-slate-900 px-6 py-20 text-center shadow-2xl dark:bg-white sm:px-16">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-teal-500 blur-[100px]" />
            <div className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-violet-500 blur-[100px]" />
          </div>

          <div className="relative z-10">
            <h2 className="mb-6 text-4xl font-bold tracking-tight text-white dark:text-slate-900 sm:text-5xl">
              Ready to Start Your Journey?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 dark:text-slate-600">
              {activeTab === 'job-seekers'
                ? 'Join thousands of professionals who have found their dream careers abroad with us.'
                : 'Partner with us to build your world-class team with speed and precision.'}
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={activeTab === 'job-seekers' ? '/jobs' : '/contact'}
                className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-base font-bold text-slate-900 transition-transform hover:scale-105 dark:bg-slate-900 dark:text-white"
              >
                {activeTab === 'job-seekers' ? 'Browse Opportunities' : 'Contact Sales'}
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 px-8 text-base font-bold text-white transition-colors hover:bg-white/10 dark:border-slate-900/20 dark:text-slate-900 dark:hover:bg-slate-900/5"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter variant="full" />
    </div>
  );
}
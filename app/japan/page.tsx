'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';
import {
    GlobeAltIcon,
    AcademicCapIcon,
    CheckCircleIcon,
    BuildingOfficeIcon,
    ExclamationTriangleIcon,
    ClockIcon,
    UserGroupIcon,
    ShieldCheckIcon,
    CurrencyYenIcon,
    BriefcaseIcon,
    DocumentCheckIcon,
    TicketIcon,
    QuestionMarkCircleIcon,
    ChevronDownIcon,
    ChevronUpIcon
} from '@heroicons/react/24/outline';

// --- Components ---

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

function SpotlightCard({ children, className = '', gradient = 'from-slate-200 to-slate-100' }: { children: React.ReactNode; className?: string; gradient?: string }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -3;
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
                <div className={`absolute -inset-0.5 rounded-[32px] bg-gradient-to-br ${gradient} opacity-0 blur-xl transition-all duration-500 group-hover:opacity-40`} />
                <div className="relative h-full overflow-hidden rounded-[28px] border border-slate-200/60 bg-white/60 p-8 backdrop-blur-xl transition-all duration-300 dark:border-slate-700/60 dark:bg-slate-900/60 leading-relaxed">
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

function AccordionItem({ question, answer }: { question: string; answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-slate-200 dark:border-slate-800">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between py-4 text-left font-medium text-slate-900 dark:text-white hover:text-rose-500 transition-colors"
            >
                <span>{question}</span>
                {isOpen ? <ChevronUpIcon className="h-5 w-5 text-rose-500" /> : <ChevronDownIcon className="h-5 w-5 text-slate-500" />}
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
            >
                <div className="pb-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                    {answer}
                </div>
            </motion.div>
        </div>
    );
}

// --- Data ---

const visaTypes = [
    {
        title: 'TITP (Technical Intern Training)',
        description: 'Entry-level skill development program. Ideal for gaining experience.',
        duration: '1–5 years',
        suitable: 'Agriculture, Construction, Manufacturing',
        icon: AcademicCapIcon,
        gradient: 'from-blue-400 to-indigo-500',
        color: 'text-blue-500'
    },
    {
        title: 'SSW Type 2',
        description: 'Advanced skills. Renewable indefinitely with family sponsorship options.',
        duration: 'Indefinite',
        suitable: 'Specialized Construction, Shipbuilding',
        icon: CheckCircleIcon,
        gradient: 'from-amber-400 to-orange-500',
        color: 'text-amber-500'
    }
];

const processSteps = [
    { step: 1, title: 'Licensed Agency', desc: 'Contact a DoFE-registered manpower agency.', icon: UserGroupIcon },
    { step: 2, title: 'Training', desc: 'Enroll in JLPT N4/N5 and skill training.', icon: AcademicCapIcon },
    { step: 3, title: 'Exams', desc: 'Pass the required language & skill tests.', icon: DocumentCheckIcon },
    { step: 4, title: 'Job Matching', desc: 'Connect with verified Japanese employers.', icon: BriefcaseIcon },
    { step: 5, title: 'Interview', desc: 'Face-to-face or video interview with the employer.', icon: UserGroupIcon },
    { step: 6, title: 'Contract', desc: 'Sign clear, translated employment contract.', icon: TicketIcon },
    { step: 7, title: 'COE & Visa', desc: 'Employer applies for COE; you apply for Visa.', icon: ShieldCheckIcon },
    { step: 8, title: 'Orientation', desc: 'Mandatory pre-departure cultural briefing.', icon: GlobeAltIcon },
];



const faqs = [
    { q: 'Is Japanese language mandatory?', a: 'Yes, for most visas (TITP, SSW), JLPT N4 or JFT-Basic is required. It ensures safety and better career growth.' },
    { q: 'Can I change jobs in Japan?', a: 'Yes, if it falls under the same visa category. You must notify immigration and ensure the new employer is authorized.' },
    { q: 'Can I bring my family?', a: 'TITP does not allow family. SSW Type 2 allows family sponsorship.' },
    { q: 'Is it safe to work in Japan?', a: 'Yes, Japan has strong labor laws protecting foreign workers. Always recruit through legal, government-approved channels.' },
];

// --- Main Page ---

export default function JapanPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 overflow-x-hidden" ref={containerRef}>
            <MarketingNavbar offsetTop={false} />
            <StarDust />

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Abstract Art */}
                <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-rose-500/10 to-transparent blur-3xl pointer-events-none" />
                <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-rose-600 mb-8 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-400"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                        </span>
                        <span className="text-sm font-bold tracking-wide uppercase">Premier Destination 2025</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6"
                    >
                        Work in <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">Japan</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-10"
                    >
                        An economic powerhouse with world-class infrastructure and strong legal protections for foreign workers. Your gateway to a secure, professional future.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="inline-flex flex-col items-center gap-4 sm:flex-row bg-white dark:bg-slate-800 p-2 pr-6 rounded-full shadow-xl ring-1 ring-slate-200 dark:ring-slate-700"
                    >
                        <span className="px-6 py-3 rounded-full bg-amber-100 text-amber-700 font-bold uppercase tracking-wider text-sm dark:bg-amber-900/40 dark:text-amber-400">
                            Update
                        </span>
                        <span className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200 px-4 sm:px-0">
                            <ExclamationTriangleIcon className="h-5 w-5 text-amber-500" />
                            Recruitment Currently Full
                        </span>
                    </motion.div>
                </div>
            </div>

            {/* Why Japan Grid */}
            <section className="relative py-20 bg-white/50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Why Japan?</h2>
                        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400">
                            A blend of tradition and innovation offering unique benefits for Nepali workers.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <SpotlightCard gradient="from-emerald-400 to-teal-500">
                            <ShieldCheckIcon className="h-10 w-10 text-emerald-500 mb-6" />
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Legal Protection</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Strong labor laws ensured by the Japanese government. Binding contracts, regulated hours, and clear salary structures.
                            </p>
                        </SpotlightCard>
                        <SpotlightCard gradient="from-indigo-400 to-purple-500">
                            <BuildingOfficeIcon className="h-10 w-10 text-indigo-500 mb-6" />
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Global Brands</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Home to giants like Toyota and Sony. Working here means exposure to world-class technology and industrial discipline.
                            </p>
                        </SpotlightCard>
                        <SpotlightCard gradient="from-rose-400 to-orange-500">
                            <UserGroupIcon className="h-10 w-10 text-rose-500 mb-6" />
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Respect & Harmony</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Experience the culture of "Wa" (Harmony). Safe work environments with a focus on precision and punctuality.
                            </p>
                        </SpotlightCard>
                    </div>
                </div>
            </section>

            {/* Partnership Gallery */}
            <section className="py-20 px-4 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-rose-600 mb-4 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-400"
                        >
                            <span className="text-sm font-bold tracking-wide uppercase">Our Partnerships</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl font-bold text-slate-900 dark:text-white mb-4"
                        >
                            Building Strong Japan-Nepal Relations
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400"
                        >
                            We work directly with Japanese employers and supervising organizations to ensure the best opportunities for Nepali workers.
                        </motion.p>
                    </div>

                    {/* Photo Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {[
                            { src: '/images/japan/IMG-20260131-WA0020.jpg', alt: 'Inspire team with Japanese delegation', span: 'md:col-span-2 md:row-span-2' },
                            { src: '/images/japan/IMG-20260131-WA0001.jpg', alt: 'Airport welcome ceremony' },
                            { src: '/images/japan/IMG-20260131-WA0019.jpg', alt: 'Strategic partnership meeting' },
                            { src: '/images/japan/IMG-20260131-WA0023.jpg', alt: 'Partnership meeting' },
                            { src: '/images/japan/IMG-20260131-WA0030.jpg', alt: 'Traditional welcome ceremony' },
                            { src: '/images/japan/IMG-20260131-WA0017.jpg', alt: 'Japanese delegates visit Inspire office', span: 'md:col-span-2' },
                            { src: '/images/japan/IMG-20260131-WA0036.jpg', alt: 'Cultural exchange' },
                            { src: '/images/japan/IMG-20260131-WA0000.jpg', alt: 'Business discussion' },
                        ].map((photo, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`group relative overflow-hidden rounded-2xl ${photo.span || ''}`}
                            >
                                <div className={`relative ${photo.span?.includes('row-span-2') ? 'h-80 md:h-full min-h-[320px]' : 'h-48 md:h-56'} w-full`}>
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                        <p className="text-white text-sm font-medium">{photo.alt}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Stats below gallery */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
                    >
                        {[
                            { value: '50+', label: 'Japanese Employers' },
                            { value: '10+', label: 'Supervising Organizations' },
                            { value: '500+', label: 'Workers Deployed' },
                            { value: '5+', label: 'Years Partnership' },
                        ].map((stat, index) => (
                            <div key={index} className="text-center p-6 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/60 dark:border-slate-700/60">
                                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">{stat.value}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Visa Pathways */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-16">
                        Visa Pathways
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {visaTypes.map((visa) => (
                            <SpotlightCard key={visa.title} gradient={visa.gradient} className="flex flex-col h-full">
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 ${visa.color}`}>
                                        <visa.icon className="h-8 w-8" />
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300`}>
                                        {visa.duration}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{visa.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow">{visa.description}</p>
                                <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-500 uppercase tracking-widest mb-2">Best For</p>
                                    <p className="text-slate-900 dark:text-white font-medium">{visa.suitable}</p>
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process to Japan - Premium Vertical Timeline */}
            <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-20"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-50 to-indigo-50 shadow-lg shadow-rose-100/50 ring-1 ring-rose-200/40 dark:from-rose-900/30 dark:to-indigo-900/30 dark:ring-rose-500/30 mb-6"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75 animate-ping"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-rose-500 to-indigo-500"></span>
                            </span>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-rose-600 to-indigo-600 bg-clip-text text-transparent">
                                Your Journey
                            </span>
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
                            Process to <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">Japan</span>
                        </h2>
                        <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                            Your journey to Japan is structured and transparent. Here is how we guide you every step of the way.
                        </p>
                    </motion.div>

                    {/* Vertical Timeline */}
                    <div className="max-w-4xl mx-auto">
                        <div className="relative">
                            {/* Animated Gradient Line */}
                            <motion.div
                                initial={{ height: 0 }}
                                whileInView={{ height: '100%' }}
                                viewport={{ once: true }}
                                transition={{ duration: 2, ease: "easeOut" }}
                                className="absolute left-6 md:left-8 top-0 w-1 rounded-full bg-gradient-to-b from-rose-500 via-pink-500 via-50% to-indigo-600"
                                style={{ originY: 0 }}
                            />

                            <div className="space-y-8">
                                {processSteps.map((step, idx) => (
                                    <motion.div
                                        key={step.title}
                                        initial={{ opacity: 0, x: -60 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-80px" }}
                                        transition={{
                                            duration: 0.6,
                                            delay: idx * 0.12,
                                            type: "spring",
                                            stiffness: 100,
                                            damping: 15
                                        }}
                                        className="relative pl-20 md:pl-24 group"
                                    >
                                        {/* Icon Badge */}
                                        <motion.div
                                            initial={{ scale: 0, rotate: -180 }}
                                            whileInView={{ scale: 1, rotate: 0 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 0.5,
                                                delay: idx * 0.12 + 0.2,
                                                type: "spring",
                                                stiffness: 200
                                            }}
                                            className="absolute left-0 top-4 flex h-14 w-14 md:h-16 md:w-16 items-center justify-center"
                                        >
                                            {/* Glow effect */}
                                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rose-500/20 to-indigo-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                            {/* Main badge */}
                                            <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 group-hover:shadow-2xl group-hover:scale-110 group-hover:border-rose-200 dark:group-hover:border-rose-500/30 transition-all duration-300">
                                                <step.icon className="h-7 w-7 md:h-8 md:w-8 text-rose-500 group-hover:text-indigo-500 transition-colors duration-300" />
                                            </div>

                                            {/* Step number */}
                                            <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-indigo-600 text-xs font-bold text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                                {step.step}
                                            </div>
                                        </motion.div>

                                        {/* Content Card */}
                                        <motion.div
                                            whileHover={{ y: -6, scale: 1.01 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                            className="relative p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-800/80 shadow-lg hover:shadow-2xl border border-slate-100 dark:border-slate-700/50 backdrop-blur-sm transition-all duration-300 cursor-pointer overflow-hidden"
                                        >
                                            {/* Step Number Watermark */}
                                            <span className="absolute top-4 right-4 text-6xl md:text-7xl font-black text-slate-100 dark:text-slate-800/30 select-none">
                                                {String(step.step).padStart(2, '0')}
                                            </span>

                                            {/* Hover gradient overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-rose-500/0 via-pink-500/0 to-indigo-500/0 opacity-0 group-hover:from-rose-500/5 group-hover:via-pink-500/3 group-hover:to-indigo-500/5 group-hover:opacity-100 transition-all duration-500" />

                                            <div className="relative z-10">
                                                <h4 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-rose-500 transition-colors duration-300">
                                                    {step.title}
                                                </h4>
                                                <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                                                    {step.desc}
                                                </p>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Timeline Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.2 }}
                        className="mt-16 flex justify-center"
                    >
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-slate-50 to-rose-50/50 shadow-lg shadow-slate-200/60 border border-slate-200/60 dark:from-slate-900 dark:to-rose-900/20 dark:shadow-slate-900/60 dark:border-slate-700/60">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-indigo-600 shadow-md">
                                <ClockIcon className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Average Timeline</div>
                                <div className="text-base font-bold bg-gradient-to-r from-rose-600 to-indigo-600 bg-clip-text text-transparent">3-6 months</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 px-4">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-12">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-2">
                        {faqs.map((faq, idx) => (
                            <AccordionItem key={idx} question={faq.q} answer={faq.a} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Banner */}
            <section className="py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 sm:p-12 text-center shadow-2xl">
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
                            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                                Recruitment quotas open periodically. Contact us to verify your eligibility and start language preparation early.
                            </p>
                            <div className="flex justify-center gap-4">
                                <Link href="/contact" className="px-8 py-3 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition-colors">
                                    Contact Us
                                </Link>
                                <Link href="/services" className="px-8 py-3 bg-transparent border border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-colors">
                                    Our Services
                                </Link>
                            </div>
                        </div>
                        {/* Background Pattern */}
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl" />
                        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 rounded-full bg-rose-500/20 blur-3xl" />
                    </div>
                </div>
            </section>

            <MarketingFooter variant="full" />
        </div>
    );
}

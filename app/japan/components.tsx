'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Lang } from './translations';

/* ── Sakura Petals ── */
export function SakuraPetals() {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number; opacity: number }>>([]);
  useEffect(() => {
    setPetals(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 15,
        duration: 10 + Math.random() * 15,
        size: 8 + Math.random() * 14,
        opacity: 0.3 + Math.random() * 0.5,
      }))
    );
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-sakura-fall"
          style={{
            left: `${p.left}%`,
            top: '-20px',
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: p.opacity,
          }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 20 20" fill="none">
            <path
              d="M10 0C10 0 13 6 13 10C13 14 10 20 10 20C10 20 7 14 7 10C7 6 10 0 10 0Z"
              fill="currentColor"
              className="text-pink-300 dark:text-pink-400/60"
            />
            <path
              d="M0 10C0 10 6 7 10 7C14 7 20 10 20 10C20 10 14 13 10 13C6 13 0 10 0 10Z"
              fill="currentColor"
              className="text-pink-200 dark:text-pink-500/40"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

/* ── Fuji Divider ── */
export function FujiDivider() {
  return (
    <div className="relative w-full h-24 overflow-hidden pointer-events-none select-none">
      <svg viewBox="0 0 1440 100" className="w-full h-full" preserveAspectRatio="none">
        <path d="M0,100 L480,100 L600,30 L660,5 L680,0 L700,5 L760,30 L880,100 L1440,100 L1440,100 L0,100 Z" className="fill-slate-100/60 dark:fill-slate-800/30" />
        <path d="M640,15 L660,5 L680,0 L700,5 L720,15" fill="none" className="stroke-white dark:stroke-slate-300/50" strokeWidth="2" />
      </svg>
    </div>
  );
}

/* ── Torii Gate SVG ── */
export function ToriiGate({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 50" className={`${className}`} fill="none">
      <rect x="8" y="10" width="4" height="38" rx="1" className="fill-red-500/80 dark:fill-red-400/60" />
      <rect x="48" y="10" width="4" height="38" rx="1" className="fill-red-500/80 dark:fill-red-400/60" />
      <rect x="4" y="6" width="52" height="5" rx="2" className="fill-red-600/90 dark:fill-red-500/70" />
      <rect x="2" y="0" width="56" height="4" rx="2" className="fill-red-700 dark:fill-red-600/80" />
      <path d="M0 0 Q30 -6 60 0" className="stroke-red-700 dark:stroke-red-600/80" strokeWidth="3" fill="none" />
      <rect x="6" y="18" width="48" height="3" rx="1" className="fill-red-500/70 dark:fill-red-400/50" />
    </svg>
  );
}

/* ── Language Toggle ── */
export function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="inline-flex items-center rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-1.5 shadow-xl ring-1 ring-slate-200/60 dark:ring-slate-700/60">
      <button
        onClick={() => setLang('en')}
        className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${lang === 'en' ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg shadow-red-500/30' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
      >
        EN
      </button>
      <button
        onClick={() => setLang('ja')}
        className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${lang === 'ja' ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg shadow-red-500/30' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
        style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
      >
        日本語
      </button>
    </div>
  );
}

/* ── Section Badge ── */
export function SectionBadge({ text, lang }: { text: { en: string; ja: string }; lang: Lang }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-red-50 to-rose-50 shadow-lg shadow-red-100/50 ring-1 ring-red-200/40 dark:from-red-900/20 dark:to-rose-900/20 dark:ring-red-500/30 mb-6"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-red-500 to-rose-500" />
      </span>
      <span
        className="text-xs font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent"
        style={{ fontFamily: lang === 'ja' ? "'Noto Sans JP', sans-serif" : 'inherit' }}
      >
        {text[lang]}
      </span>
    </motion.div>
  );
}

/* ── Accordion Item ── */
export function AccordionItem({ question, answer, lang }: { question: { en: string; ja: string }; answer: { en: string; ja: string }; lang: Lang }) {
  const [isOpen, setIsOpen] = useState(false);
  const jp = lang === 'ja' ? { fontFamily: "'Noto Sans JP', sans-serif" } : {};
  return (
    <div className="border-b border-slate-200 dark:border-slate-800">
      <button onClick={() => setIsOpen(!isOpen)} className="flex w-full items-center justify-between py-5 text-left font-semibold text-slate-900 dark:text-white hover:text-red-500 transition-colors" style={jp}>
        <span>{question[lang]}</span>
        <svg className={`h-5 w-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-red-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <motion.div initial={false} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
        <div className="pb-5 text-slate-600 dark:text-slate-400 leading-relaxed" style={jp}>{answer[lang]}</div>
      </motion.div>
    </div>
  );
}

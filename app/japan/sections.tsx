'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SectionBadge, AccordionItem, ToriiGate } from './components';
import { t, Lang } from './translations';

const JP = { fontFamily: "'Noto Sans JP', sans-serif" };
const s = (lang: Lang) => (lang === 'ja' ? JP : {});

export function PurposeSection({ lang }: { lang: Lang }) {
  return (
    <section className="relative py-20 bg-seigaiha">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionBadge text={t.purpose.badge} lang={lang} />
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8 leading-snug" style={s(lang)}>
          {t.purpose.title[lang]}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl mx-auto" style={s(lang)}>
          {t.purpose.body[lang]}
        </motion.p>
      </div>
    </section>
  );
}

export function WhyJapanSection({ lang }: { lang: Lang }) {
  const icons = [
    <svg key="s" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
    <svg key="b" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>,
    <svg key="u" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>,
  ];
  const gradients = ['from-emerald-400 to-teal-500', 'from-indigo-400 to-purple-500', 'from-red-400 to-rose-500'];
  const iconColors = ['text-emerald-500', 'text-indigo-500', 'text-red-500'];
  return (
    <section id="overview" className="relative py-20 bg-white/50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionBadge text={t.whyJapan.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.whyJapan.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.whyJapan.subtitle[lang]}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {t.whyCards.map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="group relative">
              <div className={`absolute -inset-0.5 rounded-[32px] bg-gradient-to-br ${gradients[i]} opacity-0 blur-xl transition-all duration-500 group-hover:opacity-40`} />
              <div className="relative h-full overflow-hidden rounded-[28px] border border-slate-200/60 bg-white/60 p-8 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 transition-all hover:-translate-y-1">
                <div className={`${iconColors[i]} mb-6`}>{icons[i]}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2" style={s(lang)}>{card.title[lang]}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed" style={s(lang)}>{card.desc[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TITPSection({ lang }: { lang: Lang }) {
  return (
    <section id="titp" className="py-20 px-4 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.titp.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.titp.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.titp.subtitle[lang]}</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-500/10 to-transparent rounded-bl-full" />
             <div className="space-y-6 relative z-10">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-red-500 mb-2">Overview / 概要</h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed" style={s(lang)}>{t.titp.overview[lang]}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-red-500 mb-2">Best For / 対象者</h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed" style={s(lang)}>{t.titp.bestFor[lang]}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-red-500 mb-2">Common Sectors / 主な分野</h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed" style={s(lang)}>{t.titp.sectors[lang]}</p>
                </div>
                
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/50">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3" style={s(lang)}>{t.titp.eligibilityTitle[lang]}</h4>
                  <ul className="space-y-2">
                    {t.titp.eligibility.map((item, i) => (
                      <li key={i} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide w-24 shrink-0" style={s(lang)}>{item.label[lang]}:</span>
                        <span className="text-sm text-slate-700 dark:text-slate-300" style={s(lang)}>{item.value[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
             </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
            <Image src="/images/japan/IMG-20260131-WA0023.jpg" alt="TITP Training" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
               <h3 className="text-white text-xl font-bold" style={s(lang)}>Practical Work Exposure</h3>
               <p className="text-slate-200 text-sm mt-1">Gaining structured technical training in Japan.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SSWSection({ lang }: { lang: Lang }) {
  return (
    <section id="ssw" className="py-20 px-4 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.ssw.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.ssw.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.ssw.subtitle[lang]}</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-96 rounded-3xl overflow-hidden shadow-2xl md:order-1 order-2">
            <Image src="/images/japan/IMG-20260131-WA0001.jpg" alt="SSW Arrival" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
               <h3 className="text-white text-xl font-bold" style={s(lang)}>Job-Ready Skilled Workers</h3>
               <p className="text-slate-200 text-sm mt-1">Aspirational, skilled, career-focused and premium pathway.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden md:order-2 order-1">
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-bl-full" />
             <div className="space-y-6 relative z-10">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-500 mb-2">Overview / 概要</h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed" style={s(lang)}>{t.ssw.overview[lang]}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-500 mb-2">Best For / 対象者</h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed" style={s(lang)}>{t.ssw.bestFor[lang]}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-500 mb-2">Main Focus Sectors / 主な分野</h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed" style={s(lang)}>{t.ssw.sectors[lang]}</p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700/50">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3" style={s(lang)}>{t.ssw.eligibilityTitle[lang]}</h4>
                  <ul className="space-y-2">
                    {t.ssw.eligibility.map((item, i) => (
                      <li key={i} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide w-24 shrink-0" style={s(lang)}>{item.label[lang]}:</span>
                        <span className="text-sm text-slate-700 dark:text-slate-300" style={s(lang)}>{item.value[lang]}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-xl bg-indigo-500/10 p-3 text-xs text-indigo-700 dark:text-indigo-300 font-medium">
                    🎌 Inspire Japan Academy provides 320+ hours of accredited JFT-Basic & JLPT N4 training with native Japanese instructors.
                  </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ComparisonSection({ lang }: { lang: Lang }) {
  return (
    <section className="py-20 px-4 bg-seigaiha relative">
      <div className="absolute inset-0 bg-white/70 dark:bg-slate-900/80 backdrop-blur-sm" />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <SectionBadge text={t.comparison.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.comparison.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.comparison.subtitle[lang]}</p>
        </div>
        
        <div className="overflow-x-auto rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <th className="py-5 px-6 font-bold text-slate-900 dark:text-white" style={s(lang)}>{t.comparison.col1[lang]}</th>
                <th className="py-5 px-6 font-bold text-slate-900 dark:text-white w-48 text-center" style={s(lang)}>{t.comparison.col2[lang]}</th>
              </tr>
            </thead>
            <tbody>
              {t.comparisonRows.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-6 text-slate-700 dark:text-slate-300" style={s(lang)}>{row.situation[lang]}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider ${
                      row.recommendation.includes('TITP') 
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' 
                        : row.recommendation.includes('SSW (Type 2)')
                        ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                        : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400'
                    }`}>
                      {row.recommendation}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function SupportSection({ lang }: { lang: Lang }) {
  const svcIcons = ['📋', '🛂', '🏠'];
  return (
    <section id="support" className="py-20 px-4 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.support.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.support.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.support.subtitle[lang]}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {t.supportCards.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 dark:border-slate-700/60 dark:bg-slate-800">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-red-500/5 to-transparent rounded-bl-full" />
              <span className="text-4xl mb-6 block">{svcIcons[i]}</span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3" style={s(lang)}>{svc.title[lang]}</h3>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed" style={s(lang)}>{svc.desc[lang]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection({ lang }: { lang: Lang }) {
  return (
    <section id="process" className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-20">
          <SectionBadge text={t.process.badge} lang={lang} />
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6" style={s(lang)}>
            {lang === 'en' ? <>Process to <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">Japan</span></> : <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">{t.process.titleHighlight.ja}</span>}
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400" style={s(lang)}>{t.process.subtitle[lang]}</p>
        </div>
        <div className="relative">
          <motion.div initial={{ height: 0 }} whileInView={{ height: '100%' }} viewport={{ once: true }} transition={{ duration: 2 }} className="absolute left-6 md:left-8 top-0 w-1 rounded-full bg-gradient-to-b from-red-500 via-rose-500 to-indigo-600" style={{ originY: 0 }} />
          <div className="space-y-8">
            {t.processSteps.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }} className="relative pl-20 md:pl-24 group">
                <div className="absolute left-0 top-4 flex h-14 w-14 md:h-16 md:w-16 items-center justify-center">
                  <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 group-hover:shadow-2xl group-hover:scale-110 group-hover:border-red-200 dark:group-hover:border-red-500/30 transition-all duration-300">
                    <ToriiGate className="w-7 h-7 md:w-8 md:h-8 opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-xs font-bold text-white shadow-lg">{i + 1}</div>
                </div>
                <div className="relative p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-800/80 shadow-lg hover:shadow-2xl border border-slate-100 dark:border-slate-700/50 transition-all cursor-pointer overflow-hidden">
                  <span className="absolute top-4 right-4 text-6xl font-black text-slate-100 dark:text-slate-800/30 select-none">{String(i + 1).padStart(2, '0')}</span>
                  <div className="relative z-10">
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-red-500 transition-colors" style={s(lang)}>{step.title[lang]}</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed" style={s(lang)}>{step.desc[lang]}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1 }} className="mt-16 flex justify-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-slate-50 to-red-50/50 shadow-lg border border-slate-200/60 dark:from-slate-900 dark:to-red-900/20 dark:border-slate-700/60">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 shadow-md">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400" style={s(lang)}>{t.process.timeline[lang]}</div>
              <div className="text-base font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">{t.process.timelineValue[lang]}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function PartnershipSection({ lang }: { lang: Lang }) {
  const photos = [
    { src: '/images/japan/IMG-20260131-WA0020.jpg', alt: 'Team with Japanese delegation', span: 'md:col-span-2 md:row-span-2' },
    { src: '/images/japan/IMG-20260131-WA0001.jpg', alt: 'Airport welcome' },
    { src: '/images/japan/IMG-20260131-WA0019.jpg', alt: 'Partnership meeting' },
    { src: '/images/japan/IMG-20260131-WA0023.jpg', alt: 'Business discussion' },
    { src: '/images/japan/IMG-20260131-WA0030.jpg', alt: 'Cultural exchange' },
    { src: '/images/japan/IMG-20260131-WA0017.jpg', alt: 'Office visit', span: 'md:col-span-2' },
    { src: '/images/japan/IMG-20260131-WA0036.jpg', alt: 'Welcome ceremony' },
    { src: '/images/japan/IMG-20260131-WA0000.jpg', alt: 'Discussion' },
  ];
  return (
    <section className="py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.partnership.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.partnership.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.partnership.subtitle[lang]}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`group relative overflow-hidden rounded-2xl ${photo.span || ''}`}>
              <div className={`relative ${photo.span?.includes('row-span-2') ? 'h-80 md:h-full min-h-[320px]' : 'h-48 md:h-56'} w-full`}>
                <Image src={photo.src} alt={photo.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width:768px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm font-medium">{photo.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {t.stats.map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/60 dark:border-slate-700/60">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">{stat.value}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-1" style={s(lang)}>{stat.label[lang]}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function SalarySection({ lang }: { lang: Lang }) {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.salary.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.salary.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.salary.subtitle[lang]}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.salaryItems.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-6 dark:border-slate-700/60 dark:bg-slate-900/60 hover:shadow-lg transition-all group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-bl-full group-hover:from-amber-500/20 transition-colors" />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2" style={s(lang)}>{item.label[lang]}</p>
              <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-600 mb-1">{item.value}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400" style={s(lang)}>{item.sub[lang]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection({ lang }: { lang: Lang }) {
  return (
    <section className="py-20 px-4 bg-seigaiha">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <SectionBadge text={t.faq.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white" style={s(lang)}>{t.faq.title[lang]}</h2>
        </div>
        <div className="space-y-2 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 dark:border-slate-700/60">
          {t.faqs.map((faq, i) => (
            <AccordionItem key={i} question={faq.q} answer={faq.a} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection({ lang }: { lang: Lang }) {
  return (
    <section id="contact" className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 sm:p-12 text-center shadow-2xl">
          <ToriiGate className="absolute top-4 left-4 w-16 h-16 opacity-10" />
          <ToriiGate className="absolute bottom-4 right-4 w-12 h-12 opacity-10 rotate-12" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4" style={s(lang)}>{t.cta.title[lang]}</h2>
            <p className="text-slate-300 text-lg mb-4 max-w-2xl mx-auto" style={s(lang)}>{t.cta.subtitle[lang]}</p>
            <div className="inline-block bg-red-600/20 border border-red-500/30 text-red-200 px-4 py-2 rounded-full font-bold text-sm tracking-widest uppercase mb-8" style={s(lang)}>
              {t.cta.license[lang]}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.cta.contacts.map((contact, i) => (
                <div key={i} className="border border-white/10 bg-white/5 rounded-2xl p-4 text-left backdrop-blur-sm">
                  <strong className="block text-blue-200 text-xs uppercase tracking-wider mb-1" style={s(lang)}>{contact.label[lang]}</strong>
                  <span className="text-white text-sm font-medium">{contact.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 rounded-full bg-red-500/15 blur-3xl" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 rounded-full bg-rose-500/15 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

/* === Restored BREXA Sections === */

export function ServicesSection({ lang }: { lang: Lang }) {
  const svcIcons = ['🌐', '📋', '🗾', '👥', '🔤', '🏠'];
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.services.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.services.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.services.subtitle[lang]}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.serviceCards.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 dark:border-slate-700/60 dark:bg-slate-900/60">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-red-500/5 to-transparent rounded-bl-full" />
              <span className="text-3xl mb-4 block">{svcIcons[i]}</span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2" style={s(lang)}>{svc.title[lang]}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed" style={s(lang)}>{svc.desc[lang]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VisaSection({ lang }: { lang: Lang }) {
  const colors = ['from-blue-500 to-indigo-600', 'from-amber-500 to-orange-600', 'from-red-500 to-rose-600'];
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.visa.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white" style={s(lang)}>{t.visa.title[lang]}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {t.visaTypes.map((visa, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-7 dark:border-slate-700/60 dark:bg-slate-900/60 hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colors[i]}`} />
              <div className="flex items-start justify-between mb-4">
                <ToriiGate className="w-10 h-10 opacity-60" />
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300" style={s(lang)}>{visa.duration[lang]}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2" style={s(lang)}>{visa.title[lang]}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed" style={s(lang)}>{visa.desc[lang]}</p>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-1" style={s(lang)}>{lang === 'en' ? 'Best For' : '対象分野'}</p>
                <p className="text-sm text-slate-900 dark:text-white font-medium" style={s(lang)}>{visa.sectors[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyJapanOriginalSection({ lang }: { lang: Lang }) {
  const icons = [
    <svg key="shield" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
    <svg key="bldg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>,
    <svg key="users" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>,
  ];
  const gradients = ['from-blue-400 to-cyan-500', 'from-purple-400 to-violet-500', 'from-rose-400 to-pink-500'];
  const iconColors = ['text-blue-500', 'text-purple-500', 'text-rose-500'];
  return (
    <section className="py-20 bg-white/50 dark:bg-slate-900/50 bg-seigaiha">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionBadge text={t.whyJapanOriginal.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.whyJapanOriginal.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.whyJapanOriginal.subtitle[lang]}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {t.whyJapanOriginalCards.map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="group relative">
              <div className={`absolute -inset-0.5 rounded-[32px] bg-gradient-to-br ${gradients[i]} opacity-0 blur-xl transition-all duration-500 group-hover:opacity-40`} />
              <div className="relative h-full overflow-hidden rounded-[28px] border border-slate-200/60 bg-white/60 p-8 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 transition-all hover:-translate-y-1">
                <div className={`${iconColors[i]} mb-6`}>{icons[i]}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2" style={s(lang)}>{card.title[lang]}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed" style={s(lang)}>{card.desc[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NetworkSection({ lang }: { lang: Lang }) {
  const locations = [
    { name: { en: 'Japan (Tokyo)', ja: '日本（東京）' }, role: { en: 'Primary Destination', ja: '主要送り先' } },
    { name: { en: 'Nepal (Kathmandu)', ja: 'ネパール（カトマンズ）' }, role: { en: 'Headquarters', ja: '本社' } },
    { name: { en: 'Southeast Asia', ja: '東南アジア' }, role: { en: 'Partner Network', ja: 'パートナーネットワーク' } },
  ];
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.network.badge} lang={lang} />
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.network.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.network.subtitle[lang]}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {locations.map((loc, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-8 text-center dark:border-slate-700/60 dark:bg-slate-900/60 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 mb-6">
                <svg className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2" style={s(lang)}>{loc.name[lang]}</h3>
              <p className="text-slate-600 dark:text-slate-400" style={s(lang)}>{loc.role[lang]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TargetIndustriesSection({ lang }: { lang: Lang }) {
  const sectors = [
    { icon: '🏨', gradient: 'from-rose-500 to-pink-600', glow: 'rgba(244,63,94,0.15)', accent: '#f43f5e' },
    { icon: '🏗️', gradient: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.15)', accent: '#f59e0b' },
    { icon: '🧑‍⚕️', gradient: 'from-emerald-500 to-teal-600', glow: 'rgba(16,185,129,0.15)', accent: '#10b981' },
    { icon: '🌾', gradient: 'from-lime-500 to-green-600', glow: 'rgba(132,204,22,0.15)', accent: '#84cc16' },
    { icon: '🏭', gradient: 'from-blue-500 to-indigo-600', glow: 'rgba(59,130,246,0.15)', accent: '#3b82f6' },
    { icon: '🚛', gradient: 'from-violet-500 to-purple-600', glow: 'rgba(139,92,246,0.15)', accent: '#8b5cf6' },
  ];
  return (
    <section className="py-20 md:py-28 px-4 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)' }}>
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16 md:mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-50 ring-1 ring-red-200/60 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600" style={s(lang)}>{t.industries.badge[lang]}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 sm:mb-5 tracking-tight" style={s(lang)}>{t.industries.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-500 leading-relaxed" style={s(lang)}>{t.industries.subtitle[lang]}</p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {t.industryCards.map((ind, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 100 }}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${sectors[i].gradient} opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />
              
              <div className="relative h-full overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:border-transparent">
                {/* Top accent line */}
                <div className={`h-1 w-full bg-gradient-to-r ${sectors[i].gradient}`} />
                
                <div className="p-5 sm:p-7 md:p-8">
                  {/* Icon container */}
                  <div 
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg"
                    style={{ background: sectors[i].glow, boxShadow: `0 0 0 1px ${sectors[i].accent}15` }}
                  >
                    <span className="text-3xl">{sectors[i].icon}</span>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 mb-2 sm:mb-3 group-hover:text-slate-800 transition-colors" style={s(lang)}>
                    {ind.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed" style={s(lang)}>
                    {ind.desc[lang]}
                  </p>
                  
                  {/* Bottom arrow indicator */}
                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300" style={{ color: sectors[i].accent }}>
                    <span style={s(lang)}>{lang === 'en' ? 'Learn more' : '詳細を見る'}</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
                
                {/* Hover shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-tr from-transparent via-white/20 to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUsSection({ lang }: { lang: Lang }) {
  const icons = [
    <svg key="1" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" /></svg>,
    <svg key="2" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
    <svg key="3" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" /></svg>,
    <svg key="4" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  ];
  return (
    <section className="py-16 sm:py-20 px-4 bg-seigaiha">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionBadge text={t.whyChooseUs.badge} lang={lang} />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4" style={s(lang)}>{t.whyChooseUs.title[lang]}</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={s(lang)}>{t.whyChooseUs.subtitle[lang]}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {t.whyChooseCards.map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-md rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg text-center group hover:bg-red-500 hover:border-red-500 transition-colors duration-300">
              <div className="mx-auto w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-red-500 transition-colors duration-300">
                {icons[i]}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-white transition-colors" style={s(lang)}>{card.title[lang]}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-red-50 transition-colors" style={s(lang)}>{card.desc[lang]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { t, Lang } from './translations';
import { LangToggle } from './components';

const s = (lang: Lang) => (lang === 'ja' ? { fontFamily: "'Noto Sans JP', sans-serif" } : {});

/* ─── HERO: Mobile stacked + Desktop BREXA diagonal ─── */
export function BrexaHero({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <>
      {/* ===== MOBILE HERO (below md) ===== */}
      <section className="md:hidden relative w-full overflow-hidden bg-[#da251d]">
        <div className="relative z-10 px-6 pt-24 pb-8">
          <div className="absolute top-20 right-4 z-20">
            <LangToggle lang={lang} setLang={setLang} />
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[2rem] sm:text-4xl font-extrabold text-white leading-[1.1] mb-4"
            style={s(lang)}
          >
            Expanding<br />possibilities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm sm:text-base text-white/90 font-medium leading-relaxed max-w-md"
            style={s(lang)}
          >
            {t.purpose.title[lang]}
          </motion.p>
        </div>
        <div className="relative w-full h-[260px] sm:h-[320px]">
          <Image
            src="/images/japan/photos/FIRST.png"
            alt="Inspire Japan Team"
            fill
            className="object-cover object-[center_30%]"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      </section>

      {/* ===== DESKTOP HERO (md and above) ===== */}
      <section className="hidden md:block relative w-full h-[700px] lg:h-[800px] overflow-hidden bg-[#e8ecef]">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'url("/images/premium-map-bg.png")', backgroundSize: 'cover', backgroundPosition: 'center left' }} />
        <div className="absolute top-0 right-0 h-full w-[90%] lg:w-[85%] z-[1]" style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 5% 100%)' }}>
          <Image src="/images/japan/photos/FIRST.png" alt="Inspire Japan Team" fill className="object-cover object-[center_30%]" priority sizes="85vw" />
          <div className="absolute inset-0 bg-black/10" />
        </div>
        <div className="absolute top-[45%] -translate-y-1/2 left-[-5%] lg:left-0 z-[3] w-[70%] lg:w-[55%] max-w-[800px]">
          <div className="absolute -top-4 left-[8%] w-32 h-12 bg-white" style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)' }} />
          <div className="bg-[#da251d] pt-20 pb-24 pl-[10%] pr-10 lg:pr-16 lg:px-20" style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)' }}>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-5xl lg:text-[4.5rem] font-extrabold text-white leading-[1.1] mb-8" style={s(lang)}>
              Expanding<br />possibilities
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-xl lg:text-2xl text-white font-medium max-w-xl leading-relaxed" style={s(lang)}>
              {t.purpose.title[lang]}
            </motion.p>
          </div>
        </div>
        <div className="absolute top-28 right-8 z-[10]">
          <LangToggle lang={lang} setLang={setLang} />
        </div>
        <div className="absolute bottom-0 right-[5%] z-[4] bg-white/95 px-6 py-4 flex items-center gap-3 shadow-lg" style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }}>
          <span className="text-[#da251d] text-sm animate-bounce">↓</span>
          <span className="text-slate-900 text-xs tracking-[0.2em] font-bold uppercase">SCROLL DOWN</span>
        </div>
      </section>
    </>
  );
}

/* ─── SERVICES INTRO: Description text + infinite looping photo carousel ─── */
export function BrexaServicesIntro({ lang }: { lang: Lang }) {
  const [isPaused, setIsPaused] = useState(false);
  const servicePhotos = [
    { img: '/images/japan/photos/FIRST.png', label: t.serviceCards[0].title },
    { img: '/images/japan/photos/Post Entry class.png', label: t.serviceCards[2].title },
    { img: '/images/japan/photos/Pre Entry Skill Training (1).png', label: t.serviceCards[3].title },
    { img: '/images/japan/photos/Arrival.png', label: t.serviceCards[5].title },
    { img: '/images/japan/photos/Pre Entry class (1).png', label: { en: 'Post-Entry Training', ja: '入国後研修' } },
    { img: '/images/japan/photos/Interview from compnay (1).png', label: { en: 'Process Selection', ja: '選考プロセス' } },
  ];

  // Duplicate items for seamless infinite loop
  const duplicatedPhotos = [...servicePhotos, ...servicePhotos];

  return (
    <section className="py-16 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-12 md:mb-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-lg md:text-2xl lg:text-[1.65rem] text-slate-700 leading-relaxed max-w-4xl font-light"
          style={s(lang)}
        >
          {t.services.subtitle[lang]}
        </motion.p>
      </div>

      {/* Infinite Marquee Carousel */}
      <div
        className="overflow-hidden relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes marquee-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            display: flex;
            animation: marquee-scroll 35s linear infinite;
            width: fit-content;
          }
          .marquee-track.paused {
            animation-play-state: paused;
          }
        ` }} />

        <div className={`marquee-track ${isPaused ? 'paused' : ''}`}>
          {duplicatedPhotos.map((svc, i) => (
            <div
              key={i}
              className="relative w-[260px] md:w-[320px] h-[200px] md:h-[240px] group cursor-pointer flex-shrink-0 overflow-hidden"
            >
              <Image
                src={svc.img}
                alt={svc.label[lang]}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="320px"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/15 transition-all duration-500" />
              {/* Animated bottom label with slide-up effect */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
                <p
                  className="text-white text-sm md:text-base font-semibold tracking-wide group-hover:translate-y-0 transition-transform duration-300"
                  style={s(lang)}
                >
                  {svc.label[lang]}
                </p>
              </div>
              {/* Hover shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SERVICES GRID: Red background with photo cards ─── */
export function BrexaServicesGrid({ lang }: { lang: Lang }) {
  const cards = [
    { img: '/images/japan/photos/FIRST.png', ...t.serviceCards[0] },
    { img: '/images/japan/photos/visa.png', ...t.serviceCards[1] },
    { img: '/images/japan/photos/Post Entry class.png', ...t.serviceCards[2] },
    { img: '/images/japan/photos/Interview from compnay (3).png', ...t.serviceCards[3] },
    { img: '/images/japan/photos/Pre Entry class (3).png', ...t.serviceCards[4] },
    { img: '/images/japan/photos/Arrival.png', ...t.serviceCards[5] },
  ];

  return (
    <section className="relative py-16 md:py-24" style={{ background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)' }}>
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <h2 className="text-sm tracking-[0.2em] uppercase text-white/70 mb-3" style={s(lang)}>
            {t.services.badge[lang]}
          </h2>
          <h3 className="text-2xl md:text-4xl font-bold text-white" style={s(lang)}>
            {t.services.title[lang]}
          </h3>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-48 md:h-56 overflow-hidden">
                <Image src={card.img} alt={card.title[lang]} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width:768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
              </div>
              <div className="bg-white p-5 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-bold text-slate-900 mb-1" style={s(lang)}>{card.title[lang]}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2" style={s(lang)}>{card.desc[lang]}</p>
                </div>
                <div className="flex-shrink-0 ml-4 w-10 h-10 rounded-full border-2 border-red-600 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── COMPANY PROFILE: 50/50 split layout ─── */
export function BrexaCompanyProfile({ lang }: { lang: Lang }) {
  return (
    <section className="bg-white">
      <div className="grid md:grid-cols-2 min-h-[500px]">
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-sm tracking-[0.2em] uppercase text-red-600 mb-4 font-bold">
              {lang === 'en' ? 'ABOUT US' : '会社概要'}
            </h2>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 leading-tight" style={s(lang)}>
              {t.services.title[lang]}
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6 text-[15px]" style={s(lang)}>
              {t.purpose.body[lang]}
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-3 text-sm font-bold text-red-600 tracking-[0.1em] uppercase hover:gap-5 transition-all"
            >
              VIEW MORE
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </Link>
          </motion.div>
        </div>
        <div className="relative min-h-[250px] sm:min-h-[350px] md:min-h-full">
          <Image
            src="/images/japan/japan.png"
            alt="Inspire team with Japanese partners"
            fill
            className="object-cover"
            sizes="50vw"
          />
        </div>
      </div>
    </section>
  );
}

/* ─── PROGRAMS: TITP + SSW cards on alternating layout ─── */
export function BrexaPrograms({ lang }: { lang: Lang }) {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-sm tracking-[0.2em] uppercase text-red-600 mb-3 font-bold" style={s(lang)}>{t.whyJapan.badge[lang]}</h2>
          <h3 className="text-2xl md:text-4xl font-bold text-slate-900" style={s(lang)}>{t.whyJapan.title[lang]}</h3>
        </motion.div>

        {/* TITP */}
        <div className="grid md:grid-cols-2 gap-0 mb-8 rounded-2xl overflow-hidden shadow-xl">
          <div className="relative h-64 md:h-auto md:min-h-[400px]">
            <Image src="/images/japan/photos/Pre Entry Skill Training (4).png" alt="TITP Training" fill className="object-cover" sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          <div className="bg-white p-8 md:p-12 flex flex-col justify-center">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-red-600 mb-3">{t.titp.badge[lang]}</span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4" style={s(lang)}>{t.titp.title[lang]}</h4>
            <p className="text-slate-600 leading-relaxed mb-6 text-[15px]" style={s(lang)}>{t.titp.overview[lang]}</p>
            <div className="space-y-2">
              {t.titp.eligibility.slice(0, 3).map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row gap-1 sm:gap-3 text-sm">
                  <span className="font-bold text-slate-400 uppercase sm:w-20 flex-shrink-0 text-xs sm:text-sm" style={s(lang)}>{item.label[lang]}</span>
                  <span className="text-slate-700" style={s(lang)}>{item.value[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SSW */}
        <div className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-xl">
          <div className="bg-white p-8 md:p-12 flex flex-col justify-center md:order-1 order-2">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-indigo-600 mb-3">{t.ssw.badge[lang]}</span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4" style={s(lang)}>{t.ssw.title[lang]}</h4>
            <p className="text-slate-600 leading-relaxed mb-6 text-[15px]" style={s(lang)}>{t.ssw.overview[lang]}</p>
            <div className="space-y-2">
              {t.ssw.eligibility.slice(0, 3).map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row gap-1 sm:gap-3 text-sm">
                  <span className="font-bold text-slate-400 uppercase sm:w-20 flex-shrink-0 text-xs sm:text-sm" style={s(lang)}>{item.label[lang]}</span>
                  <span className="text-slate-700" style={s(lang)}>{item.value[lang]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-64 md:h-auto md:min-h-[400px] md:order-2 order-1">
            <Image src="/images/japan/ssw.png" alt="SSW Skilled Workers in Factory" fill className="object-cover" sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── TRAINING & CLASSES: Brochure-style photo showcase ─── */
export function BrexaTraining({ lang }: { lang: Lang }) {
  const categories = t.trainingCategories;
  const tagColors = [
    { bg: 'bg-red-600', text: 'text-white' },
    { bg: 'bg-amber-500', text: 'text-white' },
    { bg: 'bg-indigo-600', text: 'text-white' },
  ];
  return (
    <section id="training" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-sm tracking-[0.2em] uppercase text-red-600 mb-3 font-bold" style={s(lang)}>
            {t.training.badge[lang]}
          </h2>
          <h3 className="text-2xl md:text-4xl font-bold text-slate-900 mb-4" style={s(lang)}>
            {t.training.title[lang]}
          </h3>
          <p className="text-slate-500 max-w-3xl text-lg" style={s(lang)}>
            {t.training.subtitle[lang]}
          </p>
        </motion.div>

        {/* Training Categories */}
        <div className="space-y-16">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
              className={`grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-xl ${catIdx % 2 === 1 ? 'md:direction-rtl' : ''}`}
            >
              {/* Photo Grid Side */}
              <div className={`grid grid-cols-2 gap-1 ${catIdx % 2 === 1 ? 'md:order-2' : 'md:order-1'} order-1`}>
                {cat.photos.map((photo, i) => (
                  <div key={i} className="relative h-32 sm:h-36 md:h-48 overflow-hidden group">
                    <Image
                      src={photo}
                      alt={`${cat.title[lang]} ${i + 1}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width:768px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                  </div>
                ))}
              </div>

              {/* Content Side */}
              <div className={`bg-slate-50 p-6 sm:p-8 md:p-12 flex flex-col justify-center ${catIdx % 2 === 1 ? 'md:order-1' : 'md:order-2'} order-2`}>
                <div className={`inline-flex items-center px-3 py-1 rounded-full ${tagColors[catIdx].bg} ${tagColors[catIdx].text} text-xs font-bold tracking-[0.15em] uppercase mb-4 w-fit`}>
                  {cat.tag[lang]}
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4" style={s(lang)}>
                  {cat.title[lang]}
                </h4>
                <p className="text-slate-600 leading-relaxed text-[15px]" style={s(lang)}>
                  {cat.desc[lang]}
                </p>
                {/* Training highlights */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {catIdx === 0 && (
                    <>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600">JLPT N5/N4</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600">JFT-Basic</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600" style={s(lang)}>{lang === 'en' ? 'Native Teachers' : 'ネイティブ講師'}</span>
                    </>
                  )}
                  {catIdx === 1 && (
                    <>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600" style={s(lang)}>{lang === 'en' ? 'Welding' : '溶接'}</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600" style={s(lang)}>{lang === 'en' ? 'Construction' : '建設'}</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600" style={s(lang)}>{lang === 'en' ? 'Physical Fitness' : '体力'}</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600" style={s(lang)}>{lang === 'en' ? 'Safety' : '安全'}</span>
                    </>
                  )}
                  {catIdx === 2 && (
                    <>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600" style={s(lang)}>{lang === 'en' ? 'Workplace Japanese' : '職場日本語'}</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600" style={s(lang)}>{lang === 'en' ? 'Cultural Adaptation' : '文化適応'}</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600" style={s(lang)}>{lang === 'en' ? 'Life Skills' : '生活スキル'}</span>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── RECRUITMENT PROCESS: Step-by-step timeline ─── */
export function BrexaRecruitmentProcess({ lang }: { lang: Lang }) {
  const stepColors = [
    { bg: 'from-red-500 to-rose-600', light: 'bg-red-50', text: 'text-red-600' },
    { bg: 'from-blue-500 to-indigo-600', light: 'bg-blue-50', text: 'text-blue-600' },
    { bg: 'from-amber-500 to-orange-600', light: 'bg-amber-50', text: 'text-amber-600' },
    { bg: 'from-emerald-500 to-teal-600', light: 'bg-emerald-50', text: 'text-emerald-600' },
    { bg: 'from-violet-500 to-purple-600', light: 'bg-violet-50', text: 'text-violet-600' },
    { bg: 'from-cyan-500 to-blue-600', light: 'bg-cyan-50', text: 'text-cyan-600' },
    { bg: 'from-pink-500 to-rose-600', light: 'bg-pink-50', text: 'text-pink-600' },
    { bg: 'from-indigo-500 to-blue-700', light: 'bg-indigo-50', text: 'text-indigo-600' },
  ];

  return (
    <section id="recruitment-process" className="relative py-14 sm:py-20 md:py-32 overflow-hidden">
      {/* Multi-layered background */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 25%, #7f1d1d 60%, #991b1b 85%, #b91c1c 100%)' }} />
      
      {/* Animated mesh gradient overlay */}
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(at 20% 30%, rgba(99,102,241,0.4) 0, transparent 50%), radial-gradient(at 80% 70%, rgba(239,68,68,0.4) 0, transparent 50%), radial-gradient(at 50% 50%, rgba(168,85,247,0.2) 0, transparent 60%)' }} />
      
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-white/[0.02] blur-2xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-red-500/[0.05] blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-16 md:mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm ring-1 ring-white/20 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/90" style={s(lang)}>{t.recruitment.badge[lang]}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white mb-4 sm:mb-5 tracking-tight" style={s(lang)}>
            {t.recruitment.title[lang]}
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed" style={s(lang)}>
            {t.recruitment.subtitle[lang]}
          </p>
        </motion.div>

        {/* Desktop: Connected timeline layout */}
        <div className="hidden md:block relative">
          {/* Central vertical timeline line */}
          <motion.div 
            initial={{ height: 0 }} 
            whileInView={{ height: '100%' }} 
            viewport={{ once: true }} 
            transition={{ duration: 2.5, ease: 'easeInOut' }}
            className="absolute left-1/2 top-0 w-px bg-gradient-to-b from-white/40 via-white/20 to-white/40"
            style={{ originY: 0 }}
          />
          
          <div className="space-y-6">
            {t.recruitmentSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring', stiffness: 80 }}
                className={`relative flex items-center ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                {/* Card */}
                <div className={`w-[44%] group ${i % 2 === 0 ? 'pr-4' : 'pl-4'}`}>
                  <div className="relative bg-white/[0.07] backdrop-blur-xl border border-white/[0.12] rounded-2xl p-6 hover:bg-white/[0.12] hover:border-white/25 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20 transition-all duration-500">
                    {/* Card inner glow on hover */}
                    <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${stepColors[i].bg}`} style={{ opacity: 0 }} />
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500" style={{ background: `linear-gradient(135deg, rgba(255,255,255,0.1), transparent)` }} />
                    
                    <div className="relative z-10">
                      <div className="flex items-start gap-4">
                        <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${stepColors[i].bg} flex items-center justify-center text-xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                          {step.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-base font-bold text-white mb-1.5 group-hover:text-white transition-colors" style={s(lang)}>
                            {step.title[lang]}
                          </h4>
                          <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors" style={s(lang)}>
                            {step.desc[lang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center node */}
                <div className="absolute left-1/2 -translate-x-1/2 z-20">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${stepColors[i].bg} flex items-center justify-center shadow-xl ring-4 ring-white/10 group-hover:ring-white/30 group-hover:scale-110 transition-all duration-300`}>
                    <span className="text-sm font-extrabold text-white">{step.num}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical timeline */}
        <div className="md:hidden relative">
          {/* Left timeline line */}
          <motion.div 
            initial={{ height: 0 }} 
            whileInView={{ height: '100%' }} 
            viewport={{ once: true }} 
            transition={{ duration: 2 }}
            className="absolute left-[22px] top-0 w-px bg-gradient-to-b from-white/40 via-white/20 to-white/40"
            style={{ originY: 0 }}
          />
          
          <div className="space-y-4">
            {t.recruitmentSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative pl-14 group"
              >
                {/* Node */}
                <div className="absolute left-0 top-3">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${stepColors[i].bg} flex items-center justify-center shadow-xl ring-2 ring-white/10`}>
                    <span className="text-[10px] font-extrabold text-white">{step.num}</span>
                  </div>
                </div>

                {/* Card */}
                <div className="bg-white/[0.07] backdrop-blur-xl border border-white/[0.12] rounded-2xl p-4 sm:p-5 hover:bg-white/[0.12] transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br ${stepColors[i].bg} flex items-center justify-center text-base sm:text-lg shadow-lg`}>
                      {step.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1" style={s(lang)}>
                        {step.title[lang]}
                      </h4>
                      <p className="text-xs text-white/50 leading-relaxed" style={s(lang)}>
                        {step.desc[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom timeline badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-16 md:mt-20 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 sm:gap-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-5 py-3 sm:px-8 sm:py-4 shadow-2xl shadow-black/10 hover:bg-white/15 hover:border-white/30 transition-all duration-300 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-white/90 to-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="text-xs font-medium text-white/50 uppercase tracking-[0.15em]" style={s(lang)}>
                {lang === 'en' ? 'Typical Timeline' : '一般的な所要期間'}
              </div>
              <div className="text-lg sm:text-xl font-extrabold text-white tracking-wide">
                {lang === 'en' ? '3 – 6 Months' : '3〜6ヶ月'}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── GALLERY: Photo grid ─── */
export function BrexaGallery({ lang }: { lang: Lang }) {
  const photos = [
    { src: '/images/japan/japan relation 1.jpg', alt: 'Inspire team with Japanese delegation', span: 'md:col-span-2' },
    { src: '/images/japan/Japan Relation 6.png', alt: 'Partnership meeting at Inspire office', span: 'col-span-1' },
    { src: '/images/japan/japanrelation 2.jpg', alt: 'Japanese partners visit to Nepal office', span: 'col-span-1' },
    { src: '/images/japan/tokyo relation 4a.jpg', alt: 'Business visit to Tokyo Skytree', span: 'col-span-1' },
    { src: '/images/japan/Japan relation 7.jpg', alt: 'Welcoming Japanese delegation at airport', span: 'col-span-1' },
    { src: '/images/japan/photos/Interview from compnay (4).png', alt: 'Company Interview', span: 'col-span-1' },
    { src: '/images/japan/photos/Pre Entry class (4).png', alt: 'Language Training Class', span: 'col-span-1' },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <h2 className="text-sm tracking-[0.2em] uppercase text-red-600 mb-3 font-bold" style={s(lang)}>{t.partnership.badge[lang]}</h2>
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900" style={s(lang)}>{t.partnership.title[lang]}</h3>
          <p className="text-slate-500 mt-3 max-w-2xl" style={s(lang)}>{t.partnership.subtitle[lang]}</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`relative h-44 sm:h-48 md:h-56 overflow-hidden group ${p.span}`}
            >
              <Image src={p.src} alt={p.alt} fill className="object-cover group-hover:scale-110 transition-transform duration-700" sizes="25vw" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {t.stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-red-600">{stat.value}</div>
              <div className="text-sm text-slate-500 mt-1" style={s(lang)}>{stat.label[lang]}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── LIVING SUPPORT & DORMITORY STANDARDS ─── */
export function BrexaLivingSupport({ lang }: { lang: Lang }) {
  const supportPillars = [
    {
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: { en: 'Furnished Dormitory Standards', ja: '家具付き宿舎の基準' },
      desc: {
        en: 'Pre-inspected private or semi-private accommodations equipped with appliances, heating/cooling, and high-speed Wi-Fi within 30 minutes of worksites.',
        ja: '家電製品、冷暖房、高速Wi-Fiを完備し、勤務地から30分圏内にある事前点検済みの個室または準個室をご案内します。',
      },
    },
    {
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: { en: 'Municipal & Bank Onboarding', ja: '市役所手続きおよび銀行口座開設' },
      desc: {
        en: 'Bilingual coordinators accompany candidates on day one to complete Resident Registration (住民票), National Health Insurance, and Japan Post Bank account opening.',
        ja: 'バイリンガルスタッフが入国初日に同行し、住民票登録、国民健康保険、ゆうちょ銀行口座開設を完全にサポートします。',
      },
    },
    {
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: { en: '24/7 Bilingual Emergency Care', ja: '24時間バイリンガル緊急サポート' },
      desc: {
        en: 'Dedicated Nepali and Japanese-speaking counselors provide round-the-clock telephone and emergency hospital liaison for peace of mind.',
        ja: 'ネパール語と日本語の専任カウンセラーが常駐し、急病時の病院案内や緊急トラブルに24時間体制で迅速に対応します。',
      },
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider mb-3">
            {lang === 'en' ? 'Candidate Welfare & Life Care' : '生活支援と福利厚生'}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight" style={s(lang)}>
            {lang === 'en' ? 'Holistic Post-Arrival Care in Japan' : '日本入国後の手厚い生活定着支援'}
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed" style={s(lang)}>
            {lang === 'en'
              ? 'Inspire guarantees safe housing, administrative handholding, and continuous pastoral care under Japan’s Registered Support Organization framework.'
              : 'インスパイアは、登録支援機関の基準に基づき、安心の住環境、各種行政手続き、そして継続的なメンタルケアを提供します。'}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {supportPillars.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 hover:shadow-md hover:border-red-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2.5" style={s(lang)}>
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed" style={s(lang)}>
                  {item.desc[lang]}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-red-600">
                <span>✓ {lang === 'en' ? 'Verified Standard' : '基準適合確認済'}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── RECRUIT CTA: Dark background ─── */
export function BrexaRecruit({ lang }: { lang: Lang }) {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/japan/photos/ChatGPT Image Apr 26, 2026, 01_39_42 PM.png" alt="Team" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-slate-900/80" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-sm tracking-[0.2em] uppercase text-red-400 mb-4 font-bold">
            {lang === 'en' ? 'RECRUITMENT INFORMATION' : '採用情報'}
          </h2>
          <h3 className="text-2xl md:text-4xl font-bold text-white mb-6 leading-tight" style={s(lang)}>
            {lang === 'en'
              ? 'Your challenge will bring smiles to people\'s faces around the world.'
              : 'あなたの挑戦が、世界中の人々に笑顔をもたらします。'}
          </h3>
          <p className="text-white/70 mb-10 text-lg" style={s(lang)}>
            {lang === 'en' ? 'We are looking for people to work with us.' : '私たちと一緒に働く仲間を募集しています。'}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-red-600 text-white font-bold tracking-wider uppercase text-sm hover:bg-red-700 transition-colors"
            style={s(lang)}
          >
            {t.cta.btn1[lang]}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── CONTACT BARS: Two side-by-side CTA blocks (BREXA signature) ─── */
export function BrexaContactBars({ lang }: { lang: Lang }) {
  return (
    <section className="grid md:grid-cols-2">
      <Link href="/contact" className="group flex items-center justify-between px-6 sm:px-8 md:px-16 py-6 sm:py-8 bg-white hover:bg-slate-50 transition-colors border-t border-slate-200">
        <span className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900" style={s(lang)}>
          {lang === 'en' ? 'Contact Us' : 'お問い合わせ'}
        </span>
        <div className="w-12 h-12 rounded-full border-2 border-red-600 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
        </div>
      </Link>
      <Link href="/services" className="group flex items-center justify-between px-6 sm:px-8 md:px-16 py-6 sm:py-8 bg-red-600 hover:bg-red-700 transition-colors">
        <span className="text-lg sm:text-xl md:text-2xl font-bold text-white" style={s(lang)}>
          {lang === 'en' ? 'For Job Seeker' : '求職者の方へ'}
        </span>
        <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white group-hover:bg-white group-hover:text-red-600 transition-all">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
        </div>
      </Link>
    </section>
  );
}

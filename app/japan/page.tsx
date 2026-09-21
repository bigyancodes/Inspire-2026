'use client';
import { useState } from 'react';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';
import { Lang } from './translations';
import {
  BrexaHero,
  BrexaServicesIntro,
  BrexaServicesGrid,
  BrexaCompanyProfile,
  BrexaPrograms,
  BrexaTraining,
  BrexaRecruitmentProcess,
  BrexaGallery,
  BrexaLivingSupport,
  BrexaRecruit,
  BrexaContactBars,
} from './brexa-sections';
import { TargetIndustriesSection, WhyChooseUsSection } from './sections';

export default function JapanPage() {
  const [lang, setLang] = useState<Lang>('en');

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <MarketingNavbar offsetTop={false} alwaysSolid={true} />
      <BrexaHero lang={lang} setLang={setLang} />
      <BrexaServicesIntro lang={lang} />
      <BrexaServicesGrid lang={lang} />
      <WhyChooseUsSection lang={lang} />
      <BrexaCompanyProfile lang={lang} />
      <BrexaPrograms lang={lang} />
      <BrexaTraining lang={lang} />
      <TargetIndustriesSection lang={lang} />
      <BrexaRecruitmentProcess lang={lang} />
      <BrexaGallery lang={lang} />
      <BrexaLivingSupport lang={lang} />
      <BrexaRecruit lang={lang} />
      <BrexaContactBars lang={lang} />
      <MarketingFooter variant="full" />
    </div>
  );
}

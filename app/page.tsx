'use client';

import Link from 'next/link';
import { useState } from 'react';
import { UserGroupIcon, BuildingOffice2Icon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';
import ProcessFlow from '@/components/ProcessFlow';
import SectorsWeServe from '@/components/SectorsWeServe';
import GlobeVisualization from '@/components/GlobeVisualization';
import DestinationDirectory from '@/components/DestinationDirectory';
import InspireHeroArtwork from '@/components/InspireHeroArtwork';
import JobApplicationModal from '@/components/JobApplicationModal';
import { jobCategories } from '@/components/constants';
import shared from '@/components/Professional.module.css';
import styles from './Home.module.css';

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

const support = [
  {title:'For job seekers',icon:UserGroupIcon,description:'Understand the role and prepare for each stage of your application.',items:['Career and interview guidance','Documentation support','Pre-departure preparation'],href:'/jobs',link:'Explore jobs'},
  {title:'For employers',icon:BuildingOffice2Icon,description:'Build your team with a recruitment process shaped around the skills you need.',items:['Candidate screening','Interview coordination','Placement support'],href:'/partners',link:'Discuss recruitment'},
  {title:'A clear process',icon:ShieldCheckIcon,description:'Know who you are working with and what to expect before you make a decision.',items:['Clear job and contract information','Guidance on required documents','A team you can contact'],href:'#faq',link:'Read candidate FAQs'},
];
const steps = [
  {number:1,title:'Register',description:'Share your experience, skills and the kind of work you are looking for.'},
  {number:2,title:'Interview',description:'Review suitable roles and prepare for an interview with the employer.'},
  {number:3,title:'Selection',description:'Go through the role, contract terms and next steps with our team.'},
  {number:4,title:'Documentation',description:'We guide you through the documents and approvals required for your placement.'},
  {number:5,title:'Training',description:'Complete your pre-departure preparation and practical arrangements.'},
  {number:6,title:'Departure',description:'Travel to your destination with the contact details and support information you need.'},
];

export default function Home(){
  const [region,setRegion]=useState<'All'|'GCC'|'APAC'|'Europe'>('All');
  const [application,setApplication]=useState(false);
  const [openFaq,setOpenFaq]=useState<number|null>(0);
  return <div className={shared.page}>
    <MarketingNavbar offsetTop={false}/>
    <JobApplicationModal isOpen={application} onClose={()=>setApplication(false)} jobTitle="" isGeneralApplication jobCategories={jobCategories}/>
    <main>
      <section id="home" className={styles.hero}>
        <div className={`${shared.container} ${styles.heroGrid}`}>
          <div><p className={shared.eyebrow}>Inspire International Employment</p><h1>From Nepal<br/>to the world<span>.</span></h1>
            <p className={styles.heroLead}>Connecting Nepali professionals with work abroad. Find a role that suits your skills, with guidance from application to departure.</p>
            <div className={styles.actions}><button type="button" onClick={()=>setApplication(true)} className={shared.button}>Start your application</button><Link href="/jobs" className={shared.outline}>Browse jobs</Link></div>
            <p className={styles.license}>DOFE licence <Link href="/documents">1363/074/075</Link><span>Based in Kathmandu, Nepal</span></p>
          </div>
          <div className={styles.artwork}><InspireHeroArtwork/></div>
        </div>
      </section>
      <div className={styles.trust}><dl className={shared.container}><div><dt>Established</dt><dd>2017</dd></div><div><dt>Destinations</dt><dd>GCC, Asia Pacific & Europe</dd></div><div><dt>Our office</dt><dd>Kathmandu, Nepal</dd></div></dl></div>

      <section id="support" className={shared.section}><div className={shared.container}>
        <p className={shared.eyebrow}>How we can help</p><h2 className={shared.title}>Support for people.<br/>Recruitment for businesses.</h2>
        <div className={styles.support}>{support.map(item=>{const Icon=item.icon;return <article key={item.title}><Icon aria-hidden="true"/><h3>{item.title}</h3><p>{item.description}</p><ul>{item.items.map(text=><li key={text}>{text}</li>)}</ul><Link href={item.href} className={shared.textLink}>{item.link}</Link></article>;})}</div>
        <div id="process" className={styles.process}><ProcessFlow title="Your journey starts here" subtitle="Six connected stages. Guidance at every step." steps={steps}/></div>
      </div></section>

      <section id="destinations" className={`${shared.section} ${shared.soft}`}><div className={shared.container}>
        <div className={styles.destinations}><div><p className={shared.eyebrow}>Where you could work</p><h2 className={shared.title}>Nepali talent.<br/>International opportunities.</h2><p className={shared.lead}>Explore 10 destinations across the GCC, Asia Pacific and Europe. Our Kathmandu team helps you prepare for your move, with local support through our Doha office.</p><div className={styles.destinationFacts}><p><strong>10 destinations</strong><span>Different industries and career paths</span></p><p><strong>Kathmandu & Doha</strong><span>Support before departure and after arrival</span></p></div><a href="#destination-countries" className={shared.textLink}>Explore destinations</a></div><GlobeVisualization region={region}/></div>
        <DestinationDirectory region={region} onRegionChange={setRegion}/>
      </div></section>
      <section id="sectors"><SectorsWeServe/></section>

      <section id="faq" className={shared.section}><div className={`${shared.container} ${styles.faqLayout}`}>
        <header><p className={shared.eyebrow}>Candidate questions</p><h2 className={shared.title}>Before you apply</h2><p className={shared.lead}>Useful information about the recruitment process, documents and support.</p><Link href="/contact" className={shared.textLink}>Speak to our team</Link></header>
        <div className={styles.faq}>{faqItems.map((faq,index)=><article key={faq.q}><h3><button type="button" id={`faq-question-${index}`} aria-expanded={openFaq===index} aria-controls={`faq-answer-${index}`} onClick={()=>setOpenFaq(openFaq===index?null:index)}>{faq.q}<span aria-hidden="true">{openFaq===index?'−':'+'}</span></button></h3><div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} hidden={openFaq!==index} className={styles.answer}>{faq.a}</div></article>)}</div>
      </div></section>

      <section id="contact" className={`${shared.section} ${shared.soft}`}><div className={`${shared.container} ${styles.contact}`}>
        <div><p className={shared.eyebrow}>Talk to Inspire</p><h2 className={shared.title}>Let’s discuss<br/>your next step.</h2><p className={shared.lead}>Contact our team about an overseas role, your application or a recruitment requirement.</p><div className={styles.actions}><Link href="/jobs" className={shared.button}>Find a job</Link><Link href="/partners" className={shared.outline}>Hire with Inspire</Link></div><dl className={styles.contactDetails}><div><dt>Call</dt><dd><a href="tel:015919190">01-5919190</a></dd></div><div><dt>Email</dt><dd><a href="mailto:info@inspireintl.com.np">info@inspireintl.com.np</a></dd></div><div><dt>Visit</dt><dd>Battisputali, Kathmandu, Nepal</dd></div></dl></div>
        <div><div className={styles.map}><iframe title="Inspire International Employment office location" src="https://maps.google.com/maps?q=Inspire%20International%20Employment%20Pvt.%20Ltd.&t=&z=17&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div><a className={shared.textLink} href="https://maps.app.goo.gl/AP8whYUsTvCtHRg79" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></div>
      </div></section>
    </main><MarketingFooter/>
  </div>;
}

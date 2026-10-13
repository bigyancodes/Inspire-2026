import Link from 'next/link';
import BrandMark from './BrandMark';
import styles from './MarketingFooter.module.css';

const groups=[
  {title:'For job seekers',links:[['Current jobs','/jobs'],['Our process','/#process'],['Industries','/#sectors'],['Candidate FAQs','/#faq']]},
  {title:'For employers',links:[['Recruit with Inspire','/partners'],['Our services','/services'],['International destinations','/#destinations'],['Contact our team','/contact']]},
  {title:'Company',links:[['About Inspire','/about'],['Leadership','/leadership'],['Company documents','/documents'],['Legal information','/legal-documents']]},
];
export default function MarketingFooter({variant='full',className=''}:{variant?:'full'|'compact';className?:string}){
  return <footer className={`${styles.footer} ${className}`}>
    <div className={styles.container}>
      {variant==='full'&&<div className={styles.grid}>
        <div className={styles.about}><Link href="/"><BrandMark/></Link><p>Connecting Nepali professionals with overseas employers since 2017.</p><a href="mailto:info@inspireintl.com.np">info@inspireintl.com.np</a><div className={styles.social}><a href="https://www.facebook.com/inspire.employment" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.instagram.com/inspirenp_int/?hl=en" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.linkedin.com/company/inspire-international-employment" target="_blank" rel="noopener noreferrer">LinkedIn</a></div></div>
        {groups.map(group=><section key={group.title}><h2>{group.title}</h2><ul>{group.links.map(([label,href])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul></section>)}
      </div>}
      <div className={styles.bottom}><div><p>© {new Date().getFullYear()} Inspire International Employment. All rights reserved.</p><p>DOFE licence 1363/074/075 · Battisputali, Kathmandu, Nepal</p></div><Link href="/legal-documents">Privacy & legal information</Link></div>
    </div>
  </footer>;
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Bars3Icon, XMarkIcon, MoonIcon, SunIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import BrandMark from './BrandMark';
import shared from './Professional.module.css';
import styles from './MarketingNavbar.module.css';

type NavLink={label:string;href:string};
type PageLink=NavLink&{description:string};
export const MARKETING_NAV_LINKS:NavLink[]=[{label:'Home',href:'/#home'},{label:'Services',href:'/services'},{label:'Destinations',href:'/#destinations'},{label:'Japan',href:'/japan'},{label:'Jobs',href:'/jobs'},{label:'Contact',href:'/#contact'}];
export const MARKETING_COMPANY_PAGES:PageLink[]=[{label:'About us',href:'/about',description:'Our company and approach to recruitment.'},{label:'Leadership team',href:'/leadership',description:'Meet the people behind Inspire.'},{label:"Chairman’s message",href:'/chairman-message',description:'A message from Devi Prasad Kafle.'}];
export const MARKETING_RESOURCE_PAGES:PageLink[]=[{label:'Jobs board',href:'/jobs',description:'Browse current roles and application information.'},{label:'Documents',href:'/documents',description:'Company documents, licences and certifications.'}];
interface Props{navigationLinks?:NavLink[];companyPages?:PageLink[];resourcePages?:PageLink[];offsetTop?:boolean;alwaysSolid?:boolean}

export default function MarketingNavbar({navigationLinks=MARKETING_NAV_LINKS,companyPages=MARKETING_COMPANY_PAGES,resourcePages=MARKETING_RESOURCE_PAGES,offsetTop=true}:Props){
  const pathname=usePathname();
  const [mobile,setMobile]=useState(false);
  const [dropdown,setDropdown]=useState<'Company'|'Resources'|null>(null);
  const [theme,setTheme]=useState<'light'|'dark'>('light');
  const [hash,setHash]=useState('#home');
  const header=useRef<HTMLElement>(null);
  const returnFocus=useRef<HTMLButtonElement|null>(null);
  useEffect(()=>{setTheme(document.documentElement.classList.contains('dark')?'dark':'light');const update=()=>setHash(window.location.hash||'#home');update();window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[]);
  useEffect(()=>{setMobile(false);setDropdown(null);},[pathname]);
  useEffect(()=>{
    const outside=(event:PointerEvent)=>{if(!header.current?.contains(event.target as Node)){setDropdown(null);setMobile(false);}};
    const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'&&(dropdown||mobile)){setDropdown(null);setMobile(false);returnFocus.current?.focus();}};
    document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
    return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
  },[dropdown,mobile]);
  function toggleTheme(){const next=theme==='dark'?'light':'dark';setTheme(next);document.documentElement.classList.toggle('dark',next==='dark');window.localStorage.setItem('theme',next);}
  const close=()=>{setMobile(false);setDropdown(null);};
  const active=(href:string)=>href.includes('#')?pathname==='/'&&hash==='#'+href.split('#')[1]:pathname===href;
  return <>
    <header ref={header} className={styles.header}>
      <nav className={styles.bar} aria-label="Main navigation">
        <Link href="/" onClick={close} className={styles.brand}><BrandMark/></Link>
        <div className={styles.desktop}>
          {navigationLinks.map(link=><Link key={link.href} href={link.href} className={active(link.href)?styles.active:undefined} aria-current={active(link.href)?(link.href.includes('#')?'location':'page'):undefined} onClick={()=>{close();if(link.href.includes('#'))setHash('#'+link.href.split('#')[1]);}}>{link.label}</Link>)}
          {([{name:'Company',links:companyPages},{name:'Resources',links:resourcePages}] as const).map(group=><div className={styles.group} key={group.name}>
            <button type="button" aria-expanded={dropdown===group.name} aria-controls={`nav-${group.name.toLowerCase()}`} onClick={event=>{returnFocus.current=event.currentTarget;setDropdown(dropdown===group.name?null:group.name);}}>{group.name}<ChevronDownIcon aria-hidden="true"/></button>
            {dropdown===group.name&&<div id={`nav-${group.name.toLowerCase()}`} className={styles.dropdown}>{group.links.map(link=><Link href={link.href} key={link.href} onClick={close}><strong>{link.label}</strong><span>{link.description}</span></Link>)}</div>}
          </div>)}
        </div>
        <div className={styles.actions}>
          <a href="https://wa.me/9779700684245" className={styles.help} aria-label="Contact Inspire on WhatsApp">WhatsApp</a>
          <button type="button" className={styles.iconButton} onClick={toggleTheme} aria-label="Toggle color theme">{theme==='dark'?<SunIcon/>:<MoonIcon/>}</button>
          <button type="button" className={`${styles.iconButton} ${styles.menuToggle}`} aria-label={mobile?'Close menu':'Open menu'} aria-expanded={mobile} aria-controls="mobile-navigation" onClick={event=>{returnFocus.current=event.currentTarget;setMobile(!mobile);}}>{mobile?<XMarkIcon/>:<Bars3Icon/>}</button>
        </div>
      </nav>
      {mobile&&<div id="mobile-navigation" className={styles.mobile}>
        <div className={styles.mobileLinks}>{navigationLinks.map(link=><Link href={link.href} key={link.href} onClick={close}>{link.label}</Link>)}</div>
        <div className={styles.mobileGroups}>{[{title:'Company',links:companyPages},{title:'Resources',links:resourcePages}].map(group=><section key={group.title}><h2>{group.title}</h2>{group.links.map(link=><Link href={link.href} key={link.href} onClick={close}>{link.label}</Link>)}</section>)}</div>
        <a className={shared.button} href="https://wa.me/9779700684245">Contact us on WhatsApp</a>
      </div>}
    </header>
    {offsetTop&&<div className={styles.spacer} aria-hidden="true"/>}
  </>;
}

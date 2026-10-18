'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BriefcaseIcon, DocumentTextIcon, XMarkIcon } from '@heroicons/react/24/outline';
import MarketingNavbar from '@/components/MarketingNavbar';
import MarketingFooter from '@/components/MarketingFooter';
import JobApplicationModal from '@/components/JobApplicationModal';
import { jobCategories } from '@/components/constants';
import { matchesSector, resolveSector, sectorFilters } from '@/lib/sectorFilters';
import type { SectorId } from '@/lib/sectorFilters';
import shared from '@/components/Professional.module.css';
import styles from './Jobs.module.css';

interface Job{id:number|string;title:string;company:string;location:string;salary:string;category:string;type:string;experience:string;urgent:boolean;image:string;pdf?:string;lotNumber?:string}
interface Filters{country:string;category:string;sector:SectorId|'all';q:string;urgent:boolean}
const emptyFilters:Filters={country:'all',category:'all',sector:'all',q:'',urgent:false};
const countries=[['all','All destinations'],['UAE','United Arab Emirates'],['Saudi','Saudi Arabia'],['Qatar','Qatar'],['Oman','Oman'],['Bahrain','Bahrain'],['Kuwait','Kuwait'],['Brunei','Brunei Darussalam'],['Malaysia','Malaysia'],['Japan','Japan'],['Poland','Poland']];

export default function JobsPage(){
  const [jobs,setJobs]=useState<Job[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(false);
  const [retry,setRetry]=useState(0);
  const [filters,setFilters]=useState<Filters>(emptyFilters);
  const [filtersOpen,setFiltersOpen]=useState(false);
  const [application,setApplication]=useState<{title:string;general:boolean}|null>(null);
  const [document,setDocument]=useState<{image:string;title:string;pdf?:string}|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const read=()=>{const params=new URLSearchParams(window.location.search);const country=params.get('country')||'all';const category=params.get('category')||'all';setFilters({country:countries.some(([value])=>value===country)?country:'all',category:jobCategories.some(item=>item.id===category)?category:'all',sector:resolveSector(params.get('sector')),q:params.get('q')||'',urgent:params.get('urgent')==='1'});};
    read();window.addEventListener('popstate',read);return()=>window.removeEventListener('popstate',read);
  },[]);
  useEffect(()=>{
    const controller=new AbortController();setLoading(true);setError(false);
    fetch('/api/jobs',{signal:controller.signal}).then(async response=>{if(!response.ok)throw new Error('Unable to load jobs');const data=await response.json();if(!Array.isArray(data))throw new Error('Invalid job data');setJobs(data);}).catch(()=>{if(!controller.signal.aborted)setError(true);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});
    return()=>controller.abort();
  },[retry]);
  useEffect(()=>{if(document&&!dialog.current?.open)dialog.current?.showModal();if(!document&&dialog.current?.open)dialog.current.close();},[document]);
  function update(patch:Partial<Filters>){
    const next={...filters,...patch};setFilters(next);const url=new URL(window.location.href);
    for(const key of ['country','category','sector','q','urgent'])url.searchParams.delete(key);
    if(next.country!=='all')url.searchParams.set('country',next.country);if(next.category!=='all')url.searchParams.set('category',next.category);if(next.sector!=='all')url.searchParams.set('sector',next.sector);if(next.q)url.searchParams.set('q',next.q);if(next.urgent)url.searchParams.set('urgent','1');
    window.history.replaceState(null,'',url.pathname+url.search);
  }
  const filtered=useMemo(()=>jobs.filter(job=>(filters.category==='all'||job.category===filters.category)&&(filters.country==='all'||job.location.toLowerCase().includes(filters.country.toLowerCase()))&&(!filters.urgent||job.urgent)&&matchesSector(job,filters.sector)&&[job.title,job.company,job.location,job.lotNumber||''].join(' ').toLowerCase().includes(filters.q.toLowerCase())),[jobs,filters]);
  const hasFilters=filters.country!=='all'||filters.category!=='all'||filters.sector!=='all'||filters.q!==''||filters.urgent;
  const heading=filters.sector==='all'?'Current opportunities':`${sectorFilters[filters.sector].name} jobs`;
  return <div className={shared.page}>
    <MarketingNavbar/>
    <main className={styles.main}>
      <header className={styles.header}><div><p className={shared.eyebrow}>Work abroad with Inspire</p><h1 className={shared.title}>{heading}</h1><p className={shared.lead}>Review the role, location and requirements. Our team can help you understand the next steps before you apply.</p></div><button type="button" onClick={()=>setApplication({title:'',general:true})} className={shared.outline}>Send a general application</button></header>
      <label htmlFor="job-search" className={styles.searchLabel}>Search opportunities</label><input id="job-search" className={`${shared.field} ${styles.search}`} type="search" value={filters.q} onChange={event=>update({q:event.target.value})} placeholder="Job title, employer, location or lot number"/>
      <div className={styles.layout}>
        <aside className={styles.sidebar} aria-label="Job filters">
          <button type="button" className={`${shared.outline} ${styles.mobileToggle}`} aria-expanded={filtersOpen} aria-controls="job-filter-panel" onClick={()=>setFiltersOpen(!filtersOpen)}>{filtersOpen?'Hide filters':'Filter jobs'}</button>
          <div id="job-filter-panel" className={styles.filterPanel} data-open={filtersOpen}>
            <h2>Refine your search</h2><label htmlFor="country-filter">Destination</label><select id="country-filter" className={shared.field} value={filters.country} onChange={event=>update({country:event.target.value})}>{countries.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select>
            <label className={styles.checkbox}><input type="checkbox" checked={filters.urgent} onChange={event=>update({urgent:event.target.checked})}/>Show priority roles</label>
            {filters.sector!=='all'&&<div className={styles.sectorFilter}><span>{sectorFilters[filters.sector].name}</span><button type="button" onClick={()=>update({sector:'all'})} aria-label="Remove industry filter"><XMarkIcon aria-hidden="true"/></button></div>}
            <h3>Job categories</h3><div className={styles.categories}>
              <button type="button" aria-pressed={filters.category==='all'&&filters.sector==='all'} onClick={()=>update({category:'all',sector:'all'})}><span>All categories</span><span>{jobs.length}</span></button>
              {jobCategories.map(category=><button type="button" key={category.id} aria-pressed={filters.category===category.id&&filters.sector==='all'} onClick={()=>update({category:category.id,sector:'all'})}><span>{category.name}</span><span>{jobs.filter(job=>job.category===category.id).length}</span></button>)}
            </div>
            <div className={styles.filterHelp}><h3>Need some guidance?</h3><p>Speak to our team about a role or your application.</p><Link href="/contact" className={shared.textLink}>Contact Inspire</Link></div>
          </div>
        </aside>
        <section className={styles.results} aria-label="Job results">
          <div className={styles.resultBar}><p role="status" aria-live="polite">{loading?'Loading roles…':error?'Roles are temporarily unavailable':`${filtered.length} ${filtered.length===1?'role':'roles'} found`}</p>{hasFilters&&<button type="button" className={shared.textLink} onClick={()=>update(emptyFilters)}>Clear all filters</button>}</div>
          {error?<div className={styles.empty}><h2>We couldn’t load the opportunities.</h2><p>Please try again or contact our team.</p><button type="button" className={shared.outline} onClick={()=>setRetry(value=>value+1)}>Try again</button></div>:loading?<div className={styles.loading}>Loading current opportunities…</div>:filtered.length===0?<div className={styles.empty}><BriefcaseIcon aria-hidden="true"/><h2>No matching roles at the moment</h2><p>Try another filter or share your details for future opportunities.</p><div><button type="button" className={shared.outline} onClick={()=>update(emptyFilters)}>Browse all roles</button><button type="button" className={shared.button} onClick={()=>setApplication({title:'',general:true})}>General application</button></div></div>:filtered.map(job=>{
            const pdf=job.pdf||(job.image?.toLowerCase().endsWith('.pdf')?job.image:undefined);
            const notice=job.image?.startsWith('/uploads/')&&!job.image.toLowerCase().endsWith('.pdf');
            return <article key={job.id} className={styles.job}>
              <div className={styles.jobTop}>{notice&&<button type="button" className={styles.notice} onClick={()=>setDocument({image:job.image,title:job.title,pdf})} aria-label={`View vacancy notice for ${job.title}`}><img src={job.image} alt={`Vacancy notice for ${job.title}`} loading="lazy"/></button>}
                <div className={styles.jobHeading}><p className={styles.company}>{job.company}</p><h2>{job.title}</h2><p className={styles.type}>{job.type}</p></div>{job.urgent&&<span className={styles.priority}>Priority</span>}
              </div>
              <dl className={styles.facts}><div><dt>Location</dt><dd>{job.location||'Ask our team'}</dd></div><div><dt>Pay</dt><dd>{job.salary||'Ask our team'}</dd></div><div><dt>Experience</dt><dd>{job.experience||'See role requirements'}</dd></div></dl>
              <div className={styles.jobBottom}><div className={styles.documents}>{job.lotNumber&&<span>Lot no. {job.lotNumber}</span>}{pdf&&<a href={pdf} target="_blank" rel="noopener noreferrer"><DocumentTextIcon aria-hidden="true"/>View job document</a>}</div><button type="button" className={shared.button} onClick={()=>setApplication({title:job.title,general:false})}>Apply for this role</button></div>
            </article>;
          })}
        </section>
      </div>
    </main>
    <JobApplicationModal isOpen={application!==null} onClose={()=>setApplication(null)} jobTitle={application?.title||''} isGeneralApplication={application?.general||false} jobCategories={jobCategories}/>
    <dialog ref={dialog} className={styles.documentDialog} onCancel={()=>setDocument(null)} onClose={()=>setDocument(null)} onClick={event=>{if(event.target===event.currentTarget)setDocument(null);}}>
      {document&&<><div className={styles.documentHeader}><h2>Vacancy notice</h2><button type="button" onClick={()=>setDocument(null)} aria-label="Close vacancy notice"><XMarkIcon aria-hidden="true"/></button></div><img src={document.image} alt={`Vacancy notice for ${document.title}`}/>{document.pdf&&<a href={document.pdf} target="_blank" rel="noopener noreferrer" className={shared.textLink}>Open job PDF</a>}</>}
    </dialog>
    <MarketingFooter/>
  </div>;
}

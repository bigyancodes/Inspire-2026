'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import photoCredits from '@/data/destination-photo-credits.json';
import styles from './DestinationDirectory.module.css';

type Region = 'All' | 'GCC' | 'APAC' | 'Europe';
type PhotoKey = keyof typeof photoCredits;

const countries: { name: string; city: string; region: Exclude<Region, 'All'>; sectors: string; photo: PhotoKey; alt: string; jobCountry: string }[] = [
  { name: 'United Arab Emirates', city: 'Dubai', region: 'GCC', sectors: 'Hospitality · Construction · Services', photo: 'uae', alt: 'Dubai skyline with the Burj Khalifa rising above the city', jobCountry: 'UAE' },
  { name: 'Saudi Arabia', city: 'Riyadh', region: 'GCC', sectors: 'Healthcare · Hospitality · Construction', photo: 'saudi-arabia', alt: 'Kingdom Centre overlooking Riyadh in the evening light', jobCountry: 'Saudi' },
  { name: 'Qatar', city: 'Doha', region: 'GCC', sectors: 'Hospitality · Construction · Healthcare', photo: 'qatar', alt: 'West Bay towers across the waterfront in Doha', jobCountry: 'Qatar' },
  { name: 'Oman', city: 'Muscat', region: 'GCC', sectors: 'Hospitality · Construction · Facilities', photo: 'oman', alt: 'Mutrah Corniche in Muscat with mountains behind the waterfront', jobCountry: 'Oman' },
  { name: 'Bahrain', city: 'Manama', region: 'GCC', sectors: 'Hospitality · Retail · Services', photo: 'bahrain', alt: 'Bahrain World Trade Center and the Manama waterfront', jobCountry: 'Bahrain' },
  { name: 'Kuwait', city: 'Kuwait City', region: 'GCC', sectors: 'Hospitality · Retail · Facilities', photo: 'kuwait', alt: 'Kuwait Towers reflected in the calm waters of the Gulf', jobCountry: 'Kuwait' },
  { name: 'Brunei Darussalam', city: 'Bandar Seri Begawan', region: 'APAC', sectors: 'Hospitality · Retail · Services', photo: 'brunei', alt: 'Omar Ali Saifuddien Mosque reflected in the water at dusk', jobCountry: 'Brunei' },
  { name: 'Malaysia', city: 'Kuala Lumpur', region: 'APAC', sectors: 'Manufacturing · Construction · Healthcare', photo: 'malaysia', alt: 'Petronas Twin Towers above Kuala Lumpur', jobCountry: 'Malaysia' },
  { name: 'Japan', city: 'Tokyo', region: 'APAC', sectors: 'Manufacturing · Agriculture · Construction', photo: 'japan', alt: 'Tokyo Tower illuminated among the city lights', jobCountry: 'Japan' },
  { name: 'Poland', city: 'Warsaw', region: 'Europe', sectors: 'Manufacturing · Logistics · Construction', photo: 'poland', alt: 'Warsaw skyline silhouetted against the evening sky', jobCountry: 'Poland' },
];

const regions: Region[] = ['All', 'GCC', 'APAC', 'Europe'];
const PAGE_SIZE = 6;

export default function DestinationDirectory({ region, onRegionChange }: { region: Region; onRegionChange: (region: Region) => void }) {
  const [page, setPage] = useState(0);
  const filtered = region === 'All' ? countries : countries.filter(country => country.region === region);
  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const currentPage = Math.min(page, pageCount - 1);
  const displayed = filtered.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);
  const first = currentPage * PAGE_SIZE + 1;
  const last = Math.min((currentPage + 1) * PAGE_SIZE, filtered.length);
  const resultText = `${first}–${last} of ${filtered.length} destinations`;

  function changePage(nextPage: number) {
    setPage(nextPage);
    document.getElementById('destination-countries')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  return (
    <section id="destination-countries" className={styles.directory} aria-labelledby="destination-directory-title">
      <header className={styles.intro}>
        <h2 id="destination-directory-title">Find your next opportunity.</h2>
        <p>Explore destinations across the GCC, Asia Pacific and Europe.</p>
      </header>

      <div className={styles.toolbar}>
        <p>10 destinations. One trusted partner.</p>
        <div className={styles.filters} role="group" aria-label="Filter destinations by region">
          {regions.map(item => (
            <button type="button" key={item} aria-pressed={region === item} onClick={() => { onRegionChange(item); setPage(0); }}>{item}</button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {displayed.map(country => (
          <article className={styles.card} key={country.photo}>
            <div className={styles.photo}>
              <Image src={`/images/destinations/${country.photo}.webp`} alt={country.alt} className={country.photo === 'kuwait' ? styles.closePhoto : undefined} fill sizes="(min-width: 1280px) 400px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
            </div>
            <div className={styles.content}>
              <h3>{country.name}</h3>
              <p className={styles.location}>{country.city} <span aria-hidden="true">·</span> {country.region}</p>
              <p className={styles.sectors}>{country.sectors}</p>
              <Link href={`/jobs?country=${encodeURIComponent(country.jobCountry)}`} className={styles.link} aria-label={`Explore opportunities in ${country.name}`}>Explore opportunities <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.bottom}>
        <p role="status" aria-live="polite" aria-atomic="true">{resultText}</p>
        {pageCount > 1 && <nav className={styles.pagination} aria-label="Destination pages">
          {Array.from({ length: pageCount }, (_, index) => <button type="button" key={index} aria-label={`Destination page ${index + 1}`} aria-current={currentPage === index ? 'page' : undefined} onClick={() => changePage(index)}>{index + 1}</button>)}
          <button type="button" aria-label="Next destination page" disabled={currentPage === pageCount - 1} onClick={() => changePage(currentPage + 1)}><svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m7 4 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        </nav>}
      </div>

      <details className={styles.credits}>
        <summary>Photography credits</summary>
        <p>Location photographs from Wikimedia Commons, resized and displayed with responsive crops. Each photograph retains its original license.</p>
        <ul>{countries.map(country => {
          const credit = photoCredits[country.photo];
          return <li key={country.photo}><a href={credit.source} target="_blank" rel="noopener noreferrer">{country.city}</a><span> — {credit.author} · </span><a href={credit.licenseUrl || credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a></li>;
        })}</ul>
      </details>
    </section>
  );
}

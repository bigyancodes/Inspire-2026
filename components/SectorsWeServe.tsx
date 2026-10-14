import Link from 'next/link';
import {
  HeartIcon, CakeIcon, BuildingOffice2Icon, ServerStackIcon,
  WrenchScrewdriverIcon, TruckIcon, ShoppingBagIcon,
} from '@heroicons/react/24/outline';
import type { SectorId } from '@/lib/sectorFilters';
import styles from './SectorsWeServe.module.css';

interface Sector {
  id: SectorId;
  name: string;
  icon: typeof HeartIcon;
  description: string;
  roles: string[];
}

const sectors: Sector[] = [
  { id: 'healthcare', name: 'Healthcare', icon: HeartIcon, description: 'Care that makes a difference, wherever you work.', roles: ['Nursing', 'Caregiving', 'Clinical support'] },
  { id: 'hospitality', name: 'Hospitality', icon: CakeIcon, description: 'Good service starts with people who take pride in it.', roles: ['Guest services', 'Food & beverage', 'Culinary'] },
  { id: 'construction', name: 'Construction', icon: BuildingOffice2Icon, description: 'Practical skills for the teams building what comes next.', roles: ['Skilled trades', 'Site operations', 'Welding'] },
  { id: 'it-telecom', name: 'IT & Telecom', icon: ServerStackIcon, description: 'Keeping businesses connected and systems running.', roles: ['IT support', 'Networking', 'Telecom'] },
  { id: 'facility-management', name: 'Facility Management', icon: WrenchScrewdriverIcon, description: 'The people behind safe, well-run spaces.', roles: ['Maintenance', 'Cleaning', 'Security'] },
  { id: 'automotive', name: 'Automotive', icon: TruckIcon, description: 'Hands-on expertise for workshops and vehicle fleets.', roles: ['Mechanics', 'Diagnostics', 'Vehicle servicing'] },
  { id: 'sales-retail', name: 'Sales & Retail', icon: ShoppingBagIcon, description: 'Helping customers and businesses move forward.', roles: ['Store operations', 'Customer service', 'Sales'] },
];

export default function SectorsWeServe({ className = '' }: { className?: string }) {
  return (
    <section className={`${styles.section} ${className}`} aria-labelledby="sectors-heading">
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Industry expertise</p>
            <h2 id="sectors-heading">Sectors we serve<span>.</span></h2>
            <p className={styles.introduction}>Different industries. Shared ambition.<br className={styles.desktopBreak} /> Find where your skills can take you.</p>
          </div>
          <div className={styles.headerAside}>
            <p>Explore opportunities that match<br />your experience and interests.</p>
            <Link href="/jobs" className={styles.outlineButton}>Browse all jobs</Link>
          </div>
        </header>

        <div className={styles.grid}>
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            return (
              <Link key={sector.id} href={`/jobs?sector=${sector.id}`} className={`${styles.card} ${index < 3 ? styles.primary : styles.secondary}`} aria-label={`Explore ${sector.name} jobs`}>
                <div className={styles.cardHeading}>
                  <span className={styles.icon}><Icon aria-hidden="true" strokeWidth={1.5} /></span>
                  <h3>{sector.name}</h3>
                </div>
                <p className={styles.description}>{sector.description}</p>
                <ul className={styles.roles} aria-label={`${sector.name} role examples`}>
                  {sector.roles.map(role => <li key={role}>{role}</li>)}
                </ul>
                <span className={styles.cardLink}>Explore jobs <svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="m8 5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </Link>
            );
          })}
        </div>

        <div className={styles.employer}>
          <div><h3>Looking for the right people?</h3><p>Tell us about your team and the skills you need.</p></div>
          <Link href="/partners" className={styles.solidButton}>Discuss your hiring needs</Link>
        </div>
      </div>
    </section>
  );
}

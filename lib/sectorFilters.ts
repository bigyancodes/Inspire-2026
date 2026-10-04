export const sectorFilters = {
  healthcare: { name: 'Healthcare', categories: ['healthcare'], terms: ['nurse', 'nursing', 'caregiver', 'clinical', 'patient care'] },
  hospitality: { name: 'Hospitality', categories: ['hospitality', 'chef'], terms: ['hotel', 'guest relations', 'front desk', 'chef', 'restaurant', 'food and beverage'] },
  construction: { name: 'Construction', categories: ['construction', 'welder', 'mason', 'carpenter'], terms: ['scaffolding', 'structural', 'crane operator', 'heavy equipment', 'construction'] },
  'it-telecom': { name: 'IT & Telecom', categories: ['it', 'technology', 'telecom'], terms: ['it support', 'helpdesk', 'help desk', 'network', 'telecom', 'software', 'systems administrator', 'system administrator', 'computer technician'] },
  'facility-management': { name: 'Facility Management', categories: ['cleaner', 'security', 'electrician', 'plumber'], terms: ['hvac', 'facility', 'facilities', 'building maintenance', 'housekeeping', 'janitor', 'cleaning'] },
  automotive: { name: 'Automotive', categories: ['automotive', 'mechanic'], terms: ['automotive', 'mechanic', 'vehicle repair', 'vehicle maintenance', 'auto electrician', 'car technician'] },
  'sales-retail': { name: 'Sales & Retail', categories: ['retail', 'sales'], terms: ['retail', 'sales', 'cashier', 'store assistant', 'shop assistant', 'merchandiser', 'storekeeper'] },
} as const;

export type SectorId = keyof typeof sectorFilters;

export function resolveSector(value: string | null): SectorId | 'all' {
  if (!value) return 'all';
  const key = value.trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(sectorFilters, key)) return key as SectorId;
  const aliases: Record<string, SectorId> = {
    'it & telecom': 'it-telecom', 'it & technology': 'it-telecom',
    'facility management': 'facility-management', automobiles: 'automotive',
    retail: 'sales-retail', 'sales & retail': 'sales-retail',
  };
  return Object.prototype.hasOwnProperty.call(aliases, key) ? aliases[key] : 'all';
}

export function matchesSector(job: { title: string; category: string }, sector: SectorId | 'all'): boolean {
  if (sector === 'all') return true;
  const filter = sectorFilters[sector];
  const title = job.title.toLowerCase();
  return (filter.categories as readonly string[]).includes(job.category.toLowerCase()) || filter.terms.some(term => title.includes(term));
}

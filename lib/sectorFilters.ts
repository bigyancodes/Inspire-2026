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

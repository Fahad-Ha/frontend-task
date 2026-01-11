export const STORAGE_KEYS = {
  businesses: 'businesses',
  draft: 'registrationDraft',
  countriesCache: 'countriesCache',
} as const;

// Cache TTL (24 hours in milliseconds)
export const COUNTRIES_CACHE_TTL = 24 * 60 * 60 * 1000;

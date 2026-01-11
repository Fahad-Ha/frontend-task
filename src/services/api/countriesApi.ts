import type { Country } from '@/types/business.types';
import { STORAGE_KEYS, COUNTRIES_CACHE_TTL } from '@/constants/storage';

type CountryApiResponse = { name: { common: string }; cca2: string };
type CountriesCache = { fetchedAt: number; items: Country[] };

function safeJsonParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function getCachedCountries(): Country[] | null {
  const cache = safeJsonParse<CountriesCache>(localStorage.getItem(STORAGE_KEYS.countriesCache));
  if (!cache) return null;

  if (Date.now() - cache.fetchedAt > COUNTRIES_CACHE_TTL) {
    localStorage.removeItem(STORAGE_KEYS.countriesCache);
    return null;
  }

  return cache.items;
}

function saveCachedCountries(items: Country[]): void {
  try {
    localStorage.setItem(
      STORAGE_KEYS.countriesCache,
      JSON.stringify({ fetchedAt: Date.now(), items })
    );
  } catch {
    // ignore
  }
}

export async function fetchCountries(): Promise<Country[]> {
  const cached = getCachedCountries();
  if (cached) return cached;

  const [africa, americas] = await Promise.all([
    fetch('https://restcountries.com/v3.1/region/africa?fields=name,cca2'),
    fetch('https://restcountries.com/v3.1/region/americas?fields=name,cca2'),
  ]);

  if (!africa.ok || !americas.ok) {
    throw new Error('Failed to fetch countries. Please try again.');
  }

  const data: CountryApiResponse[] = [
    ...(await africa.json()),
    ...(await americas.json()),
  ];

  const byCode = new Map(
    data.map((c) => [c.cca2, { code: c.cca2, name: c.name.common } as Country])
  );

  const countries = [...byCode.values()].sort((a, b) => a.name.localeCompare(b.name));

  saveCachedCountries(countries);
  return countries;
}

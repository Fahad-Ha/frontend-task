import { useState, useEffect, useCallback } from 'react';
import type { Country } from '@/types/business.types';
import { fetchCountries } from '@/services/api/countriesApi';

interface UseCountriesResult {
  countries: Country[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useCountries(): UseCountriesResult {
  const [countries, setCountries] = useState<Country[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchCountries();
      setCountries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load countries');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { countries, isLoading, error, refetch: fetchData };
}

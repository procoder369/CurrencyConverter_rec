import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchExchangeRates } from '../api/exchangeApi';

const CACHE_TTL_MS = 5 * 60 * 1000;

export function useExchangeRates(baseCurrency) {
  const cacheRef = useRef(new Map());
  const abortRef = useRef(null);

  const [ratesData, setRatesData] = useState({
    baseCode: null,
    rates: {},
    lastUpdatedUtc: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadRates = useCallback(
    async ({ force = false } = {}) => {
      const code = baseCurrency.toUpperCase();
      const cached = cacheRef.current.get(code);

      if (!force && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
        setRatesData({
          baseCode: code,
          rates: cached.rates,
          lastUpdatedUtc: cached.lastUpdatedUtc,
        });
        setError(null);
        setIsLoading(false);
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setError(null);

      try {
        const result = await fetchExchangeRates(code, { signal: controller.signal });
        if (controller.signal.aborted) return;

        cacheRef.current.set(code, {
          rates: result.rates,
          lastUpdatedUtc: result.lastUpdatedUtc,
          fetchedAt: Date.now(),
        });

        setRatesData({
          baseCode: result.baseCode,
          rates: result.rates,
          lastUpdatedUtc: result.lastUpdatedUtc,
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Failed to load exchange rates.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [baseCurrency]
  );

  useEffect(() => {
    loadRates();
    return () => {
      abortRef.current?.abort();
    };
  }, [loadRates]);

  const refresh = useCallback(() => loadRates({ force: true }), [loadRates]);
  const isCurrentBase = ratesData.baseCode === baseCurrency.toUpperCase();

  return {
    rates: isCurrentBase ? ratesData.rates : {},
    lastUpdatedUtc: isCurrentBase ? ratesData.lastUpdatedUtc : null,
    isLoading,
    error,
    refresh,
  };
}

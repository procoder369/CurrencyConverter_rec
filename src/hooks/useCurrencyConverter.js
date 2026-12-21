import { useMemo } from 'react';

export function useCurrencyConverter({ amount, fromCurrency, toCurrency, rates }) {
  return useMemo(() => {
    const trimmed = String(amount ?? '').trim();
    const numericAmount = trimmed === '' ? NaN : Number(trimmed);
    const hasInvalidAmount =
      trimmed !== '' && (!Number.isFinite(numericAmount) || numericAmount < 0);

    const rate =
      fromCurrency === toCurrency
        ? 1
        : typeof rates?.[toCurrency] === 'number'
          ? rates[toCurrency]
          : null;

    const inverseRate = rate && rate > 0 ? 1 / rate : null;

    const convertedAmount =
      !hasInvalidAmount && trimmed !== '' && rate !== null
        ? numericAmount * rate
        : null;

    return {
      numericAmount: Number.isFinite(numericAmount) ? numericAmount : null,
      convertedAmount,
      rate,
      inverseRate,
      hasInvalidAmount,
      isEmpty: trimmed === '',
    };
  }, [amount, fromCurrency, toCurrency, rates]);
}

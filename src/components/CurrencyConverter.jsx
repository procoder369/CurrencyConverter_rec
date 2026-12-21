import { useState } from 'react';
import {
  DEFAULT_AMOUNT,
  DEFAULT_FROM_CURRENCY,
  DEFAULT_TO_CURRENCY,
} from '../constants/currencies';
import { useCurrencyConverter } from '../hooks/useCurrencyConverter';
import { useExchangeRates } from '../hooks/useExchangeRates';
import { AmountInput } from './AmountInput';
import { CurrencySelect } from './CurrencySelect';
import { ResultCard } from './ResultCard';

export function CurrencyConverter() {
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const [fromCurrency, setFromCurrency] = useState(DEFAULT_FROM_CURRENCY);
  const [toCurrency, setToCurrency] = useState(DEFAULT_TO_CURRENCY);
  const [swapCount, setSwapCount] = useState(0);

  const { rates, isLoading, error, refresh } = useExchangeRates(fromCurrency);

  const {
    numericAmount,
    convertedAmount,
    rate,
    inverseRate,
    hasInvalidAmount,
    isEmpty,
  } = useCurrencyConverter({
    amount,
    fromCurrency,
    toCurrency,
    rates,
  });

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setSwapCount((count) => count + 1);
  };

  return (
    <main className="converter-card">
      <header className="card-header">
        <h1 className="card-title">Currency Converter</h1>
      </header>

      <div className="card-body">
        <AmountInput
          value={amount}
          onChange={setAmount}
          currencyCode={fromCurrency}
          hasError={hasInvalidAmount}
        />

        <div className="currency-row">
          <CurrencySelect
            id="from-currency"
            label="From"
            value={fromCurrency}
            onChange={setFromCurrency}
          />

          <button
            type="button"
            className="swap-btn"
            onClick={handleSwap}
            aria-label="Swap currencies"
            title="Swap currencies"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transform: `rotate(${swapCount * 180}deg)` }}
            >
              <path d="m16 3 4 4-4 4" />
              <path d="M20 7H4" />
              <path d="m8 21-4-4 4-4" />
              <path d="M4 17h16" />
            </svg>
          </button>

          <CurrencySelect
            id="to-currency"
            label="To"
            value={toCurrency}
            onChange={setToCurrency}
          />
        </div>

        <ResultCard
          numericAmount={numericAmount}
          convertedAmount={convertedAmount}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          rate={rate}
          inverseRate={inverseRate}
          isLoading={isLoading}
          error={error}
          isEmpty={isEmpty}
          hasInvalidAmount={hasInvalidAmount}
          onRetry={refresh}
        />
      </div>
    </main>
  );
}

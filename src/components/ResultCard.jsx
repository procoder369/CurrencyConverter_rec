import { formatCurrency, formatExchangeRate } from '../utils/formatCurrency';

export function ResultCard({
  numericAmount,
  convertedAmount,
  fromCurrency,
  toCurrency,
  rate,
  inverseRate,
  isLoading,
  error,
  isEmpty,
  hasInvalidAmount,
  onRetry,
}) {
  if (error) {
    return (
      <section className="result-card is-error" aria-live="polite">
        <div className="error-content">
          <p className="error-title">Couldn&apos;t load exchange rates</p>
          <p className="error-detail">{error}</p>
        </div>
        <button type="button" className="btn-secondary" onClick={onRetry}>
          Try again
        </button>
      </section>
    );
  }

  const showSkeleton = isLoading && rate === null;

  return (
    <section className="result-card" aria-live="polite">
      <div className="result-main">
        {showSkeleton ? (
          <>
            <div className="skeleton skeleton-sm" />
            <div className="skeleton skeleton-lg" />
          </>
        ) : isEmpty || hasInvalidAmount || numericAmount === null ? (
          <>
            <p className="result-equation">Enter an amount to convert</p>
            <p className="result-value is-muted">—</p>
          </>
        ) : (
          <>
            <p className="result-equation">
              {formatCurrency(numericAmount, fromCurrency)} equals
            </p>
            <p className="result-value">
              {formatCurrency(convertedAmount, toCurrency)}
            </p>
          </>
        )}
      </div>

      <div className="result-divider" />

      <div className="rate-lines">
        {showSkeleton ? (
          <div className="skeleton skeleton-md" />
        ) : rate !== null ? (
          <>
            <p className="rate-primary">
              1 {fromCurrency} = {formatExchangeRate(rate)} {toCurrency}
            </p>
            <p className="rate-secondary">
              1 {toCurrency} = {formatExchangeRate(inverseRate)} {fromCurrency}
            </p>
          </>
        ) : null}
      </div>
    </section>
  );
}

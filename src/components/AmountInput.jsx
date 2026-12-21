import { PRESET_AMOUNTS, getCurrencyMeta } from '../constants/currencies';

export function AmountInput({ value, onChange, currencyCode, hasError }) {
  const { symbol } = getCurrencyMeta(currencyCode);

  const handleInputChange = (event) => {
    const raw = event.target.value;
    if (raw === '' || /^\d*\.?\d*$/.test(raw)) {
      onChange(raw);
    }
  };

  return (
    <div className="field-group">
      <div className="field-header">
        <label htmlFor="amount-input" className="field-label">
          Amount
        </label>
        <div className="preset-row" role="group" aria-label="Quick amount presets">
          {PRESET_AMOUNTS.map((preset) => {
            const isActive = value === preset;
            return (
              <button
                key={preset}
                type="button"
                className={`preset-chip ${isActive ? 'is-active' : ''}`}
                onClick={() => onChange(preset)}
              >
                {Number(preset).toLocaleString()}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`amount-wrapper ${hasError ? 'has-error' : ''}`}>
        <span className="currency-symbol" aria-hidden="true">
          {symbol}
        </span>
        <input
          id="amount-input"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0.00"
          value={value}
          onChange={handleInputChange}
          aria-invalid={hasError}
          aria-describedby={hasError ? 'amount-error' : undefined}
          className="amount-input"
        />
        <span className="amount-code" aria-hidden="true">
          {currencyCode}
        </span>
      </div>

      {hasError && (
        <p id="amount-error" className="field-error" role="alert">
          Enter a valid non-negative number.
        </p>
      )}
    </div>
  );
}

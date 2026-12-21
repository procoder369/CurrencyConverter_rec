import { CURRENCIES, getCurrencyMeta } from '../constants/currencies';

export function CurrencySelect({ id, label, value, onChange }) {
  const selected = getCurrencyMeta(value);

  return (
    <div className="select-group">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="select-wrapper">
        <span className="select-flag" aria-hidden="true">
          {selected.flag}
        </span>
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="currency-select"
        >
          {CURRENCIES.map((currency) => (
            <option key={currency.code} value={currency.code}>
              {currency.code} — {currency.name}
            </option>
          ))}
        </select>
        <span className="select-chevron" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>
      <span className="select-caption">{selected.name}</span>
    </div>
  );
}

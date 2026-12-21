//const OPEN_ENDPOINT = 'https://open.er-api.com/v6/latest';
const KEYED_ENDPOINT = 'https://v6.exchangerate-api.com/v6';

function buildRatesUrl(baseCurrency) {
  const apiKey = import.meta.env.VITE_EXCHANGE_API_KEY?.trim();
  const customUrl = import.meta.env.VITE_EXCHANGE_API_URL?.trim().replace(/\/+$/, '');
  const code = encodeURIComponent(baseCurrency.toUpperCase());

  if (apiKey) {
    const base = customUrl || KEYED_ENDPOINT;
    return `${base}/${encodeURIComponent(apiKey)}/latest/${code}`;
  }

  const base = customUrl || OPEN_ENDPOINT;
  return `${base}/${code}`;
}

export async function fetchExchangeRates(baseCurrency, { signal } = {}) {
  const url = buildRatesUrl(baseCurrency);
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Unable to fetch exchange rates (HTTP ${response.status}).`);
  }

  const data = await response.json();

  if (data.result && data.result !== 'success') {
    const reason = data['error-type'] ? `: ${data['error-type']}` : '';
    throw new Error(`Exchange rate API error${reason}.`);
  }

  const rates = data.rates ?? data.conversion_rates;
  if (!rates || typeof rates !== 'object') {
    throw new Error('Unexpected response format from exchange rate API.');
  }

  return {
    baseCode: data.base_code ?? baseCurrency.toUpperCase(),
    rates,
    lastUpdatedUtc: data.time_last_update_utc ?? new Date().toUTCString(),
    nextUpdateUtc: data.time_next_update_utc ?? null,
  };
}

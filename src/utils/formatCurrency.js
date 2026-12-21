export function formatCurrency(amount, currencyCode, locale = 'en-US') {
  if (!Number.isFinite(amount)) {
    return '—';
  }

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currencyCode}`;
  }
}

export function formatExchangeRate(rate, locale = 'en-US') {
  if (!Number.isFinite(rate)) {
    return '—';
  }

  const maxDigits = rate >= 100 ? 2 : rate >= 1 ? 4 : 6;
  const minDigits = rate >= 100 ? 2 : 4;

  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
  }).format(rate);
}

export function formatTimestamp(utcString) {
  if (!utcString) {
    return '';
  }

  const date = new Date(utcString);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

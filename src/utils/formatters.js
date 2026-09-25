export const USD_EXCHANGE_RATE = 310;

export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') => {
  if (amount === undefined || amount === null || amount === '') return '';
  const num = Number(amount);
  if (isNaN(num)) return String(amount);
  const usd = num > 1000 ? Math.round(num / USD_EXCHANGE_RATE) : num;
  return `$${usd} USD`;
};

export const formatUSD = (amount, rate = USD_EXCHANGE_RATE) => {
  if (amount === undefined || amount === null || amount === '') return '';
  const num = Number(amount);
  if (isNaN(num)) return String(amount);
  const usd = num > 1000 ? Math.round(num / rate) : num;
  return `$${usd} USD`;
};

export const formatPriceWithUSD = (amount, rate = USD_EXCHANGE_RATE) => {
  if (amount === undefined || amount === null || amount === '') return '';
  const num = Number(amount);
  if (isNaN(num)) return String(amount);
  const usd = num > 1000 ? Math.round(num / rate) : num;
  return `$${usd} USD`;
};

export const formatSafariRate = (amount, rate = USD_EXCHANGE_RATE) => {
  if (amount === undefined || amount === null || amount === '') return '';
  const num = Number(amount);
  if (isNaN(num)) return String(amount);
  const usd = num > 1000 ? Math.round(num / rate) : num;
  return `$${usd} USD`;
};

export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  return phone;
};
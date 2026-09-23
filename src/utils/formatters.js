export const USD_EXCHANGE_RATE = 310;

export const formatCurrency = (amount, currency = 'LKR', locale = 'en-LK') => {
  if (amount === undefined || amount === null) return '';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatUSD = (lkrAmount, rate = USD_EXCHANGE_RATE) => {
  if (!lkrAmount || isNaN(Number(lkrAmount))) return '';
  const usd = Math.round(Number(lkrAmount) / rate);
  return `$${usd} USD`;
};

export const formatPriceWithUSD = (lkrAmount, rate = USD_EXCHANGE_RATE) => {
  if (!lkrAmount || isNaN(Number(lkrAmount))) return '';
  const lkr = formatCurrency(lkrAmount);
  const usd = Math.round(Number(lkrAmount) / rate);
  return `${lkr} (~$${usd} USD)`;
};

export const formatSafariRate = (lkrAmount, rate = USD_EXCHANGE_RATE) => {
  if (!lkrAmount || isNaN(Number(lkrAmount))) return '';
  const lkr = formatCurrency(lkrAmount);
  const usd = Math.round(Number(lkrAmount) / rate);
  return `~$${usd} USD (${lkr})`;
};

export const formatPriceCue = (priceCue) => {
  if (!priceCue) return '';
  return priceCue;
};

export const formatDate = (dateString, options = {}) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  }).format(date);
};

export const formatShortDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('94')) {
    return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  if (cleaned.startsWith('0')) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  return phone;
};

export const formatWhatsAppNumber = (phone) => {
  if (!phone) return '';
  return phone.replace(/\D/g, '');
};

export const formatDuration = (days, nights) => {
  const parts = [];
  if (days) parts.push(`${days} Day${days > 1 ? 's' : ''}`);
  if (nights) parts.push(`${nights} Night${nights > 1 ? 's' : ''}`);
  return parts.join(' • ');
};

export const truncateText = (text, maxLength = 150) => {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

export const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const capitalizeWords = (text) => {
  return text
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

export const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const formatRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffMonths / 12);

  if (diffYears > 0) return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
  if (diffMonths > 0) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  return 'Today';
};
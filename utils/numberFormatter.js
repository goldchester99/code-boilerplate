export const formatCurrency = (number, locale = 'en-US', currency = 'USD') => {
  if (typeof number !== 'number' || isNaN(number)) {
    throw new Error('formatCurrency: input must be a valid number.');
  }
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(number);
};

export const formatDecimal = (number, digits = 2) => {
  if (typeof number !== 'number' || isNaN(number)) {
    throw new Error('formatDecimal: input must be a valid number.');
  }
  return Number(number.toFixed(digits));
};

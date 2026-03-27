export const formatINR = (amount) => {
  if (amount == null || isNaN(amount)) return '';
  const value = Math.round(Number(amount));
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

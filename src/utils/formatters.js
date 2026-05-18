// src/utils/formatters.js

export const formatINR = (value, compact = false) => {
  if (value === undefined || value === null || isNaN(value)) return '₹0';
  
  if (compact && value >= 100000) {
    const lakhs = (value / 100000).toFixed(2);
    return `₹${lakhs} Lakh`;
  }
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
};

export const formatDecimal = (value, decimals = 2) => {
  if (value === undefined || value === null || isNaN(value)) return '0';
  // If it's a whole number, don't show decimals
  if (value % 1 === 0) return value.toString();
  return Number(value).toFixed(decimals).replace(/\.00$/, '');
};
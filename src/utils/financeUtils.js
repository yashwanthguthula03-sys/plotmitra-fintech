/**
 * Standard EMI calculation using reducing balance formula
 * Handles commas in strings and protects against fractional tenure truncation
 */
export const calculateMortgageMetrics = (principalStr, rateStr, tenureStr) => {
  const P = Math.max(0, parseFloat(principalStr.replace(/,/g, '')) || 0);
  const annualR = Math.max(0, parseFloat(rateStr) || 0);
  const totalYears = Math.max(0, parseFloat(tenureStr) || 0); // Safe for fractional years like 15.5
  const N = Math.round(totalYears * 12); // Convert to total months accurately

  if (P <= 0 || annualR <= 0 || N <= 0) {
    return { 
      emi: 0, 
      totalPayment: 0, 
      totalInterest: 0, 
      interestPct: 0, 
      principalPct: 0 
    };
  }

  const r = (annualR / 12) / 100;
  const factor = Math.pow(1 + r, N);
  
  const emi = (P * r * factor) / (factor - 1);
  const totalPayment = emi * N;
  const totalInterest = totalPayment - P;

  const interestPct = (totalInterest / totalPayment) * 100;
  const principalPct = (P / totalPayment) * 100;

  return {
    emi,
    totalPayment,
    totalInterest,
    interestPct,
    principalPct
  };
};
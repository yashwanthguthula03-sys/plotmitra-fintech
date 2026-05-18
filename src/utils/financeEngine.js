/**
 * Core reducing-balance amortization logic and debt exposure modeling.
 */

export const calculateLoanSchedule = (principal, annualRate, tenureYears, monthlyIncome = 100000) => {
  const safePrincipal = parseFloat(principal) || 0;
  const safeRate = parseFloat(annualRate) || 0;
  const safeTenure = parseFloat(tenureYears) || 0;

  if (safePrincipal <= 0 || safeRate <= 0 || safeTenure <= 0) {
    return { status: 'incomplete', schedule: [], computedEMI: 0, totalInterestPayable: 0, totalOutlay: 0, foir: 0 };
  }

  const monthlyRate = (safeRate / 12) / 100;
  const totalMonths = safeTenure * 12;

  // Standard Reducing Balance EMI Formula
  const computedEMI = Math.round(
    (safePrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
    (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );

  const totalOutlay = computedEMI * totalMonths;
  const totalInterestPayable = totalOutlay - safePrincipal;
  
  // Fixed Obligation to Income Ratio (FOIR)
  const foir = Math.round((computedEMI / monthlyIncome) * 100);

  // Generate Annual Amortization Breakdown for the Table Matrix
  let remainingBalance = safePrincipal;
  const schedule = [];

  for (let year = 1; year <= safeTenure; year++) {
    let annualPrincipalPaid = 0;
    let annualInterestPaid = 0;

    for (let month = 1; month <= 12; month++) {
      const interestForMonth = remainingBalance * monthlyRate;
      const principalForMonth = computedEMI - interestForMonth;

      if (remainingBalance > 0) {
        annualInterestPaid += interestForMonth;
        annualPrincipalPaid += Math.min(remainingBalance, principalForMonth);
        remainingBalance -= Math.min(remainingBalance, principalForMonth);
      }
    }

    schedule.push({
      year,
      principalPaid: Math.round(annualPrincipalPaid),
      interestPaid: Math.round(annualInterestPaid),
      totalServiced: computedEMI * 12,
      closingBalance: Math.max(0, Math.round(remainingBalance))
    });

    // Break early if loan is cleared due to rounding limits
    if (remainingBalance <= 0) break;
  }

  // Grounded Planning Insights
  const insights = [];
  if (foir > 45) {
    insights.push({ type: 'warning', text: `High Debt Burden: Estimated EMI consumes ${foir}% of your monthly income benchmark. Commercial lenders may flag this profile as over-leveraged.` });
  } else if (foir <= 30) {
    insights.push({ type: 'info', text: `Conservative Leverage: Estimated monthly debt stays well within institutional limits, minimizing project capital risk.` });
  }

  if (totalInterestPayable > safePrincipal) {
    insights.push({ type: 'warning', text: 'Interest Multiplier Exposure: Total interest outflow exceeds your base borrowed principal. Consider reduction of loan duration to minimize cumulative interest bleed.' });
  }

  return {
    status: 'valid',
    computedEMI,
    totalInterestPayable,
    totalOutlay,
    foir,
    schedule,
    insights
  };
};
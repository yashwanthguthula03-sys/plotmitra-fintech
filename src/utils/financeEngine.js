/**
 * Core reducing-balance amortization, debt exposure modeling, and real-world eligibility intelligence.
 */

export const calculateLoanSchedule = (principal, annualRate, tenureYears, monthlyIncome = 100000) => {
  const safePrincipal = parseFloat(principal) || 0;
  const safeRate = parseFloat(annualRate) || 0;
  const safeTenure = parseFloat(tenureYears) || 0;
  const safeIncome = parseFloat(monthlyIncome) || 0;

  if (safePrincipal <= 0 || safeRate <= 0 || safeTenure <= 0 || safeIncome <= 0) {
    return { status: 'incomplete', schedule: [], computedEMI: 0, totalInterestPayable: 0, totalOutlay: 0, foir: 0 };
  }

  const monthlyRate = (safeRate / 12) / 100;
  const totalMonths = safeTenure * 12;

  // Standard Reducing Balance EMI
  const computedEMI = Math.round(
    (safePrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
    (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );

  const totalOutlay = computedEMI * totalMonths;
  const totalInterestPayable = totalOutlay - safePrincipal;
  
  // Fixed Obligation to Income Ratio (FOIR)
  const foir = Math.round((computedEMI / safeIncome) * 100);

  // Range-Based Eligibility Intelligence
  const calculateLoanForEMI = (targetEMI) => {
    if (monthlyRate === 0) return targetEMI * totalMonths;
    return Math.round(targetEMI * ((1 - Math.pow(1 + monthlyRate, -totalMonths)) / monthlyRate));
  };

  const ranges = {
    comfortable: {
      min: calculateLoanForEMI(safeIncome * 0.30),
      max: calculateLoanForEMI(safeIncome * 0.40)
    },
    aggressive: {
      min: calculateLoanForEMI(safeIncome * 0.40),
      max: calculateLoanForEMI(safeIncome * 0.50)
    }
  };

  // Generate Annual Amortization Breakdown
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
      closingBalance: Math.max(0, Math.round(remainingBalance))
    });

    if (remainingBalance <= 0) break;
  }

  // Underwriting Risk Assessment
  let riskLevel = 'LOW';
  let riskColor = 'emerald';
  let foirText = 'Conservative exposure. High probability of standard approval.';

  if (foir > 55) {
    riskLevel = 'CRITICAL';
    riskColor = 'red';
    foirText = 'Critical exposure. Exceeds standard commercial lending limits. Restructure required.';
  } else if (foir > 45) {
    riskLevel = 'HIGH';
    riskColor = 'orange'; 
    foirText = 'High FOIR detected. Borderline for approval. Co-applicant usually required.';
  } else if (foir > 30) {
    riskLevel = 'MODERATE';
    riskColor = 'blue';
    foirText = 'Moderate exposure. Acceptable within standard residential lending limits.';
  }

  return {
    status: 'valid',
    computedEMI,
    totalInterestPayable,
    totalOutlay,
    foir,
    riskLevel,
    riskColor,
    foirText,
    ranges,
    schedule
  };
};
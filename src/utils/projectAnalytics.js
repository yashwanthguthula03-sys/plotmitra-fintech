import { REGIONAL_DATA } from './regionalRules';

export const generateProjectAnalytics = (geometry, cost, finance) => {
  // 1. Core Geometry Math
  const l = Number(geometry.length) || 0;
  const w = Number(geometry.width) || 0;
  const areaSqFt = l * w;
  const location = REGIONAL_DATA[geometry.location] || REGIONAL_DATA['ap_local'];
  
  const setbacks = location.getSetbacks(Number(geometry.roadWidth) || 30, areaSqFt / 9);
  const buildableL = Math.max(0, l - setbacks.front - setbacks.rear);
  const buildableW = Math.max(0, w - (setbacks.side * 2));
  const buildableAreaSqFt = buildableL * buildableW;
  const isBuildable = buildableAreaSqFt >= location.zoning.minBuildableArea;

  // 2. Core Cost Math (Derived dynamically)
  const baseRate = cost.quality === 'premium' ? 2500 : cost.quality === 'luxury' ? 3500 : 1800;
  const estimatedConstructionCost = buildableAreaSqFt * location.fsi * baseRate;
  
  // Phase-wise Cost Breakdown
  const phaseCosts = {
    foundation: estimatedConstructionCost * 0.15,
    structure: estimatedConstructionCost * 0.30,
    finishing: estimatedConstructionCost * 0.35,
    interiors: estimatedConstructionCost * 0.15,
    approvals: estimatedConstructionCost * 0.05
  };
  const totalCost = estimatedConstructionCost;

  // 3. Core Financing Math
  const P = Number(finance.loanAmount) || 0;
  const R = (Number(finance.interestRate) || 0) / 12 / 100;
  const N = (Number(finance.tenureYears) || 0) * 12;
  const EMI = P > 0 && R > 0 ? (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1) : 0;
  const totalPayment = EMI * N;
  const totalInterest = totalPayment - P;
  
  // Leverage & Risk Calculation
  const ltvRatio = P > 0 && totalCost > 0 ? (P / totalCost) * 100 : 0;
  const interestToPrincipalRatio = P > 0 ? (totalInterest / P) * 100 : 0;

  // 4. Dynamic Executive Summary Engine
  const summary = {
    financialRisk: ltvRatio > 80 ? 'High' : ltvRatio > 50 ? 'Moderate' : 'Low',
    buildFeasibility: isBuildable ? (buildableAreaSqFt / areaSqFt > 0.6 ? 'Strong' : 'Fair') : 'Unviable',
    estTimeline: totalCost > 10000000 ? '24–30 Mos' : totalCost > 5000000 ? '18–24 Mos' : '12–18 Mos',
    complexity: ltvRatio > 75 && buildableAreaSqFt / areaSqFt < 0.5 ? 'High' : 'Low'
  };

  // 5. Actionable Recommendation Engine (Triggered by data conditions)
  const recommendations = [];
  
  if (ltvRatio > 70) {
    recommendations.push("High Leverage Detected: Increasing your down payment by just 10% will substantially reduce the long-term compounding interest burden.");
  }
  if (interestToPrincipalRatio > 50) {
    recommendations.push("Interest Burden Warning: Consider accelerating principal payments in the first 5 years to reduce the massive long-term interest cost.");
  }
  if (geometry.facing === 'West' || geometry.facing === 'South') {
    recommendations.push(`Thermal Planning Required: As a ${geometry.facing}-facing plot, prioritize deep facade shading and locate utility rooms on sun-facing walls to reduce cooling costs.`);
  }
  if (buildableAreaSqFt > 0 && buildableAreaSqFt < 800) {
    recommendations.push("Compact Footprint: Given the restricted ground area, a dedicated stilt floor is strongly recommended to accommodate parking without compromising living space.");
  }

  // 6. Amortization Curve Data Generation
  const amortizationData = [];
  let balance = P;
  for (let year = 1; year <= finance.tenureYears; year++) {
    for (let m = 0; m < 12; m++) {
      balance -= (EMI - (balance * R));
    }
    amortizationData.push({ year: `Yr ${year}`, balance: Math.max(0, balance), equity: P - Math.max(0, balance) });
  }

  return {
    geometry: { l, w, areaSqFt, buildableAreaSqFt, isBuildable, setbacks },
    financial: { totalCost, phaseCosts, EMI, totalInterest, ltvRatio },
    summary,
    recommendations,
    amortizationData
  };
};
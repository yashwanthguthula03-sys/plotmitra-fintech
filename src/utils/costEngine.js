/**
 * Core estimation logic separating Plot Footprint from Total Built-Up Area.
 */

const TIER_RATES = {
  standard: { label: 'Standard Finish', rate: 1600, laborBase: 650 },
  premium: { label: 'Premium Finish', rate: 2400, laborBase: 800 },
  luxury: { label: 'Luxury Finish', rate: 3500, laborBase: 950 }
};

// Generic Regions - No specific city names
const REGION_MULTIPLIERS = {
  metro: { label: 'Metropolitan City', multiplier: 1.15 },
  urban: { label: 'Urban District', multiplier: 1.05 },
  rural: { label: 'Regional / Rural Area', multiplier: 0.95 }
};

const FLOOR_MULTIPLIERS = {
  1: { label: 'Ground Only (G)', factor: 1.0 },
  1.5: { label: 'Ground + Half (G+0.5)', factor: 1.5 },
  2: { label: 'Duplex (G+1)', factor: 2.0 },
  3: { label: 'Triplex (G+2)', factor: 3.0 }
};

export const calculateConstructionCost = (plotArea, buildableFootprint, floors, tier, region) => {
  const safePlotArea = parseFloat(plotArea) || 0;
  const safeFootprint = parseFloat(buildableFootprint) || 0; 
  
  const floorFactor = parseFloat(floors) || 1;
  const totalBuiltUpArea = Math.round(safeFootprint * floorFactor);

  const baseRate = TIER_RATES[tier].rate;
  const regMult = REGION_MULTIPLIERS[region].multiplier;
  
  const effectiveRate = Math.round(baseRate * regMult);
  const totalCost = totalBuiltUpArea * effectiveRate;
  
  // Strict labor rate mapping (Guarantees it stays within 650-950)
  const laborRate = TIER_RATES[tier].laborBase;

  const phases = [
    { name: 'Foundation & Earthwork', pct: 15, cost: totalCost * 0.15, color: 'bg-blue-600' },
    { name: 'RCC Frame & Brickwork', pct: 35, cost: totalCost * 0.35, color: 'bg-indigo-600' },
    { name: 'Plastering & Flooring', pct: 30, cost: totalCost * 0.30, color: 'bg-emerald-600' },
    { name: 'Interiors & MEP', pct: 20, cost: totalCost * 0.20, color: 'bg-purple-600' }
  ];

  const insights = [];
  
  if (floorFactor >= 2) {
    insights.push({ type: 'info', text: `Duplex/Multi-story configuration detected. Foundation costs account for reinforced footings required for G+${floorFactor-1} structural loads.` });
  }

  const footprintEfficiency = safePlotArea > 0 ? Math.round((safeFootprint / safePlotArea) * 100) : 0;
  if (footprintEfficiency > 0 && footprintEfficiency < 60) {
    insights.push({ type: 'warning', text: `Low footprint efficiency (${footprintEfficiency}%). Municipal setbacks are consuming a large portion of the plot. Consider adding a floor to maximize usable space.` });
  }

  return {
    totalBuiltUpArea,
    safeFootprint,
    totalCost,
    effectiveRate,
    laborRate,
    phases,
    insights,
    tierLabel: TIER_RATES[tier].label
  };
};
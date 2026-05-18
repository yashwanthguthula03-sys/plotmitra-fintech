import { REGIONAL_DATA } from './regionalRules';

export const calculateFeasibility = (lengthStr, widthStr, roadWidthStr, facing, locationKey = 'ap_local') => {
  const l = Math.max(0, Number(lengthStr) || 0);
  const w = Math.max(0, Number(widthStr) || 0);
  const roadW = Math.max(0, Number(roadWidthStr) || 0);
  
  const location = REGIONAL_DATA[locationKey] || REGIONAL_DATA['ap_local'];
  const areaSqFt = l * w;
  const areaSqYards = areaSqFt / 9;
  const ratio = w > 0 ? l / w : 0;
  
  // 1. Numeric Confidence Engine (Trust factor)
  let confidenceScore = 92; // Base heuristic confidence
  const confidenceReasons = [];
  
  if (ratio > 2.5 || ratio < 0.4) {
    confidenceScore -= 25;
    confidenceReasons.push("-25: Extreme aspect ratio distorts standard municipal setback heuristics.");
  }
  if (areaSqYards < 80) {
    confidenceScore -= 15;
    confidenceReasons.push("-15: Micro-plots often require special municipal exemptions.");
  }
  if (roadW < 20) {
    confidenceScore -= 10;
    confidenceReasons.push("-10: Narrow road limits strict enforcement predictability.");
  }
  
  if (confidenceScore >= 85) confidenceReasons.push("Optimal: Fits standard municipal prediction models perfectly.");

  // 2. Setbacks & Buildability (Config-Driven)
  const setbacks = location.getSetbacks(roadW, areaSqYards);
  const buildableLength = Math.max(0, l - setbacks.front - setbacks.rear);
  const buildableWidth = Math.max(0, w - (setbacks.side * 2));
  const buildableAreaSqFt = Math.max(0, buildableLength * buildableWidth);
  const isBuildable = buildableAreaSqFt >= location.zoning.minBuildableArea; 
  const groundCoveragePercent = areaSqFt > 0 ? (buildableAreaSqFt / areaSqFt) * 100 : 0;

  // 3. Architectural Fit Simulation
  const fitsCar = setbacks.front >= location.zoning.carFootprint.l && w >= location.zoning.carFootprint.w;
  const fitsStairs = buildableLength > location.zoning.staircaseFootprint.l && buildableWidth > location.zoning.staircaseFootprint.w;
  const fits2BHK = buildableAreaSqFt >= 600;

  // 4. Budgets & Scoring
  const maxBuiltUpArea = areaSqFt * location.fsi;
  const floors = Math.max(1, Math.floor(maxBuiltUpArea / (buildableAreaSqFt || 1)));
  const minBudget = buildableAreaSqFt * floors * location.costMin;
  const maxBudget = buildableAreaSqFt * floors * location.costMax;

  let score = isBuildable ? 50 : 0;
  const breakdown = [];

  if (isBuildable) {
    if (ratio >= 1.2 && ratio <= 2.0) { score += 20; breakdown.push({ label: "Optimal Proportions", points: "+20", type: "pos" }); }
    if (roadW >= 30) { score += 10; breakdown.push({ label: "Wide Road Access", points: "+10", type: "pos" }); }
    if (groundCoveragePercent >= 50) { score += 10; breakdown.push({ label: "Efficient Coverage", points: "+10", type: "pos" }); }
    if (fitsCar) { score += 10; breakdown.push({ label: "Integrated Parking", points: "+10", type: "pos" }); }
  }

  const maxSize = 240;
  const maxDim = Math.max(l, w) || 1;

  return {
    l, w, roadW, facing, location,
    areaSqYards, buildableAreaSqFt, groundCoveragePercent, isBuildable,
    setbacks,
    simulation: { fitsCar, fitsStairs, fits2BHK, carConfig: location.zoning.carFootprint, stairConfig: location.zoning.staircaseFootprint },
    construction: { floors, minBudget, maxBudget },
    feasibility: { score, label: score >= 80 ? "Excellent" : score >= 60 ? "Good" : "Fair", breakdown },
    visual: { width: Math.max((w / maxDim) * maxSize, 40), height: Math.max((l / maxDim) * maxSize, 40), scale: maxSize / maxDim },
    confidence: { score: confidenceScore, reasons: confidenceReasons },
    assumptions: [
      `Cost estimates are indicative. Actuals fluctuate based on material grade and site conditions.`,
      `Setbacks are purely heuristic approximations. Always verify with an authorized civil engineer.`,
      `FSI applied: ${location.fsi}. Strict verification with local authorities is mandatory.`
    ]
  };
};
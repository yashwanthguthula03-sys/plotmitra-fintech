// src/utils/geometry.js

export const calculateGeometryMetrics = (lengthStr, widthStr) => {
  // Safe parsing & constraints
  const l = Math.max(0, Math.min(Number(lengthStr) || 0, 100000));
  const w = Math.max(0, Math.min(Number(widthStr) || 0, 100000));

  const areaSqFt = l * w;
  const perimeterFt = 2 * (l + w);

  // Blueprint bounds calculation (prevents invisible lines)
  const maxSize = 220;
  const maxDimension = Math.max(l, w) || 1;
  const visualWidth = Math.max((l / maxDimension) * maxSize, 16); 
  const visualHeight = Math.max((w / maxDimension) * maxSize, 16);

  return {
    l, w,
    areaSqFt, perimeterFt,
    areaSqYards: areaSqFt / 9,
    areaSqMeters: areaSqFt * 0.092903,
    areaAnkanam: areaSqFt / 72,
    areaGunta: areaSqFt / 1089,
    areaCents: areaSqFt / 435.6,
    areaAcres: areaSqFt / 43560,
    visualWidth, visualHeight,
    // Decision Tool Insights
    fencingCostMin: perimeterFt * 250, // Approx ₹250/ft for basic chainlink
    fencingCostMax: perimeterFt * 450, // Approx ₹450/ft for compound wall
  };
};

export const getPlotSuitability = (sqYards) => {
  if (sqYards === 0) return "Awaiting dimensions...";
  if (sqYards < 60) return "Micro-plot. Suitable for a small shop, kiosk, or ATM setup.";
  if (sqYards < 120) return "Compact size. Ideal for a standard 1BHK or tiny-home.";
  if (sqYards < 200) return "Standard residential. Ideal for a 2BHK independent house or duplex.";
  if (sqYards < 400) return "Spacious plot. Suitable for a premium villa with parking and garden.";
  if (sqYards < 1000) return "Large scale. Suitable for a small apartment complex or commercial space.";
  return "Estate size. Ideal for gated communities or industrial layouts.";
};
// src/utils/units.js
export const LINEAR_UNITS = {
  ft: { id: 'ft', name: 'Linear Feet', toMeters: 0.3048 },
  m: { id: 'm', name: 'Meters', toMeters: 1 },
  yd: { id: 'yd', name: 'Yards', toMeters: 0.9144 },
};

export const AREA_UNITS = {
  sqft: { id: 'sqft', name: 'Square Feet', toSqm: 0.092903 },
  sqm: { id: 'sqm', name: 'Square Meters', toSqm: 1 },
  sqyd: { id: 'sqyd', name: 'Gajams (Sq Yd)', toSqm: 0.836127 },
  cent: { id: 'cent', name: 'Cents', toSqm: 40.468564 },
  ankanam: { id: 'ankanam', name: 'Ankanams', toSqm: 6.27264 },
  gunta: { id: 'gunta', name: 'Guntas', toSqm: 101.17141 },
  acre: { id: 'acre', name: 'Acres', toSqm: 4046.85642 },
};

export const convertLinear = (value, fromUnit, toUnit) => {
  if (!value) return 0;
  const inMeters = value * LINEAR_UNITS[fromUnit].toMeters;
  return inMeters / LINEAR_UNITS[toUnit].toMeters;
};

export const convertArea = (value, fromUnit, toUnit) => {
  if (!value) return 0;
  const inSqm = value * AREA_UNITS[fromUnit].toSqm;
  return inSqm / AREA_UNITS[toUnit].toSqm;
};
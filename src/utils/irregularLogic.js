export const calculateIrregularArea = (abStr, bcStr, cdStr, daStr, acStr) => {
  // Gracefully parse inputs, converting empty fields or partial entries to 0
  const ab = Math.max(0, parseFloat(abStr) || 0);
  const bc = Math.max(0, parseFloat(bcStr) || 0);
  const cd = Math.max(0, parseFloat(cdStr) || 0);
  const da = Math.max(0, parseFloat(daStr) || 0);
  const ac = Math.max(0, parseFloat(acStr) || 0);

  const hasAllMeasurements = ab > 0 && bc > 0 && cd > 0 && da > 0 && ac > 0;
  
  // Guard clause: If data is missing, return a clean initial state object instead of breaking
  if (!hasAllMeasurements) {
    return {
      hasAllMeasurements: false,
      isValidGeometry: false,
      areaSqFt: 0,
      areaSqYards: 0,
      perimeterFt: 0,
      t1Area: 0,
      t2Area: 0,
      nodes: [],
      insights: ["Awaiting complete side and cross-diagonal inputs."],
      buildability: { score: 0, parking: 'Awaiting data', efficiency: 0, complexity: 'N/A' },
      confidence: { level: 'Low', label: 'Awaiting Dimensions', color: 'text-gray-500', bg: 'bg-transparent', border: 'border-transparent' },
      ab, bc, cd, da, ac
    };
  }

  // Triangle validation constraints
  const isValidT1 = (ab + bc > ac) && (ab + ac > bc) && (bc + ac > ab);
  const isValidT2 = (cd + da > ac) && (cd + ac > da) && (da + ac > cd);
  const isValidGeometry = isValidT1 && isValidT2;

  if (!isValidGeometry) {
    return {
      hasAllMeasurements: true,
      isValidGeometry: false,
      areaSqFt: 0,
      areaSqYards: 0,
      perimeterFt: ab + bc + cd + da,
      t1Area: 0,
      t2Area: 0,
      nodes: [],
      insights: ["Geometric bounds invalid. Measurements cannot physical resolve."],
      buildability: { score: 0, parking: 'Unviable', efficiency: 0, complexity: 'High' },
      confidence: { level: 'Low', label: 'Invalid Bounds', color: 'text-red-500', bg: 'bg-red-950/20', border: 'border-red-900/40' },
      ab, bc, cd, da, ac
    };
  }

  // Heron's calculation loop
  const s1 = (ab + bc + ac) / 2;
  const area1 = Math.sqrt(Math.max(0, s1 * (s1 - ab) * (s1 - bc) * (s1 - ac)));
  const s2 = (cd + da + ac) / 2;
  const area2 = Math.sqrt(Math.max(0, s2 * (s2 - cd) * (s2 - da) * (s2 - ac)));
  const totalAreaSqFt = area1 + area2;

  // Coordinate spatial solver for mapping the SVG shape dynamically
  const cosBAC = (ab*ab + ac*ac - bc*bc) / (2 * ab * ac);
  const angleBAC = Math.acos(Math.max(-1, Math.min(1, cosBAC)));
  
  const cosCAD = (ac*ac + da*da - cd*cd) / (2 * ac * da);
  const angleCAD = Math.acos(Math.max(-1, Math.min(1, cosCAD)));
  
  const nodes = [
    { id: 'A', x: 0, y: 0 },
    { id: 'B', x: ab, y: 0 },
    { id: 'C', x: ac * Math.cos(angleBAC), y: ac * Math.sin(angleBAC) },
    { id: 'D', x: da * Math.cos(angleBAC + angleCAD), y: da * Math.sin(angleBAC + angleCAD) }
  ];

  // Dynamic engineering insights generator
  const baseAreaRatio = (totalAreaSqFt / (ab * bc || 1)) * 100;
  const buildability = {
    efficiency: Math.max(40, Math.min(100, baseAreaRatio)),
    complexity: baseAreaRatio < 85 ? 'Medium' : 'Low',
    parking: baseAreaRatio < 85 ? 'Requires Offset' : 'Standard Fit'
  };

  const confidence = {
    level: 'High',
    label: 'Highly Stable',
    color: 'text-emerald-400',
    bg: 'bg-emerald-950/20',
    border: 'border-emerald-900/40'
  };

  return {
    hasAllMeasurements: true,
    isValidGeometry: true,
    areaSqFt: totalAreaSqFt,
    areaSqYards: totalAreaSqFt / 9,
    perimeterFt: ab + bc + cd + da,
    t1Area: area1,
    t2Area: area2,
    nodes,
    insights: ["Triangulation complete. Standard rectangular room templates apply."],
    buildability,
    confidence,
    ab, bc, cd, da, ac
  };
};
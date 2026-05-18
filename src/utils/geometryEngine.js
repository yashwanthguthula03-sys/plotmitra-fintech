/**
 * Core spatial reasoning, true polygon offsetting, and rigorous collision simulation.
 */

// 1. Point-in-Polygon (Ray Casting)
const pointInPolygon = (point, vs) => {
  let x = point.x, y = point.y, inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    let xi = vs[i].x, yi = vs[i].y, xj = vs[j].x, yj = vs[j].y;
    let intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
};

// 2. Line Intersection (For true offsets and collision detection)
const getLineIntersection = (p1, p2, p3, p4) => {
  const denom = (p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y);
  if (denom === 0) return null; // Parallel
  const ua = ((p4.x - p3.x) * (p1.y - p3.y) - (p4.y - p3.y) * (p1.x - p3.x)) / denom;
  const ub = ((p2.x - p1.x) * (p1.y - p3.y) - (p2.y - p1.y) * (p1.x - p3.x)) / denom;
  return { ua, ub, x: p1.x + ua * (p2.x - p1.x), y: p1.y + ua * (p2.y - p1.y) };
};

// 3. True Polygon Edge Collision Check
const polygonsIntersect = (poly1, poly2) => {
  for (let i = 0; i < poly1.length; i++) {
    let p1 = poly1[i], p2 = poly1[(i + 1) % poly1.length];
    for (let j = 0; j < poly2.length; j++) {
      let p3 = poly2[j], p4 = poly2[(j + 1) % poly2.length];
      let intersection = getLineIntersection(p1, p2, p3, p4);
      // If lines intersect strictly within their segments, we have a collision
      if (intersection && intersection.ua > 0.01 && intersection.ua < 0.99 && intersection.ub > 0.01 && intersection.ub < 0.99) {
        return true; 
      }
    }
  }
  return false;
};

export const calculatePlotGeometry = (sides, roadSide) => {
  const a = parseFloat(sides.ab) || 0, b = parseFloat(sides.bc) || 0;
  const c = parseFloat(sides.cd) || 0, d = parseFloat(sides.da) || 0;
  const e = parseFloat(sides.ac) || 0;

  if (a <= 0 || b <= 0 || c <= 0 || d <= 0 || e <= 0) return { status: 'incomplete' };
  if (a + b <= e || a + e <= b || b + e <= a || d + c <= e || d + e <= c || c + e <= d) return { status: 'error' };

  // Total Area
  const s1 = (a + b + e) / 2; const area1 = Math.sqrt(s1 * (s1 - a) * (s1 - b) * (s1 - e));
  const s2 = (d + c + e) / 2; const area2 = Math.sqrt(s2 * (s2 - d) * (s2 - c) * (s2 - e));
  const totalSqFt = area1 + area2;

  // Base Coordinates
  const ptB = { x: a, y: 0 };
  const xC = (a * a + e * e - b * b) / (2 * a);
  const yC = -Math.sqrt(Math.max(0, e * e - xC * xC));
  const ptC = { x: xC, y: yC };
  const angleAC = Math.atan2(yC, xC);
  const angleDAC = Math.acos((d * d + e * e - c * c) / (2 * d * e));
  const ptD = { x: d * Math.cos(angleAC - angleDAC), y: d * Math.sin(angleAC - angleDAC) };
  let pts = [{ x: 0, y: 0 }, ptB, ptC, ptD];

  // Rotate Road to Bottom
  let rotationAngle = 0;
  if (roadSide === 'bc') rotationAngle = -Math.atan2(ptC.y - ptB.y, ptC.x - ptB.x);
  else if (roadSide === 'cd') rotationAngle = -Math.atan2(ptD.y - ptC.y, ptD.x - ptC.x) + Math.PI;
  else if (roadSide === 'da') rotationAngle = -Math.atan2(0 - ptD.y, 0 - ptD.x) + Math.PI;

  const rotate = (p, angle) => ({ x: p.x * Math.cos(angle) - p.y * Math.sin(angle), y: p.x * Math.sin(angle) + p.y * Math.cos(angle) });
  pts = pts.map(p => rotate(p, rotationAngle));

  const frontEdgeIndex = roadSide === 'ab' ? 0 : roadSide === 'bc' ? 1 : roadSide === 'cd' ? 2 : 3;

  // --- TRUE SETBACK ALGORITHM (Parallel Polygon Offset) ---
  // Calculates actual parallel lines and finds their true mathematical intersections
  const offsetEdges = [];
  for (let i = 0; i < 4; i++) {
    const p1 = pts[i], p2 = pts[(i + 1) % 4];
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / len, ny = dx / len; // Inward normal vector
    const offsetDist = (i === frontEdgeIndex) ? 5 : 3; // 5ft front, 3ft sides/rear
    
    offsetEdges.push({
      p1: { x: p1.x + nx * offsetDist, y: p1.y + ny * offsetDist },
      p2: { x: p2.x + nx * offsetDist, y: p2.y + ny * offsetDist }
    });
  }

  const setbackPts = [];
  for (let i = 0; i < 4; i++) {
    const e1 = offsetEdges[(i + 3) % 4]; // Previous edge
    const e2 = offsetEdges[i];           // Current edge
    const intersection = getLineIntersection(e1.p1, e1.p2, e2.p1, e2.p2);
    setbackPts.push(intersection ? { x: intersection.x, y: intersection.y } : pts[i]); 
  }

  const setbackLabels = [];
  for(let i = 0; i < 4; i++) {
    const isFront = (i === frontEdgeIndex);
    setbackLabels.push({
      outerMid: { x: (pts[i].x + pts[(i+1)%4].x)/2, y: (pts[i].y + pts[(i+1)%4].y)/2 },
      innerMid: { x: (setbackPts[i].x + setbackPts[(i+1)%4].x)/2, y: (setbackPts[i].y + setbackPts[(i+1)%4].y)/2 },
      text: isFront ? "5' Front" : "3' Clearance"
    });
  }

  // --- STRICT CONSTRAINT SIMULATION: Parking Envelope ---
  const sp1 = setbackPts[frontEdgeIndex], sp2 = setbackPts[(frontEdgeIndex + 1) % 4];
  const sdx = sp2.x - sp1.x, sdy = sp2.y - sp1.y;
  const slen = Math.sqrt(sdx*sdx + sdy*sdy);
  const ux = sdx/slen, uy = sdy/slen;
  const nx = -uy, ny = ux;

  const parkW = 9, parkD = 18;
  const parkStart = { x: sp1.x + ux * 2, y: sp1.y + uy * 2 }; 
  const parkingPts = [
    parkStart,
    { x: parkStart.x + ux * parkW, y: parkStart.y + uy * parkW },
    { x: parkStart.x + ux * parkW + nx * parkD, y: parkStart.y + uy * parkW + ny * parkD },
    { x: parkStart.x + nx * parkD, y: parkStart.y + ny * parkD }
  ];
  
  // VALIDATION 1: Are all corners inside?
  const pointsInside = parkingPts.every(p => pointInPolygon(p, setbackPts));
  // VALIDATION 2: Do any edges slice through the boundary? (Crucial for skewed plots)
  const edgeCollision = polygonsIntersect(parkingPts, setbackPts);
  
  const carFits = pointsInside && !edgeCollision;

  const parkingEnvelope = {
    pts: parkingPts,
    center: { x: parkStart.x + (ux * parkW)/2 + (nx * parkD)/2, y: parkStart.y + (uy * parkW)/2 + (ny * parkD)/2 },
    fits: carFits
  };

  // True Buildable Area via Shoelace Formula
  let buildableSqFt = 0;
  for (let i = 0, j = setbackPts.length - 1; i < setbackPts.length; j = i++) {
    buildableSqFt += (setbackPts[j].x + setbackPts[i].x) * (setbackPts[j].y - setbackPts[i].y);
  }
  buildableSqFt = Math.abs(buildableSqFt / 2);

  // ViewBox Framing
  const minX = Math.min(...pts.map(p => p.x)); const maxX = Math.max(...pts.map(p => p.x));
  const minY = Math.min(...pts.map(p => p.y)); const maxY = Math.max(...pts.map(p => p.y));
  const baseScale = Math.max(maxX - minX, maxY - minY);
  const pad = baseScale * 0.35; 
  const viewBox = `${minX - pad} ${minY - pad} ${(maxX - minX) + pad*2} ${(maxY - minY) + pad*2}`;

  let roadEdge = { p1: pts[0], p2: pts[1], len: a }; 
  if (roadSide === 'bc') roadEdge = { p1: pts[1], p2: pts[2], len: b };
  if (roadSide === 'cd') roadEdge = { p1: pts[2], p2: pts[3], len: c };
  if (roadSide === 'da') roadEdge = { p1: pts[3], p2: pts[0], len: d };

  return { 
    status: 'valid', totalSqFt, perimeter: a + b + c + d, 
    pts, setbackPts, setbackLabels, parkingEnvelope, buildableSqFt, 
    viewBox, baseScale, roadEdge, rawInputs: { a, b, c, d, e }
  };
};
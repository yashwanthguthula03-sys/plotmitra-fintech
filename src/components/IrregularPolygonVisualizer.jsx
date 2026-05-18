import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// 1. IMPORT THE UNIT ENGINE
import { AREA_UNITS, LINEAR_UNITS, convertArea, convertLinear } from '../utils/units';

export default function IrregularPolygonTool() {
  const [vertices, setVertices] = useState([
    { id: '1', x: 200, y: 150 },
    { id: '2', x: 500, y: 100 },
    { id: '3', x: 600, y: 350 },
    { id: '4', x: 350, y: 500 },
    { id: '5', x: 100, y: 350 }
  ]);
  
  const [draggingId, setDraggingId] = useState(null);
  const svgRef = useRef(null);

  // 2. UNIT STATE
  const [areaUnit, setAreaUnit] = useState('sqft');
  const [linearUnit, setLinearUnit] = useState('ft');

  // --- ADVANCED TOPOLOGY VALIDATION ---
  const checkIntersection = (p1, p2, p3, p4) => {
    const ccw = (A, B, C) => (C.y - A.y) * (B.x - A.x) > (B.y - A.y) * (C.x - A.x);
    return ccw(p1, p3, p4) !== ccw(p2, p3, p4) && ccw(p1, p2, p3) !== ccw(p1, p2, p4);
  };

  const detectSelfIntersection = (pts) => {
    if (pts.length < 4) return false;
    for (let i = 0; i < pts.length; i++) {
      let nextI = (i + 1) % pts.length;
      let p1 = pts[i], p2 = pts[nextI];
      for (let j = i + 2; j < pts.length; j++) {
        let nextJ = (j + 1) % pts.length;
        if (i === 0 && nextJ === 0) continue; 
        let p3 = pts[j], p4 = pts[nextJ];
        if (checkIntersection(p1, p2, p3, p4)) return true;
      }
    }
    return false;
  };

  const isIntersecting = detectSelfIntersection(vertices);
  const isPolygon = vertices.length >= 3;

  // --- MATH ENGINE ---
  const calculateArea = (pts) => {
    if (pts.length < 3 || isIntersecting) return 0;
    let area = 0;
    for (let i = 0; i < pts.length; i++) {
      let j = (i + 1) % pts.length;
      area += pts[i].x * pts[j].y;
      area -= pts[j].x * pts[i].y;
    }
    return Math.abs(area / 2);
  };

  const calculatePerimeter = (pts) => {
    if (pts.length < 2 || isIntersecting) return 0;
    let perimeter = 0;
    for (let i = 0; i < pts.length; i++) {
      let j = (i + 1) % pts.length;
      perimeter += Math.hypot(pts[j].x - pts[i].x, pts[j].y - pts[i].y);
    }
    return perimeter;
  };

  // 3. APPLY REGIONAL CONVERSIONS
  const baseArea = calculateArea(vertices);
  const basePerimeter = calculatePerimeter(vertices);
  const displayArea = convertArea(baseArea, 'sqft', areaUnit);
  const displayPerimeter = convertLinear(basePerimeter, 'ft', linearUnit);

  // Precision Formatter
  const formatNum = (num, unitId) => {
    if (!num || Number.isNaN(num)) return '0';
    const precision = ['acre', 'cent', 'gunta'].includes(unitId) ? 3 : 2;
    return Number(num).toLocaleString('en-IN', { maximumFractionDigits: precision });
  };

  // --- EVENT HANDLERS ---
  const getCanvasCoords = (e) => {
    const CTM = svgRef.current.getScreenCTM();
    return { x: (e.clientX - CTM.e) / CTM.a, y: (e.clientY - CTM.f) / CTM.d };
  };

  const handlePointerDown = (id, e) => {
    e.stopPropagation();
    if (e.button === 2 || e.type === 'contextmenu') {
      e.preventDefault();
      setVertices(vertices.filter(v => v.id !== id));
    } else {
      setDraggingId(id);
    }
  };

  const handlePointerMove = (e) => {
    if (!draggingId) return;
    const { x, y } = getCanvasCoords(e);
    setVertices(vertices.map(v => v.id === draggingId ? { ...v, x, y } : v));
  };

  const handlePointerUp = () => setDraggingId(null);
  const handleSvgClick = (e) => {
    if (draggingId) return;
    const { x, y } = getCanvasCoords(e);
    setVertices([...vertices, { id: Date.now().toString(), x, y }]);
  };

  const pointsString = vertices.map(v => `${v.x},${v.y}`).join(' ');

  // UI Colors
  const strokeColor = isIntersecting ? '#ef4444' : '#22d3ee';
  const glowColor = isIntersecting ? 'url(#redGlow)' : 'url(#cyanGlow)';
  const fillColor = isIntersecting ? 'rgba(239, 68, 68, 0.05)' : 'rgba(34, 211, 238, 0.05)';

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', background: '#020611', padding: '2rem', fontFamily: 'system-ui, sans-serif', userSelect: 'none' }}>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 80% 50%, rgba(34, 211, 238, 0.05) 0%, transparent 60%)' }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1600px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'stretch' }}>
        
        {/* ================= LEFT COLUMN: HUD & METRICS ================= */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ flex: '1 1 400px', maxWidth: '450px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {/* Header Card */}
          <div style={{ background: 'linear-gradient(145deg, rgba(8,18,33,0.9) 0%, rgba(3,8,18,0.9) 100%)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '2rem', padding: '2rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '999px', background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)', marginBottom: '1rem' }}>
              <p style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#22d3ee', margin: 0 }}>Pro Engine</p>
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', lineHeight: '1.1', margin: '0 0 1rem 0' }}>Irregular <span style={{ color: '#22d3ee' }}>Plot.</span></h1>
            <p style={{ fontSize: '0.875rem', color: '#9ca3af', lineHeight: '1.6', margin: '0 0 1.5rem 0' }}>Map complex terrain boundaries. Powered by the Shoelace Theorem for exact area extraction.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 8px #22d3ee' }} />
                <span style={{ fontSize: '11px', color: '#d1d5db', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Left Click = Add Vertex</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 8px #22d3ee' }} />
                <span style={{ fontSize: '11px', color: '#d1d5db', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Drag Nodes = Reshape</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 12px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '12px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 8px #ef4444' }} />
                <span style={{ fontSize: '11px', color: '#d1d5db', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Right Click = Delete</span>
              </div>
            </div>

            <button 
              onClick={() => setVertices([])}
              style={{ width: '100%', padding: '16px 24px', borderRadius: '16px', background: 'rgba(34, 211, 238, 0.05)', border: '1px solid rgba(34, 211, 238, 0.3)', color: '#22d3ee', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.15em', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 0 15px rgba(34, 211, 238, 0.1)' }}
              onMouseEnter={(e) => { e.target.style.background = 'rgba(34, 211, 238, 0.15)'; e.target.style.boxShadow = '0 0 25px rgba(34, 211, 238, 0.2)'; }}
              onMouseLeave={(e) => { e.target.style.background = 'rgba(34, 211, 238, 0.05)'; e.target.style.boxShadow = '0 0 15px rgba(34, 211, 238, 0.1)'; }}
              onMouseDown={(e) => { e.target.style.transform = 'scale(0.98)'; }}
              onMouseUp={(e) => { e.target.style.transform = 'scale(1)'; }}
            >
              Clear Canvas Data
            </button>
          </div>

          {/* Results Card 1: Area (WITH DROPDOWN) */}
          <div style={{ background: 'linear-gradient(145deg, #081221 0%, #030812 100%)', border: `1px solid ${isIntersecting ? 'rgba(239, 68, 68, 0.3)' : 'rgba(34, 211, 238, 0.15)'}`, borderRadius: '2rem', padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: isIntersecting ? '#ef4444' : '#22d3ee' }} />
            <p style={{ fontSize: '0.875rem', color: '#9ca3af', margin: '0 0 0.5rem 0' }}>Total Land Area</p>
            <p style={{ fontSize: '14px', fontFamily: 'monospace', fontWeight: 'bold', color: '#22d3ee', letterSpacing: '0.2em', margin: 0 }}>A = ½ |Σ(xᵢyᵢ₊₁ - xᵢ₊₁yᵢ)|</p>
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p style={{ fontSize: '3rem', fontWeight: 'bold', color: isIntersecting ? '#ef4444' : 'white', margin: '0', letterSpacing: '-0.02em', overflow: 'hidden', textOverflow: 'ellipsis' }} title={formatNum(displayArea, areaUnit)}>
                {isIntersecting ? 'INVALID' : formatNum(displayArea, areaUnit)}
              </p>
              {/* THE CUSTOM SELECTOR */}
              <select 
                value={areaUnit} 
                onChange={(e) => setAreaUnit(e.target.value)}
                style={{
                  width: '100%', background: 'rgba(34, 211, 238, 0.05)', color: isIntersecting ? '#ef4444' : '#22d3ee', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em',
                  border: `1px solid ${isIntersecting ? 'rgba(239, 68, 68, 0.3)' : 'rgba(34, 211, 238, 0.2)'}`, borderRadius: '12px', padding: '10px 12px', outline: 'none', cursor: 'pointer', appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${isIntersecting ? '%23ef4444' : '%2322d3ee'}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '12px', transition: 'all 0.2s ease'
                }}
              >
                {Object.values(AREA_UNITS).map(u => <option key={u.id} value={u.id} style={{ background: '#071520', color: 'white' }}>{u.name}</option>)}
              </select>
            </div>
          </div>

          {/* Results Card 2: Perimeter (WITH DROPDOWN) */}
          <div style={{ background: 'linear-gradient(145deg, #081221 0%, #030812 100%)', border: `1px solid ${isIntersecting ? 'rgba(239, 68, 68, 0.3)' : 'rgba(34, 211, 238, 0.15)'}`, borderRadius: '2rem', padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: isIntersecting ? 'rgba(239, 68, 68, 0.6)' : 'rgba(34, 211, 238, 0.3)' }} />
            <p style={{ fontSize: '0.875rem', color: '#9ca3af', margin: '0 0 0.5rem 0' }}>Boundary Perimeter</p>
            <p style={{ fontSize: '14px', fontFamily: 'monospace', fontWeight: 'bold', color: '#22d3ee', letterSpacing: '0.2em', margin: 0 }}>P = Σ√(Δx² + Δy²)</p>
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p style={{ fontSize: '3rem', fontWeight: 'bold', color: isIntersecting ? '#ef4444' : 'white', margin: '0', letterSpacing: '-0.02em', overflow: 'hidden', textOverflow: 'ellipsis' }} title={formatNum(displayPerimeter, linearUnit)}>
                {isIntersecting ? 'INVALID' : formatNum(displayPerimeter, linearUnit)}
              </p>
               {/* THE CUSTOM SELECTOR */}
               <select 
                value={linearUnit} 
                onChange={(e) => setLinearUnit(e.target.value)}
                style={{
                  width: '100%', background: 'rgba(34, 211, 238, 0.05)', color: isIntersecting ? '#ef4444' : '#22d3ee', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em',
                  border: `1px solid ${isIntersecting ? 'rgba(239, 68, 68, 0.3)' : 'rgba(34, 211, 238, 0.2)'}`, borderRadius: '12px', padding: '10px 12px', outline: 'none', cursor: 'pointer', appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${isIntersecting ? '%23ef4444' : '%2322d3ee'}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '12px', transition: 'all 0.2s ease'
                }}
              >
                {Object.values(LINEAR_UNITS).map(u => <option key={u.id} value={u.id} style={{ background: '#071520', color: 'white' }}>{u.name}</option>)}
              </select>
            </div>
          </div>

        </motion.div>

        {/* ================= RIGHT COLUMN: INTERACTIVE CANVAS ================= */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ flex: '999 1 600px', minWidth: '320px', minHeight: '600px', position: 'relative', borderRadius: '2rem', background: '#030a14', border: '1px solid rgba(34, 211, 238, 0.2)', boxShadow: 'inset 0 0 80px rgba(0,0,0,0.8), 0 25px 50px -12px rgba(0,0,0,0.5)', cursor: 'crosshair', overflow: 'hidden' }}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onContextMenu={(e) => e.preventDefault()}
        >
          <svg ref={svgRef} width="100%" height="100%" onPointerDown={handleSvgClick} style={{ display: 'block', touchAction: 'none' }}>
            <defs>
              <radialGradient id="fadeMask" cx="50%" cy="50%" r="50%">
                <stop offset="60%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
              <mask id="gridMask"><rect width="100%" height="100%" fill="url(#fadeMask)" /></mask>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <rect width="50" height="50" fill="none" />
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(34, 211, 238, 0.05)" strokeWidth="1" />
              </pattern>
              <filter id="cyanGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" result="blur1" />
                <feGaussianBlur stdDeviation="15" result="blur2" />
                <feMerge><feMergeNode in="blur2" /><feMergeNode in="blur1" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="redGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" result="blur1" />
                <feGaussianBlur stdDeviation="15" result="blur2" />
                <feMerge><feMergeNode in="blur2" /><feMergeNode in="blur1" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            
            <rect width="100%" height="100%" fill="url(#grid)" mask="url(#gridMask)" />

            <AnimatePresence>
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                
                {isPolygon && (
                  <polygon points={pointsString} fill={fillColor} stroke={strokeColor} strokeWidth="2" strokeLinejoin="round" filter={glowColor} style={{ pointerEvents: 'none', transition: 'all 0.3s' }} />
                )}

                {!isPolygon && vertices.length === 2 && (
                  <line x1={vertices[0].x} y1={vertices[0].y} x2={vertices[1].x} y2={vertices[1].y} stroke={strokeColor} strokeWidth="2" filter={glowColor} style={{ pointerEvents: 'none' }} />
                )}

                {vertices.map((v, i) => {
                  const nextV = vertices[(i + 1) % vertices.length];
                  if (!isPolygon && i === vertices.length - 1) return null; 
                  
                  const midX = (v.x + nextV.x) / 2;
                  const midY = (v.y + nextV.y) / 2;
                  const dist = Math.hypot(nextV.x - v.x, nextV.y - v.y);
                  
                  return (
                    <g key={`edge-${i}`} style={{ pointerEvents: 'none' }}>
                      <rect x={midX - 30} y={midY - 12} width="60" height="24" rx="12" fill="#030812" stroke={isIntersecting ? 'rgba(239,68,68,0.5)' : 'rgba(34, 211, 238, 0.3)'} style={{ transition: 'all 0.3s' }} />
                      <text x={midX} y={midY + 3} textAnchor="middle" fill={strokeColor} fontSize="11" style={{ fontFamily: 'monospace', fontWeight: 'bold', transition: 'all 0.3s' }}>
                        {dist.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {vertices.map((v, i) => (
                  <g key={v.id}>
                    <circle cx={v.x} cy={v.y} r="16" fill={fillColor} style={{ pointerEvents: 'none', transition: 'all 0.3s' }} />
                    <circle 
                      cx={v.x} cy={v.y} r="6" fill="#030812" stroke={strokeColor} strokeWidth="3" 
                      style={{ cursor: draggingId === v.id ? 'grabbing' : 'grab', transformOrigin: 'center', transition: 'all 0.2s' }}
                      onPointerDown={(e) => handlePointerDown(v.id, e)}
                      onContextMenu={(e) => e.preventDefault()}
                      onMouseEnter={(e) => { e.target.style.fill = 'white'; e.target.style.transform = 'scale(1.5)'; }}
                      onMouseLeave={(e) => { if(draggingId !== v.id) { e.target.style.fill = '#030812'; e.target.style.transform = 'scale(1)'; } }}
                    />
                    <text x={v.x} y={v.y - 20} textAnchor="middle" fill="white" fontSize="12" style={{ fontFamily: 'monospace', pointerEvents: 'none', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                      P{i + 1}
                    </text>
                  </g>
                ))}
              </motion.g>
            </AnimatePresence>
          </svg>

          {isIntersecting && (
             <div style={{ position: 'absolute', top: '2rem', left: '50%', transform: 'translateX(-50%)', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', padding: '12px 24px', borderRadius: '999px', pointerEvents: 'none', boxShadow: '0 0 20px rgba(239, 68, 68, 0.3)', backdropFilter: 'blur(10px)' }}>
               <p style={{ fontFamily: 'monospace', color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '12px', margin: 0, fontWeight: 'bold' }}>
                 ⚠️ Invalid Topology: Edges cannot cross
               </p>
             </div>
          )}

          {!isPolygon && (
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none' }}>
               <motion.div animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ repeat: Infinity, duration: 2 }} style={{ width: '60px', height: '60px', border: '2px dashed rgba(34, 211, 238, 0.3)', borderRadius: '50%', marginBottom: '1rem' }} />
               <p style={{ fontFamily: 'monospace', color: 'rgba(34, 211, 238, 0.5)', textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '12px', margin: 0 }}>Plot 3 points to initiate geometry</p>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GEOMETRY_CONFIG } from '../utils/geometry';
import { AREA_UNITS, LINEAR_UNITS, convertArea, convertLinear } from '../utils/units';

export default function PlotVisualizer({ tool, dimensions, isCalculated }) {
  const config = GEOMETRY_CONFIG[tool];

  const [areaUnit, setAreaUnit] = useState('sqft');
  const [linearUnit, setLinearUnit] = useState('ft');

  const mathParams = {};
  if (isCalculated) {
    config.inputs.forEach(input => mathParams[input.key] = Number(dimensions[input.key]));
  }

  // Strict Validation Rules
  let isValid = isCalculated && config.inputs.every(input => Number(dimensions[input.key]) > 0);
  let hasError = false;
  let errorType = '';

  if (isValid && tool === 'lshape') {
    if (mathParams.leg1 >= mathParams.width) {
      isValid = false; hasError = true; errorType = 'width-error';
    } else if (mathParams.leg2 >= mathParams.length) {
      isValid = false; hasError = true; errorType = 'height-error';
    }
  }

  const baseResults = isValid ? config.calculate(mathParams) : { area: 0, perimeter: 0, areaFormula: '', periFormula: '' };
  const displayArea = convertArea(baseResults.area, 'sqft', areaUnit);
  const displayPerimeter = convertLinear(baseResults.perimeter, 'ft', linearUnit);

  const formatNum = (num, unitId) => {
    if (!num || Number.isNaN(num)) return '0';
    const precision = ['acre', 'cent', 'gunta'].includes(unitId) ? 3 : 2;
    return Number(num).toLocaleString('en-IN', { maximumFractionDigits: precision });
  };

  const maxSize = 180; 
  let drawW = 0, drawH = 0, drawA = 0, drawB = 0, drawL1 = 0, drawL2 = 0;

  if (isValid) {
    if (tool === 'rectangle' || tool === 'triangle') {
      const w = mathParams.width || mathParams.base;
      const scale = maxSize / Math.max(w, mathParams.height);
      drawW = w * scale; drawH = mathParams.height * scale;
    } else if (tool === 'square' || tool === 'circle') {
      drawW = maxSize; drawH = maxSize;
    } else if (tool === 'trapezoid') {
      const scale = maxSize / Math.max(mathParams.baseA, mathParams.baseB, mathParams.height);
      drawA = mathParams.baseA * scale; drawB = mathParams.baseB * scale; drawH = mathParams.height * scale;
    } else if (tool === 'lshape') {
      const scale = maxSize / Math.max(mathParams.width, mathParams.length);
      drawW = mathParams.width * scale; drawH = mathParams.length * scale;
      drawL1 = mathParams.leg1 * scale; drawL2 = mathParams.leg2 * scale;
    }
  }

  const cx = 250; const cy = 225; 

  const getShapeSVG = () => {
    if (!isValid) return null;
    const anim = { duration: 0.8, type: 'spring', bounce: 0.2 };
    const shapeStyles = { fill: "url(#shapeGradient)", stroke: "#22d3ee", strokeWidth: "3", filter: "url(#cyanGlow)" };

    switch (tool) {
      case 'rectangle':
      case 'square':
        return (
          <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={anim}>
            <motion.rect animate={{ width: drawW, height: drawH, x: cx - drawW / 2, y: cy - drawH / 2 }} transition={anim} rx="16" {...shapeStyles} />
            <motion.line animate={{ x1: cx - drawW/2, y1: cy - drawH/2 - 20, x2: cx + drawW/2, y2: cy - drawH/2 - 20 }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: cx, y: cy - drawH/2 - 32 }} transition={anim} fill="#22d3ee" fontSize="14" textAnchor="middle" style={{ fontFamily: 'monospace' }}>{mathParams.width} ft</motion.text>
            <motion.line animate={{ x1: cx + drawW/2 + 20, y1: cy - drawH/2, x2: cx + drawW/2 + 20, y2: cy + drawH/2 }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: cx + drawW/2 + 32, y: cy }} transition={anim} fill="#22d3ee" fontSize="14" dominantBaseline="middle" style={{ fontFamily: 'monospace' }} transform={`rotate(90 ${cx + drawW/2 + 32} ${cy})`}>{mathParams.height || mathParams.width} ft</motion.text>
          </motion.g>
        );
      case 'triangle':
        return (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={anim}>
            <motion.polygon animate={{ points: `${cx},${cy - drawH/2} ${cx - drawW/2},${cy + drawH/2} ${cx + drawW/2},${cy + drawH/2}` }} transition={anim} strokeLinejoin="round" {...shapeStyles} />
            <motion.line animate={{ x1: cx - drawW/2, y1: cy + drawH/2 + 20, x2: cx + drawW/2, y2: cy + drawH/2 + 20 }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: cx, y: cy + drawH/2 + 36 }} transition={anim} fill="#22d3ee" fontSize="14" textAnchor="middle" style={{ fontFamily: 'monospace' }}>{mathParams.base} ft</motion.text>
            <motion.line animate={{ x1: cx, y1: cy - drawH/2, x2: cx, y2: cy + drawH/2 }} transition={anim} stroke="#06b6d4" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
            <motion.text animate={{ x: cx + 10, y: cy }} transition={anim} fill="#22d3ee" fontSize="14" dominantBaseline="middle" style={{ fontFamily: 'monospace' }}>{mathParams.height} ft</motion.text>
          </motion.g>
        );
      case 'trapezoid':
        return (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={anim}>
            <motion.polygon animate={{ points: `${cx - drawA/2},${cy - drawH/2} ${cx + drawA/2},${cy - drawH/2} ${cx + drawB/2},${cy + drawH/2} ${cx - drawB/2},${cy + drawH/2}` }} transition={anim} strokeLinejoin="round" {...shapeStyles} />
            <motion.line animate={{ x1: cx - drawA/2, y1: cy - drawH/2 - 20, x2: cx + drawA/2, y2: cy - drawH/2 - 20 }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: cx, y: cy - drawH/2 - 32 }} transition={anim} fill="#22d3ee" fontSize="14" textAnchor="middle" style={{ fontFamily: 'monospace' }}>a = {mathParams.baseA} ft</motion.text>
            <motion.line animate={{ x1: cx - drawB/2, y1: cy + drawH/2 + 20, x2: cx + drawB/2, y2: cy + drawH/2 + 20 }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: cx, y: cy + drawH/2 + 36 }} transition={anim} fill="#22d3ee" fontSize="14" textAnchor="middle" style={{ fontFamily: 'monospace' }}>b = {mathParams.baseB} ft</motion.text>
            <motion.line animate={{ x1: cx, y1: cy - drawH/2, x2: cx, y2: cy + drawH/2 }} transition={anim} stroke="#06b6d4" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
            <motion.text animate={{ x: cx + 10, y: cy }} transition={anim} fill="#22d3ee" fontSize="14" dominantBaseline="middle" style={{ fontFamily: 'monospace' }}>h = {mathParams.height} ft</motion.text>
          </motion.g>
        );
      case 'lshape':
        const LLeft = cx - drawW/2; const LRight = cx + drawW/2;
        const LTop = cy - drawH/2; const LBot = cy + drawH/2;
        const InnerX = LLeft + drawL1; const InnerY = LBot - drawL2;
        return (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={anim}>
            <motion.polygon points={`${LLeft},${LTop} ${LLeft},${LBot} ${LRight},${LBot} ${LRight},${InnerY} ${InnerX},${InnerY} ${InnerX},${LTop}`} strokeLinejoin="round" {...shapeStyles} />
            <motion.line animate={{ x1: LLeft, y1: LBot + 20, x2: LRight, y2: LBot + 20 }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: cx, y: LBot + 36 }} transition={anim} fill="#22d3ee" fontSize="14" textAnchor="middle" style={{ fontFamily: 'monospace' }}>{mathParams.width} ft</motion.text>
            <motion.line animate={{ x1: LLeft - 20, y1: LTop, x2: LLeft - 20, y2: LBot }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: LLeft - 32, y: cy }} transition={anim} fill="#22d3ee" fontSize="14" dominantBaseline="middle" style={{ fontFamily: 'monospace' }} transform={`rotate(-90 ${LLeft - 32} ${cy})`}>{mathParams.length} ft</motion.text>
            <motion.line animate={{ x1: LLeft, y1: LTop - 15, x2: InnerX, y2: LTop - 15 }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: LLeft + drawL1/2, y: LTop - 25 }} transition={anim} fill="#22d3ee" fontSize="12" textAnchor="middle" style={{ fontFamily: 'monospace' }}>w₁={mathParams.leg1}</motion.text>
            <motion.line animate={{ x1: LRight + 15, y1: InnerY, x2: LRight + 15, y2: LBot }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: LRight + 25, y: LBot - drawL2/2 }} transition={anim} fill="#22d3ee" fontSize="12" dominantBaseline="middle" style={{ fontFamily: 'monospace' }}>h₂={mathParams.leg2}</motion.text>
          </motion.g>
        );
      case 'circle':
        return (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={anim}>
            <motion.circle animate={{ cx: cx, cy: cy, r: drawW / 2 }} transition={anim} {...shapeStyles} />
            <motion.line animate={{ x1: cx, y1: cy, x2: cx + drawW / 2, y2: cy }} transition={anim} stroke="#06b6d4" strokeWidth="2" markerStart="url(#dot)" markerEnd="url(#arrow)" opacity="0.8" />
            <motion.text animate={{ x: cx + drawW / 4, y: cy - 12 }} transition={anim} fill="#22d3ee" fontSize="14" textAnchor="middle" style={{ fontFamily: 'monospace' }}>r = {mathParams.radius} ft</motion.text>
          </motion.g>
        );
      default: return null;
    }
  };

  const renderEducationalError = () => {
    const isWidthError = errorType === 'width-error';
    return (
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <path d="M 160,100 L 160,300 L 340,300 L 340,200 L 250,200 L 250,100 Z" fill="transparent" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 4" />
        {isWidthError ? (
          <>
            <rect x="150" y="65" width="200" height="45" fill="rgba(239,68,68,0.05)" rx="6" />
            <line x1="160" y1="85" x2="340" y2="85" stroke="#ef4444" strokeWidth="2" markerStart="url(#errArrow)" markerEnd="url(#errArrow)" />
            <text x="250" y="110" textAnchor="middle" fill="#ef4444" fontSize="12" style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>Top Arm must be LESS than Bottom Width</text>
          </>
        ) : (
          <>
            <rect x="345" y="90" width="140" height="220" fill="rgba(239,68,68,0.05)" rx="6" />
            <line x1="370" y1="200" x2="370" y2="300" stroke="#ef4444" strokeWidth="2" markerStart="url(#errArrow)" markerEnd="url(#errArrow)" />
            <text x="440" y="255" textAnchor="middle" fill="#ef4444" fontSize="12" style={{ fontFamily: 'monospace', fontWeight: 'bold' }} transform={`rotate(90 440 255)`}>Right Arm must be LESS than Left Height</text>
          </>
        )}
      </motion.g>
    );
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* HEADER CARD */}
      <div style={{
        background: 'linear-gradient(145deg, #081221 0%, #030812 100%)',
        border: '1px solid rgba(34, 211, 238, 0.15)',
        borderRadius: '2rem',
        padding: '1.5rem 2rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#06b6d4', margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>Rendering Output</p>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
          {isValid ? config.name : hasError ? 'Configuration Error' : 'Awaiting Parameters'}
        </h2>
      </div>

      {/* SVG CANVAS */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '2rem',
        background: '#030a14',
        border: '1px solid rgba(34, 211, 238, 0.2)',
        boxShadow: 'inset 0 0 80px rgba(0,0,0,0.8), 0 10px 30px rgba(0,0,0,0.5)'
      }}>
        <svg width="100%" height="auto" viewBox="0 0 500 450" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', display: 'block' }}>
          <defs>
            <radialGradient id="fadeMask" cx="50%" cy="50%" r="50%">
              <stop offset="50%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="gridMask"><rect width="100%" height="100%" fill="url(#fadeMask)" /></mask>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="none" />
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(34,211,238,0.06)" strokeWidth="1" />
            </pattern>
            <linearGradient id="shapeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.15)" />
              <stop offset="100%" stopColor="rgba(34,211,238,0.02)" />
            </linearGradient>
            <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 2 L 10 5 L 0 8 z" fill="#06b6d4" /></marker>
            <marker id="errArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 2 L 10 5 L 0 8 z" fill="#ef4444" /></marker>
            <marker id="dot" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4"><circle cx="5" cy="5" r="5" fill="#06b6d4" /></marker>
          </defs>
          
          <rect width="100%" height="100%" fill="url(#grid)" mask="url(#gridMask)" />

          <AnimatePresence mode="wait">
            {!isCalculated && (
              <motion.text key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} x="250" y="225" textAnchor="middle" fill="#06b6d4" fontSize="16" style={{ fontFamily: 'monospace', opacity: 0.4, letterSpacing: '0.2em' }}>[ Geometry Engine Idle ]</motion.text>
            )}
            {hasError && renderEducationalError()}
            {isValid && <motion.g key={tool}>{getShapeSVG()}</motion.g>}
          </AnimatePresence>
        </svg>
      </div>

      {/* DYNAMIC RESULTS CARDS */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
        
        {/* AREA CARD */}
        <div style={{
          flex: '1 1 280px',
          background: 'linear-gradient(145deg, #081221 0%, #030812 100%)',
          border: '1px solid rgba(34, 211, 238, 0.15)',
          borderRadius: '2rem',
          padding: '2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#22d3ee' }} />
          <div>
            <p style={{ fontSize: '0.875rem', color: '#9ca3af', margin: '0 0 0.5rem 0' }}>Calculated Area</p>
            {/* The Clear, Premium Formula Display */}
            <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#67e8f9', letterSpacing: '0.15em', margin: 0, opacity: 0.9 }}>
              {isValid ? baseResults.areaFormula : '...'}
            </p>
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white', margin: '0 0 0.5rem 0', letterSpacing: '-0.02em', overflow: 'hidden', textOverflow: 'ellipsis' }} title={formatNum(displayArea, areaUnit)}>
              {isValid ? formatNum(displayArea, areaUnit) : '0'}
            </p>
            <select 
              value={areaUnit} 
              onChange={(e) => setAreaUnit(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(34, 211, 238, 0.05)',
                color: '#22d3ee',
                fontSize: '11px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                border: '1px solid rgba(34, 211, 238, 0.2)',
                borderRadius: '12px',
                padding: '10px 12px',
                outline: 'none',
                cursor: 'pointer',
                appearance: 'none', // Hides default browser arrow
                backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2322d3ee' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
                backgroundSize: '12px'
              }}
            >
              {Object.values(AREA_UNITS).map(u => <option key={u.id} value={u.id} style={{ background: '#071520', color: 'white' }}>{u.name}</option>)}
            </select>
          </div>
        </div>

        {/* PERIMETER CARD */}
        <div style={{
          flex: '1 1 280px',
          background: 'linear-gradient(145deg, #081221 0%, #030812 100%)',
          border: '1px solid rgba(34, 211, 238, 0.15)',
          borderRadius: '2rem',
          padding: '2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'rgba(34, 211, 238, 0.3)' }} />
          <div>
            <p style={{ fontSize: '0.875rem', color: '#9ca3af', margin: '0 0 0.5rem 0' }}>Perimeter / Boundary</p>
            {/* The Clear, Premium Formula Display */}
            <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#67e8f9', letterSpacing: '0.15em', margin: 0, opacity: 0.9 }}>
              {isValid ? baseResults.periFormula : '...'}
            </p>
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white', margin: '0 0 0.5rem 0', letterSpacing: '-0.02em', overflow: 'hidden', textOverflow: 'ellipsis' }} title={formatNum(displayPerimeter, linearUnit)}>
              {isValid ? formatNum(displayPerimeter, linearUnit) : '0'}
            </p>
            <select 
              value={linearUnit} 
              onChange={(e) => setLinearUnit(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(34, 211, 238, 0.05)',
                color: '#22d3ee',
                fontSize: '11px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                border: '1px solid rgba(34, 211, 238, 0.2)',
                borderRadius: '12px',
                padding: '10px 12px',
                outline: 'none',
                cursor: 'pointer',
                appearance: 'none', // Hides default browser arrow
                backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2322d3ee' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
                backgroundSize: '12px'
              }}
            >
              {Object.values(LINEAR_UNITS).map(u => <option key={u.id} value={u.id} style={{ background: '#071520', color: 'white' }}>{u.name}</option>)}
            </select>
          </div>
        </div>

      </div>
    </div>
  );
}
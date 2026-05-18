import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

// =========================================================================
// 1. INLINED MATHEMATICAL LOGIC ENGINE (Bypasses external files)
// =========================================================================
const calculateIrregularAreaLocal = (abStr, bcStr, cdStr, daStr, acStr) => {
  const ab = Math.max(0, parseFloat(abStr) || 0);
  const bc = Math.max(0, parseFloat(bcStr) || 0);
  const cd = Math.max(0, parseFloat(cdStr) || 0);
  const da = Math.max(0, parseFloat(daStr) || 0);
  const ac = Math.max(0, parseFloat(acStr) || 0);

  const hasAllMeasurements = ab > 0 && bc > 0 && cd > 0 && da > 0 && ac > 0;
  
  if (!hasAllMeasurements) {
    return {
      hasAllMeasurements: false,
      isValidGeometry: false,
      areaSqFt: 0, areaSqYards: 0, perimeterFt: 0, t1Area: 0, t2Area: 0, nodes: [],
      insights: ["Awaiting complete boundary segments and cross-diagonal values."],
      buildability: { efficiency: 0, complexity: 'N/A', parking: 'N/A' },
      confidence: { label: 'Awaiting Data', color: 'text-gray-500', bg: 'bg-transparent', border: 'border-transparent' }
    };
  }

  const isValidT1 = (ab + bc > ac) && (ab + ac > bc) && (bc + ac > ab);
  const isValidT2 = (cd + da > ac) && (cd + ac > da) && (da + ac > cd);
  const isValidGeometry = isValidT1 && isValidT2;

  if (!isValidGeometry) {
    return {
      hasAllMeasurements: true,
      isValidGeometry: false,
      areaSqFt: 0, areaSqYards: 0, perimeterFt: ab + bc + cd + da, t1Area: 0, t2Area: 0, nodes: [],
      insights: ["Dimensions violate triangle rules. The cross-diagonal cannot physically connect these sides."],
      buildability: { efficiency: 0, complexity: 'Unviable', parking: 'Impossible' },
      confidence: { label: 'Invalid Bounds', color: 'text-red-400', bg: 'bg-red-950/20', border: 'border-red-900/40' }
    };
  }

  // Triangulated area calculation
  const s1 = (ab + bc + ac) / 2;
  const area1 = Math.sqrt(Math.max(0, s1 * (s1 - ab) * (s1 - bc) * (s1 - ac)));
  const s2 = (cd + da + ac) / 2;
  const area2 = Math.sqrt(Math.max(0, s2 * (s2 - cd) * (s2 - da) * (s2 - ac)));
  const totalAreaSqFt = area1 + area2;

  // Spatial node mapping
  const cosBAC = (ab*ab + ac*ac - bc*bc) / (2 * ab * ac);
  const angleBAC = Math.acos(Math.max(-1, Math.min(1, cosBAC)));
  const cosCAD = (ac*ac + da*da - cd*cd) / (2 * ac * da);
  const angleCAD = Math.acos(Math.max(-1, Math.min(1, cosCAD)));
  
  const nodes = [
    { id: 'A', x: 0, y: 100 },
    { id: 'B', x: ab * 2, y: 100 },
    { id: 'C', x: ac * 2 * Math.cos(angleBAC), y: 100 - (ac * 2 * Math.sin(angleBAC)) },
    { id: 'D', x: da * 2 * Math.cos(angleBAC + angleCAD), y: 100 - (da * 2 * Math.sin(angleBAC + angleCAD)) }
  ];

  const idealArea = ((ab + cd) / 2) * ((bc + da) / 2);
  const efficiency = Math.max(40, Math.min(100, (totalAreaSqFt / (idealArea || 1)) * 100));

  return {
    hasAllMeasurements: true,
    isValidGeometry: true,
    areaSqFt: totalAreaSqFt,
    areaSqYards: totalAreaSqFt / 9,
    perimeterFt: ab + bc + cd + da,
    t1Area: area1, t2Area: area2,
    nodes, ab, bc, cd, da, ac,
    insights: ["Triangulation matched successfully. Custom setbacks required on skewed margins."],
    buildability: { efficiency, complexity: efficiency < 85 ? 'Medium' : 'Low', parking: efficiency < 85 ? 'Requires Offset' : 'Standard Fit' },
    confidence: { label: 'Highly Stable', color: 'text-emerald-400', bg: 'bg-emerald-950/20', border: 'border-emerald-900/40' }
  };
};

// =========================================================================
// 2. INLINED INTERACTIVE INPUT MODULE (Bypasses UI formatting files)
// =========================================================================
function SimpleNumericInput({ label, value, onChange, placeholder, suffix }) {
  return (
    <div className="w-full">
      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</label>
      <div className="relative">
        <input 
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none transition-all focus:border-blue-500"
        />
        {suffix && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs">{suffix}</span>}
      </div>
    </div>
  );
}

// =========================================================================
// 3. INLINED COMPANION BLUEPRINT COMPONENT
// =========================================================================
function AnimatedBlueprint({ metrics, activeEdge }) {
  if (!metrics || !metrics.isValidGeometry || !metrics.nodes || metrics.nodes.length < 4) {
    return (
      <div className="w-full h-[300px] bg-[#050505] border border-gray-800/40 rounded-xl flex items-center justify-center text-xs text-gray-600">
        Awaiting valid survey bounds visualization...
      </div>
    );
  }

  const pts = metrics.nodes;
  const xs = pts.map(n => n.x);
  const ys = pts.map(n => n.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const viewBox = `${minX - 20} ${minY - 20} ${(maxX - minX) + 40} ${(maxY - minY) + 40}`;
  const polygonPoints = pts.map(n => `${n.x},${n.y}`).join(' ');

  const edges = {
    ab: { p1: pts[0], p2: pts[1], val: metrics.ab },
    bc: { p1: pts[1], p2: pts[2], val: metrics.bc },
    cd: { p1: pts[2], p2: pts[3], val: metrics.cd },
    da: { p1: pts[3], p2: pts[0], val: metrics.da },
    ac: { p1: pts[0], p2: pts[2], val: metrics.ac, isDiag: true }
  };

  return (
    <div className="w-full h-[320px] bg-[#050505] border border-gray-800/50 rounded-xl flex items-center justify-center p-4 relative overflow-hidden">
      <svg width="100%" height="100%" viewBox={viewBox} className="overflow-visible z-10">
        <polygon points={polygonPoints} fill="rgba(59, 130, 246, 0.04)" />
        {Object.entries(edges).map(([key, edge]) => {
          const isActive = activeEdge === key;
          const isFaded = activeEdge && !isActive;
          return (
            <line 
              key={key}
              x1={edge.p1.x} y1={edge.p1.y} x2={edge.p2.x} y2={edge.p2.y}
              stroke={isActive ? "#60a5fa" : edge.isDiag ? "#27272a" : "#3b82f6"} 
              strokeWidth={isActive ? "3" : "1.5"}
              strokeDasharray={edge.isDiag ? "4,4" : "none"}
              opacity={isFaded ? 0.2 : 1}
              transition="all 0.2s"
            />
          );
        })}
        {pts.map((n, i) => (
          <g key={i} transform={`translate(${n.x}, ${n.y})`}>
            <circle r="4" fill="#0A0D14" stroke="#3b82f6" strokeWidth="1.5" />
            <text y="14" fill="#6b7280" fontSize="10" textAnchor="middle" fontWeight="bold">{n.id}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// =========================================================================
// 4. MAIN ORCHESTRATOR COMPONENT
// =========================================================================
export default function SurveyEngine() {
  const [sides, setSides] = useState({ ab: '', bc: '', cd: '', da: '', ac: '' });
  const [activeEdge, setActiveEdge] = useState(null);

  const metrics = useMemo(() => {
    return calculateIrregularAreaLocal(sides.ab, sides.bc, sides.cd, sides.da, sides.ac);
  }, [sides]);

  const updateSide = (key, value) => setSides(prev => ({ ...prev, [key]: value }));
  const loadExample = () => setSides({ ab: '23', bc: '44', cd: '22', da: '44', ac: '45' });

  const hasAllMeasurements = metrics.hasAllMeasurements;
  const isValidGeometry = metrics.isValidGeometry;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 font-sans w-full text-gray-200">
      
      {/* Parameters Controls */}
      <div className="xl:col-span-4 space-y-6">
        <div className="bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-base font-semibold text-gray-100 tracking-tight">Survey Parameters</h2>
              <p className="text-xs text-gray-500 mt-1">Cross-diagonal setup matrix.</p>
            </div>
            <button 
              onClick={loadExample} 
              className="px-3 py-1.5 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/30 rounded-md text-[10px] uppercase tracking-wider text-blue-400 transition-colors"
            >
              Try Example
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div onMouseEnter={() => setActiveEdge('ab')} onMouseLeave={() => setActiveEdge(null)}>
                <SimpleNumericInput label="Side AB (Front)" value={sides.ab} onChange={(v) => updateSide('ab', v)} placeholder="0" suffix="ft" />
              </div>
              <div onMouseEnter={() => setActiveEdge('bc')} onMouseLeave={() => setActiveEdge(null)}>
                <SimpleNumericInput label="Side BC (Right)" value={sides.bc} onChange={(v) => updateSide('bc', v)} placeholder="0" suffix="ft" />
              </div>
              <div onMouseEnter={() => setActiveEdge('cd')} onMouseLeave={() => setActiveEdge(null)}>
                <SimpleNumericInput label="Side CD (Rear)" value={sides.cd} onChange={(v) => updateSide('cd', v)} placeholder="0" suffix="ft" />
              </div>
              <div onMouseEnter={() => setActiveEdge('da')} onMouseLeave={() => setActiveEdge(null)}>
                <SimpleNumericInput label="Side DA (Left)" value={sides.da} onChange={(v) => updateSide('da', v)} placeholder="0" suffix="ft" />
              </div>
            </div>
            <div className="pt-4 border-t border-gray-800/40" onMouseEnter={() => setActiveEdge('ac')} onMouseLeave={() => setActiveEdge(null)}>
              <SimpleNumericInput label="Cross Diagonal AC" value={sides.ac} onChange={(v) => updateSide('ac', v)} placeholder="0" suffix="ft" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Analysis Display Panel */}
      <div className="xl:col-span-8 space-y-6">
        <header className="border-b border-gray-800/60 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-100 tracking-tight">Irregular Plot Intelligence</h1>
            <p className="text-xs text-gray-400 mt-1">Heron's Triangulation mapping analysis calculations.</p>
          </div>
          {hasAllMeasurements && (
            <div className={`flex items-center gap-2 px-3 py-1 rounded border ${metrics.confidence.bg} ${metrics.confidence.border}`}>
              <span className={`text-[10px] uppercase font-bold tracking-wider ${metrics.confidence.color}`}>
                Status: {metrics.confidence.label}
              </span>
            </div>
          )}
        </header>

        {!hasAllMeasurements || !isValidGeometry ? (
          <div className="bg-[#0A0D14] border border-gray-800/50 rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[350px]">
            <h3 className="text-sm font-semibold text-gray-300 mb-1">
              {!hasAllMeasurements ? 'Awaiting Survey Inputs' : 'Impossible Spatial Geometry'}
            </h3>
            <p className="text-xs text-gray-500 max-w-sm">
              {!hasAllMeasurements 
                ? 'Fill side measurements and diagonal values or click "Try Example" to initialize core triangulation layouts.'
                : 'The dimensions entered fail trigonometric geometry rule checking.'}
            </p>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 w-full">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#0A0D14] border border-gray-800/50 p-4 rounded-xl">
                <span className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1">Total Sq Yards</span>
                <span className="text-xl font-bold text-blue-400">{metrics.areaSqYards.toFixed(2)}</span>
              </div>
              <div className="bg-[#0A0D14] border border-gray-800/50 p-4 rounded-xl">
                <span className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1">Total Sq Feet</span>
                <span className="text-xl font-bold text-gray-200">{metrics.areaSqFt.toFixed(1)}</span>
              </div>
              <div className="bg-[#0A0D14] border border-gray-800/50 p-4 rounded-xl">
                <span className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1">Ankanam</span>
                <span className="text-xl font-bold text-gray-200">{(metrics.areaSqFt / 72).toFixed(2)}</span>
              </div>
              <div className="bg-[#0A0D14] border border-gray-800/50 p-4 rounded-xl">
                <span className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1">Perimeter</span>
                <span className="text-xl font-bold text-emerald-400">{metrics.perimeterFt} ft</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6">
              <div className="lg:col-span-7 flex flex-col">
                <AnimatedBlueprint metrics={metrics} activeEdge={activeEdge} />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 bg-[#050505] border border-gray-800/80 rounded-xl">
                  <span className="block text-[10px] text-gray-500 uppercase tracking-wider mb-2">Space Efficiency</span>
                  <span className="text-xl font-bold text-gray-200 block mb-1">{metrics.buildability.efficiency.toFixed(1)}%</span>
                </div>
                <div className="p-4 bg-blue-950/10 border border-blue-900/30 rounded-xl flex-grow">
                  <span className="block text-[10px] text-blue-400 font-bold uppercase mb-2">Buildability Diagnostics</span>
                  <ul className="space-y-1.5 text-xs text-gray-400">
                    {metrics.insights.map((ins, i) => <li key={i}>• {ins}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { calculateGeometryMetrics, getPlotSuitability } from '../utils/geometry';

// --- SUB-COMPONENTS (Modular Architecture) ---

const InputField = ({ label, value, onChange, error }) => (
  <div>
    <label className="block text-sm font-medium text-gray-400 mb-1.5">{label}</label>
    <input 
      type="number" min="0" max="100000" step="1"
      value={value} 
      onChange={onChange} 
      placeholder="0"
      className={`w-full bg-black/40 border rounded-lg p-3 text-white text-base transition-all outline-none 
        ${error ? 'border-yellow-500/50 focus:border-yellow-500' : 'border-gray-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'}`}
    />
    {error && <span className="text-xs text-yellow-500 mt-1.5 block">{error}</span>}
  </div>
);

const BlueprintPreview = ({ l, w, visualWidth, visualHeight }) => (
  <div className="bg-[#0A0F1A] p-6 rounded-2xl border border-gray-800 shadow-xl">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-sm font-semibold text-gray-300">Live Blueprint</h3>
      <span className="text-xs text-gray-500">Proportional Scale</span>
    </div>
    <div className="relative w-full h-64 bg-[#050505] rounded-xl border border-gray-800/50 flex items-center justify-center overflow-hidden"
         style={{ backgroundImage: 'radial-gradient(circle, #ffffff10 1px, transparent 1px)', backgroundSize: '16px 16px' }}>
      {l > 0 && w > 0 ? (
        <motion.div 
          animate={{ width: visualWidth, height: visualHeight }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-cyan-500/10 border border-cyan-500 rounded flex items-center justify-center relative"
        >
          <span className="absolute -top-6 text-xs text-cyan-400">{l}'</span>
          <span className="absolute -right-8 text-xs text-cyan-400 rotate-90">{w}'</span>
        </motion.div>
      ) : (
        <span className="text-sm text-gray-600">Awaiting Dimensions</span>
      )}
    </div>
  </div>
);

const MetricCard = ({ title, value, unit, type = "default" }) => {
  const colors = {
    primary: "text-cyan-400 border-cyan-500/20 bg-cyan-900/10",
    insight: "text-emerald-400 border-emerald-500/20 bg-emerald-900/10",
    default: "text-white border-gray-800 bg-[#0A0F1A]"
  };

  return (
    <div className={`p-6 md:p-8 rounded-2xl border ${colors[type]} shadow-xl transition-all`}>
      <h3 className="text-sm font-medium text-gray-400 mb-2">{title}</h3>
      <div className="text-4xl md:text-5xl font-bold tracking-tight mb-1 truncate">
        {value}
      </div>
      <span className="text-sm text-gray-500">{unit}</span>
    </div>
  );
};

// --- MAIN COMPONENT ---

export default function GeometryTools() {
  const [length, setLength] = useState('40');
  const [width, setWidth] = useState('30');
  const [copySuccess, setCopySuccess] = useState(false);

  // Compute logic via utility
  const metrics = useMemo(() => calculateGeometryMetrics(length, width), [length, width]);
  
  // Input Validation
  const lengthError = Number(length) > 100000 ? "Max limit 100,000 ft" : Number(length) < 0 ? "Cannot be negative" : "";
  const widthError = Number(width) > 100000 ? "Max limit 100,000 ft" : Number(width) < 0 ? "Cannot be negative" : "";

  const handleCopy = () => {
    const text = `Plot Details: ${metrics.l}ft x ${metrics.w}ft\nArea: ${metrics.areaSqYards.toFixed(2)} Gajam\nPerimeter: ${metrics.perimeterFt} ft\nSuitability: ${getPlotSuitability(metrics.areaSqYards)}`;
    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 font-sans">
      
      {/* LEFT COLUMN: Controls & Visuals */}
      <div className="xl:col-span-4 space-y-6">
        <div className="bg-[#0A0F1A] p-6 md:p-8 rounded-2xl border border-gray-800 shadow-xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-white">Geometry Tools</h2>
              <p className="text-sm text-gray-400 mt-1">Standard plot conversions & insights.</p>
            </div>
            <button 
              onClick={handleCopy}
              className="text-xs font-medium px-3 py-1.5 rounded bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
            >
              {copySuccess ? 'Copied!' : 'Copy Data'}
            </button>
          </div>

          <div className="space-y-4 pt-6 border-t border-gray-800">
            <InputField label="Plot Length (Feet)" value={length} onChange={(e) => setLength(e.target.value)} error={lengthError} />
            <InputField label="Plot Width (Feet)" value={width} onChange={(e) => setWidth(e.target.value)} error={widthError} />
          </div>
        </div>

        <BlueprintPreview {...metrics} />
      </div>

      {/* RIGHT COLUMN: Dashboards & Insights */}
      <div className="xl:col-span-8 space-y-6">
        
        {/* Primary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <MetricCard 
            title="Primary Area" 
            value={metrics.areaSqYards % 1 === 0 ? metrics.areaSqYards : metrics.areaSqYards.toFixed(2)} 
            unit="Square Yards (Gajam)" 
            type="primary" 
          />
          <MetricCard 
            title="Perimeter Bounds" 
            value={metrics.perimeterFt} 
            unit="Running Feet" 
            type="default" 
          />
        </div>

        {/* Action Intelligence Layer (The "Decision" Upgrade) */}
        <div className="bg-[#0A0F1A] p-6 rounded-2xl border border-gray-800 shadow-xl">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Plot Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-black/30 p-4 rounded-xl border border-gray-800/50">
              <span className="block text-xs text-gray-500 mb-1">Architectural Suitability</span>
              <p className="text-sm text-emerald-400 font-medium">{getPlotSuitability(metrics.areaSqYards)}</p>
            </div>
            <div className="bg-black/30 p-4 rounded-xl border border-gray-800/50">
              <span className="block text-xs text-gray-500 mb-1">Est. Boundary Wall Cost</span>
              <p className="text-sm text-blue-400 font-medium">₹{metrics.fencingCostMin.toLocaleString('en-IN')} – ₹{metrics.fencingCostMax.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-600 mt-1">Based on ₹250–₹450 per running ft.</p>
            </div>
          </div>
        </div>

        {/* Indian Regional Units */}
        <div className="bg-[#0A0F1A] p-6 rounded-2xl border border-gray-800 shadow-xl">
          <h3 className="text-sm font-semibold text-gray-300 mb-6">Regional Unit Conversions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <div className="text-xl font-semibold text-white mb-1">{metrics.areaAnkanam.toFixed(2)}</div>
              <div className="text-xs text-gray-500 font-medium">Ankanam</div>
            </div>
            <div>
              <div className="text-xl font-semibold text-white mb-1">{metrics.areaGunta.toFixed(3)}</div>
              <div className="text-xs text-gray-500 font-medium">Gunta (Guntha)</div>
            </div>
            <div>
              <div className="text-xl font-semibold text-white mb-1">{metrics.areaCents.toFixed(3)}</div>
              <div className="text-xs text-gray-500 font-medium">Cents</div>
            </div>
            <div>
              <div className="text-xl font-semibold text-white mb-1">{metrics.areaAcres.toFixed(4)}</div>
              <div className="text-xs text-gray-500 font-medium">Acres</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { calculateConstructionCost } from '../utils/costEngine';

// Regional Indian Land Unit Conversions (Base: 1 SqFt)
const UNIT_MULTIPLIERS = {
  sqft: 1,
  sqyd: 9,          // 1 Sq Yard (Gajam) = 9 Sq Ft
  cent: 435.6,      // 1 Cent = 435.6 Sq Ft
  guntha: 1089,     // 1 Guntha = 1089 Sq Ft
  ankhanam: 72      // 1 Ankhanam (Nellore/AP) = 72 Sq Ft
};

export default function CostEstimator({ onUpdate, defaultPlotArea, defaultBuildableArea }) {
  const [plotAreaInput, setPlotAreaInput] = useState(defaultPlotArea?.toString() || '1500');
  const [areaUnit, setAreaUnit] = useState('sqft');
  const [isManualOverride, setIsManualOverride] = useState(false);

  const [floors, setFloors] = useState('2'); 
  const [qualityTier, setQualityTier] = useState('premium');
  const [regionCode, setRegionCode] = useState('metro');

  // Sync with Survey Engine ONLY if user hasn't typed manually
  useEffect(() => {
    if (defaultPlotArea && !isManualOverride) {
      setPlotAreaInput(Math.round(defaultPlotArea).toString());
      setAreaUnit('sqft'); // Survey engine always passes SqFt
    }
  }, [defaultPlotArea, isManualOverride]);

  const handleManualAreaChange = (e) => {
    setIsManualOverride(true);
    setPlotAreaInput(e.target.value.replace(/[^0-9.]/g, ''));
  };

  // Smart Unit Conversion: If they switch from SqFt to Cents, calculate the new display number
  const handleUnitChange = (e) => {
    const newUnit = e.target.value;
    const currentSqFt = (parseFloat(plotAreaInput) || 0) * UNIT_MULTIPLIERS[areaUnit];
    const convertedValue = currentSqFt / UNIT_MULTIPLIERS[newUnit];
    
    setAreaUnit(newUnit);
    setPlotAreaInput(convertedValue % 1 === 0 ? convertedValue.toString() : convertedValue.toFixed(2));
    setIsManualOverride(true);
  };

  const metrics = useMemo(() => {
    // Convert whatever they typed back to standard SqFt for the engine
    const activePlotAreaSqFt = (parseFloat(plotAreaInput) || 0) * UNIT_MULTIPLIERS[areaUnit];
    
    // If manual override, fallback to 75% standard assumption for footprint
    const activeFootprint = (isManualOverride || !defaultBuildableArea) 
      ? activePlotAreaSqFt * 0.75 
      : defaultBuildableArea;

    return calculateConstructionCost(activePlotAreaSqFt, activeFootprint, floors, qualityTier, regionCode);
  }, [plotAreaInput, areaUnit, isManualOverride, defaultBuildableArea, floors, qualityTier, regionCode]);

  useEffect(() => {
    if (onUpdate && metrics.totalCost > 0) {
      onUpdate({
        builtAreaSqFt: metrics.totalBuiltUpArea,
        tierClass: metrics.tierLabel,
        totalEstimatedCost: metrics.totalCost,
      });
    }
  }, [metrics, onUpdate]);

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 w-full text-gray-200 font-sans">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 w-full">
        
        {/* LEFT COLUMN: INPUTS */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* Spatial Context Bridge - WITH UNIT CONVERTER */}
          <div className="bg-blue-950/20 border border-blue-900/50 rounded-xl p-5">
            <h2 className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-4">Spatial Context</h2>
            
            <div className="w-full mb-4">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Gross Plot Area</label>
              <div className="flex relative">
                <input 
                  type="text" 
                  inputMode="decimal" 
                  value={plotAreaInput}
                  onChange={handleManualAreaChange}
                  className="w-2/3 bg-[#050505] border border-blue-900/50 rounded-l-lg p-3 text-gray-100 text-sm outline-none transition-all focus:border-blue-500"
                />
                <select 
                  value={areaUnit} 
                  onChange={handleUnitChange}
                  className="w-1/3 bg-[#0A0D14] border border-l-0 border-blue-900/50 rounded-r-lg p-2 text-gray-400 text-xs outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="sqft">Sq Ft</option>
                  <option value="sqyd">Gajam (Sq Yd)</option>
                  <option value="cent">Cents</option>
                  <option value="guntha">Gunthas</option>
                  <option value="ankhanam">Ankhanam</option>
                </select>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-blue-900/30 pt-3">
              <span className="text-xs text-blue-300">Est. Buildable Footprint</span>
              <span className="text-sm font-black text-blue-400">{Math.round(metrics.safeFootprint)} sqft</span>
            </div>
          </div>

          {/* Construction Parameters */}
          <div className="bg-[#0A0D14] border border-gray-800/60 rounded-xl p-5 shadow-sm space-y-5">
            <div>
              <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wider">Building Spec</h2>
              <p className="text-xs text-gray-500 mt-0.5">Define structural and finish parameters.</p>
            </div>

            <div className="w-full">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Floor Configuration</label>
              <select value={floors} onChange={(e) => setFloors(e.target.value)} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none focus:border-blue-500">
                <option value="1">Ground Only (G)</option>
                <option value="1.5">Ground + Half (G+0.5)</option>
                <option value="2">Duplex (G+1)</option>
                <option value="3">Triplex (G+2)</option>
              </select>
            </div>

            <div className="w-full">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Finish Specification</label>
              <select value={qualityTier} onChange={(e) => setQualityTier(e.target.value)} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none focus:border-blue-500">
                <option value="standard">Standard Finish</option>
                <option value="premium">Premium Finish</option>
                <option value="luxury">Luxury Finish</option>
              </select>
            </div>

            <div className="w-full">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Execution Region</label>
              <select value={regionCode} onChange={(e) => setRegionCode(e.target.value)} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none focus:border-blue-500">
                <option value="metro">Metropolitan City</option>
                <option value="urban">Urban District</option>
                <option value="rural">Regional / Rural Area</option>
              </select>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: OUTPUTS & INTELLIGENCE */}
        <div className="xl:col-span-8 space-y-5">
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-center col-span-2 relative overflow-hidden">
              <span className="text-[10px] uppercase tracking-wider text-blue-500 font-bold mb-1">Total Built-Up Area</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-blue-400">{metrics.totalBuiltUpArea}</span>
                <span className="text-sm font-medium text-blue-500/50">sqft</span>
              </div>
              {/* Added explicit mathematical explanation so users understand the multiplier */}
              <div className="text-[10px] text-blue-500/60 font-medium mt-1">
                ({Math.round(metrics.safeFootprint)} sqft footprint × {floors} floors)
              </div>
            </div>
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Total Cost</span>
              <span className="text-xl font-bold text-gray-200">{formatINR(metrics.totalCost)}</span>
            </div>
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Rate</span>
              <span className="text-xl font-bold text-gray-200">{formatINR(metrics.effectiveRate)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#0A0D14] border border-gray-800/60 rounded-xl p-5 md:col-span-2 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-gray-100">Indicative Phase Allocation</h3>
                <p className="text-[11px] text-gray-500 mt-1">Typical residential scheduling distributions.</p>
              </div>

              <div className="space-y-4 text-sm">
                {metrics.phases.map((phase, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-end">
                      <span className="text-gray-300 font-medium text-xs">{phase.name}</span>
                      <div className="text-right">
                        <span className="text-gray-300 font-mono text-xs">{formatINR(phase.cost)}</span>
                        <span className="text-blue-500 font-bold ml-2 text-xs">({phase.pct}%)</span>
                      </div>
                    </div>
                    <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${phase.pct}%` }} className={`h-full ${phase.color}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contextual Cost Insights */}
            <div className="bg-[#0A0D14] border border-gray-800/60 p-5 rounded-xl h-full flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold block mb-3 border-b border-gray-800 pb-2">Execution Insights</span>
              <div className="space-y-4 pt-1">
                <div className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5"></span>
                  <p className="text-[11px] leading-relaxed text-gray-400">Est. Daily Labor Rate: <strong className="text-gray-200">₹{metrics.laborRate}</strong></p>
                </div>
                {metrics.insights.map((insight, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5 ${insight.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'}`}></span>
                    <p className={`text-[11px] leading-relaxed ${insight.type === 'warning' ? 'text-gray-300' : 'text-gray-400'}`}>{insight.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
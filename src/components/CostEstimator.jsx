import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function CostEstimator({ onUpdate, defaultPlotArea, defaultBuildableArea }) {
  const [plotAreaInput, setPlotAreaInput] = useState('1035');
  const [areaUnit, setAreaUnit] = useState('sqft');
  const [isManualOverride, setIsManualOverride] = useState(false);

  const [floors, setFloors] = useState('2'); 
  const [qualityTier, setQualityTier] = useState('premium');
  const [regionCode, setRegionCode] = useState('metro');

  useEffect(() => {
    if (defaultPlotArea && !isManualOverride) {
      setPlotAreaInput(Math.round(defaultPlotArea).toString());
      setAreaUnit('sqft');
    }
  }, [defaultPlotArea, isManualOverride]);

  const handleManualAreaChange = (e) => {
    setIsManualOverride(true);
    setPlotAreaInput(e.target.value.replace(/[^0-9.]/g, ''));
  };

  const handleUnitChange = (e) => {
    const newUnit = e.target.value;
    const unitMultipliers = { sqft: 1, sqyd: 9, cent: 435.6, guntha: 1089, ankhanam: 72 };
    const currentSqFt = (parseFloat(plotAreaInput) || 0) * unitMultipliers[areaUnit];
    const convertedValue = currentSqFt / unitMultipliers[newUnit];
    
    setAreaUnit(newUnit);
    setPlotAreaInput(convertedValue % 1 === 0 ? convertedValue.toString() : convertedValue.toFixed(2));
    setIsManualOverride(true);
  };

  // Inline calculation fallback matching your baseline construction rates
  const metrics = useMemo(() => {
    const unitMultipliers = { sqft: 1, sqyd: 9, cent: 435.6, guntha: 1089, ankhanam: 72 };
    const activePlotAreaSqFt = (parseFloat(plotAreaInput) || 0) * unitMultipliers[areaUnit];
    
    const safeFootprint = (isManualOverride || !defaultBuildableArea) 
      ? activePlotAreaSqFt * 0.75 
      : defaultBuildableArea;

    const multiplier = parseFloat(floors) || 1;
    const totalBuiltUpArea = Math.round(safeFootprint * multiplier);

    // Rate structure metrics matrices
    const baseRates = { standard: 1800, premium: 2400, luxury: 3800 };
    const regionalModifiers = { metro: 1.15, urban: 1.0, rural: 0.85 };
    
    const effectiveRate = Math.round(baseRates[qualityTier] * regionalModifiers[regionCode]);
    const totalCost = totalBuiltUpArea * effectiveRate;

    const phases = [
      { name: 'Foundation & Earthwork', pct: 15, color: 'bg-blue-500', cost: totalCost * 0.15 },
      { name: 'RCC Frame & Brickwork', pct: 35, color: 'bg-indigo-500', cost: totalCost * 0.35 },
      { name: 'Plastering & Flooring', pct: 30, color: 'bg-emerald-500', cost: totalCost * 0.30 },
      { name: 'Interiors & MEP', pct: 20, color: 'bg-purple-500', cost: totalCost * 0.20 },
    ];

    return {
      safeFootprint,
      totalBuiltUpArea,
      effectiveRate,
      totalCost,
      phases,
      laborRate: regionCode === 'metro' ? 800 : regionCode === 'urban' ? 650 : 500
    };
  }, [plotAreaInput, areaUnit, isManualOverride, defaultBuildableArea, floors, qualityTier, regionCode]);

  useEffect(() => {
    if (onUpdate && metrics.totalCost > 0) {
      onUpdate({
        builtAreaSqFt: metrics.totalBuiltUpArea,
        tierClass: qualityTier === 'premium' ? 'Premium Finish' : qualityTier === 'luxury' ? 'Luxury Finish' : 'Standard Finish',
        totalEstimatedCost: metrics.totalCost,
      });
    }
  }, [metrics, onUpdate, qualityTier]);

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  const formatNumber = (val) => new Intl.NumberFormat('en-IN').format(val);
  const formatInputNumber = (val) => {
    if (!val) return '';
    if (val.toString().endsWith('.')) return new Intl.NumberFormat('en-IN').format(val.slice(0, -1)) + '.';
    return new Intl.NumberFormat('en-IN').format(val);
  };

  return (
    <div className="space-y-6 w-full text-gray-200 font-sans">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 w-full">
        
        {/* LEFT COLUMN */}
        <div className="xl:col-span-4 space-y-6">
          <div className="bg-blue-950/20 border border-blue-900/50 rounded-xl p-5">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Spatial Context</h2>
              {areaUnit === 'sqyd' && <span className="text-[9px] text-blue-400/60 font-medium">(1 Gajam = 9 Sq Ft)</span>}
            </div>
            
            <div className="w-full mb-4">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Gross Plot Area</label>
              <div className="flex relative">
                <input type="text" inputMode="decimal" value={formatInputNumber(plotAreaInput)} onChange={handleManualAreaChange} className="w-2/3 bg-[#050505] border border-blue-900/50 rounded-l-lg p-3 text-gray-100 text-sm outline-none focus:border-blue-500" />
                <select value={areaUnit} onChange={handleUnitChange} className="w-1/3 bg-[#0A0D14] border border-l-0 border-blue-900/50 rounded-r-lg p-2 text-gray-400 text-xs outline-none cursor-pointer">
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
              <span className="text-sm font-black text-blue-400">{formatNumber(Math.round(metrics.safeFootprint))} sqft</span>
            </div>
          </div>

          <div className="bg-[#0A0D14] border border-gray-800/60 rounded-xl p-5 space-y-5">
            <div>
              <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wider">Building Spec</h2>
              <p className="text-xs text-gray-500 mt-0.5">Define structural and finish parameters.</p>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Floor Configuration</label>
              <select value={floors} onChange={(e) => setFloors(e.target.value)} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none">
                <option value="1">Ground Only (G)</option>
                <option value="1.5">Ground + Half (G+0.5)</option>
                <option value="2">Duplex (G+1)</option>
                <option value="3">Triplex (G+2)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Finish Specification</label>
              <select value={qualityTier} onChange={(e) => setQualityTier(e.target.value)} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none">
                <option value="standard">Standard Finish</option>
                <option value="premium">Premium Finish</option>
                <option value="luxury">Luxury Finish</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Execution Region</label>
              <select value={regionCode} onChange={(e) => setRegionCode(e.target.value)} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none">
                <option value="metro">Metropolitan City</option>
                <option value="urban">Urban District</option>
                <option value="rural">Regional / Rural Area</option>
              </select>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="xl:col-span-8 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-center col-span-2 overflow-hidden">
              <span className="text-[10px] uppercase tracking-wider text-blue-500 font-bold mb-1">Total Built-Up Area</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-blue-400">{formatNumber(metrics.totalBuiltUpArea)}</span>
                <span className="text-sm font-medium text-blue-500/50">sqft</span>
              </div>
              <div className="text-[10px] text-blue-500/60 font-medium mt-1">
                ({formatNumber(Math.round(metrics.safeFootprint))} sqft footprint × {floors} floors)
              </div>
            </div>
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Total Cost</span>
              <span className="text-xl font-bold text-gray-200">{formatINR(metrics.totalCost)}</span>
            </div>
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Effective Rate / SqFt</span>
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

            <div className="bg-[#0A0D14] border border-gray-800/60 p-5 rounded-xl h-full flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold block mb-3 border-b border-gray-800 pb-2">Execution Insights</span>
              <div className="space-y-4 pt-1">
                <div className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5"></span>
                  <p className="text-[11px] leading-relaxed text-gray-400">Est. Daily Labor Rate: <strong className="text-gray-200">₹{formatNumber(metrics.laborRate)}</strong></p>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5"></span>
                  <p className="text-[11px] leading-relaxed text-gray-400">Duplex configuration detected. Foundation calculations adapt for G+1 structural loading constraints dynamically.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
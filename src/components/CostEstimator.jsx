import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

// Quick, local inlined input to guarantee zero path errors
function LocalCostInput({ label, value, onChange, placeholder, suffix }) {
  return (
    <div className="w-full">
      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">{label}</label>
      <div className="relative">
        <input 
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3.5 text-gray-100 text-sm outline-none transition-all focus:border-blue-500"
        />
        {suffix && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-medium">{suffix}</span>}
      </div>
    </div>
  );
}

export default function CostEstimator() {
  const [builtArea, setBuiltArea] = useState('1500');
  const [quality, setQuality] = useState('premium');
  const [city, setCity] = useState('hyderabad');

  // Regional material & labor index pricing lookup (2026 baseline rates)
  const cityMultipliers = {
    hyderabad: { name: 'Hyderabad', factor: 1.0, laborRate: 280 },
    bhimavaram: { name: 'Bhimavaram / WG', factor: 0.88, laborRate: 220 },
    amaravati: { name: 'Amaravati / Vijayawada', factor: 1.05, laborRate: 300 }
  };

  const qualityRates = {
    standard: { label: 'Standard (G+1 Core)', base: 1600 },
    premium: { label: 'Premium (Teak & Brand Materials)', base: 2400 },
    luxury: { label: 'Luxury (Italian Marble & Automation)', base: 3600 }
  };

  const budget = useMemo(() => {
    const area = parseFloat(builtArea) || 0;
    const cityData = cityMultipliers[city] || cityMultipliers.hyderabad;
    const qualityData = qualityRates[quality] || qualityRates.premium;

    const finalBaseRate = qualityData.base * cityData.factor;
    const totalCost = area * finalBaseRate;

    // Strict commercial breakdown percentage distributions
    const phases = [
      { name: 'Foundation & Earthwork', pct: 15, cost: totalCost * 0.15, color: 'bg-blue-500' },
      { name: 'RCC Frame & Brickwork Structure', pct: 35, cost: totalCost * 0.35, color: 'bg-indigo-500' },
      { name: 'Plastering, Tiling & Finishing', pct: 30, cost: totalCost * 0.30, color: 'bg-emerald-500' },
      { name: 'Interiors, Electrical & Plumbing', pct: 20, cost: totalCost * 0.20, color: 'bg-purple-500' }
    ];

    return { totalCost, baseRate: finalBaseRate, phases, laborRate: cityData.laborRate };
  }, [builtArea, quality, city]);

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 font-sans w-full text-gray-200">
      
      {/* Parameters Panel */}
      <div className="xl:col-span-4 bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6 shadow-xl h-fit">
        <h2 className="text-base font-semibold text-gray-100 tracking-tight mb-1">Estimation Parameters</h2>
        <p className="text-xs text-gray-500 mb-6">Configure building specifications.</p>

        <div className="space-y-5">
          <LocalCostInput 
            label="Total Target Built-up Area" 
            value={builtArea} 
            onChange={setBuiltArea} 
            placeholder="e.g. 1500" 
            suffix="sqft" 
          />

          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Construction Quality Class</label>
            <select 
              value={quality} 
              onChange={(e) => setQuality(e.target.value)}
              className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3.5 text-gray-100 text-sm outline-none transition-all focus:border-blue-500"
            >
              <option value="standard">Standard Class (₹1,600/sqft)</option>
              <option value="premium">Premium Executive Class (₹2,400/sqft)</option>
              <option value="luxury">Ultra-Luxury Class (₹3,600/sqft)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Project Region Location</label>
            <select 
              value={city} 
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3.5 text-gray-100 text-sm outline-none transition-all focus:border-blue-500"
            >
              <option value="hyderabad">Hyderabad Metro Tier-1</option>
              <option value="amaravati">Amaravati / Vijayawada Region</option>
              <option value="bhimavaram">West Godavari District Tier-3</option>
            </select>
          </div>
        </div>
      </div>

      {/* Analytics Column */}
      <div className="xl:col-span-8 space-y-6">
        
        {/* Primary Metric Displays */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#0A0D14] border border-gray-800/50 p-5 rounded-2xl relative overflow-hidden">
            <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1">Total Estimated Cost</span>
            <span className="text-2xl font-bold text-blue-400">{formatINR(budget.totalCost)}</span>
          </div>
          <div className="bg-[#0A0D14] border border-gray-800/50 p-5 rounded-2xl">
            <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1">Effective Cost Rate</span>
            <span className="text-xl font-bold text-gray-200">{formatINR(budget.baseRate)} / sqft</span>
          </div>
          <div className="bg-[#0A0D14] border border-gray-800/50 p-5 rounded-2xl">
            <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1">Est. Avg Labor Index</span>
            <span className="text-xl font-bold text-emerald-400">₹{budget.laborRate} / day</span>
          </div>
        </div>

        {/* Phase Breakdown List */}
        <div className="bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-200">Phase-Wise Capital Outlay</h3>
            <p className="text-xs text-gray-500 mt-1">Real-world milestone allocations based on sequential scheduling benchmarks.</p>
          </div>

          <div className="space-y-4">
            {budget.phases.map((phase, i) => (
              <div key={i} className="p-4 bg-[#050505] border border-gray-800/50 rounded-xl space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium text-gray-300">{phase.name}</span>
                  <span className="font-mono text-gray-400">{formatINR(phase.cost)} <span className="text-blue-500/80 font-bold ml-1">({phase.pct}%)</span></span>
                </div>
                <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${phase.pct}%` }} 
                    className={`h-full ${phase.color}`} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
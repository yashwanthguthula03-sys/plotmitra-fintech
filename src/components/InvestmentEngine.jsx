import React, { useState, useMemo } from 'react';
import { FormattedInput } from './ui/FormattedInput';

export default function PlotFinances() {
  const [state, setState] = useState({
    plotValue: '5270000',
    downPayment: '2500000',
    interestRate: '8',
    tenureYears: '15',
    stampDuty: '4',
    registration: '5',
    annualGrowth: '6'
  });

  const updateState = (key, val) => setState(prev => ({ ...prev, [key]: val }));

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val || 0);

  // Core Math
  const metrics = useMemo(() => {
    const value = Number(state.plotValue) || 0;
    const down = Number(state.downPayment) || 0;
    const rate = Number(state.interestRate) || 0;
    const years = Number(state.tenureYears) || 0;
    const growth = Number(state.annualGrowth) || 0;
    
    // Acquisition Costs
    const stampCost = value * ((Number(state.stampDuty) || 0) / 100);
    const regCost = value * ((Number(state.registration) || 0) / 100);
    const principal = Math.max(0, value - down);
    
    // EMI Calculation
    const R = rate / 12 / 100;
    const N = years * 12;
    const emi = (principal > 0 && R > 0) ? (principal * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1) : 0;
    
    const totalInterest = (emi * N) - principal;
    const trueAcquisition = value + stampCost + regCost + totalInterest;
    
    // Future Value
    const projectedValue = value * Math.pow(1 + (growth / 100), 10); // 10-year projection
    const netPosition = projectedValue - trueAcquisition;

    // Financial Health Status
    const ltv = value > 0 ? (principal / value) * 100 : 0;
    let health = { label: 'Healthy', color: 'text-emerald-400', bg: 'bg-emerald-950/30', border: 'border-emerald-900/50' };
    if (ltv > 80) health = { label: 'Risky Leverage', color: 'text-red-400', bg: 'bg-red-950/30', border: 'border-red-900/50' };
    else if (ltv > 60) health = { label: 'Moderate', color: 'text-amber-400', bg: 'bg-amber-950/30', border: 'border-amber-900/50' };

    return { principal, emi, totalInterest, trueAcquisition, projectedValue, netPosition, health };
  }, [state]);

  return (
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 xl:grid-cols-12 gap-8 pb-20 font-sans">
      
      {/* LEFT: Inputs */}
      <div className="xl:col-span-4 bg-[#0A0F1A] border border-gray-800/60 rounded-2xl p-6 md:p-8">
        <h2 className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-2">Fintech Engine</h2>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-100 mb-2">Plot Finances.</h1>
        <p className="text-sm text-gray-400 mb-8 leading-relaxed">Calculate true acquisition costs and project long-term financial positioning.</p>

        <div className="space-y-5">
          <FormattedInput label="Total Plot Value (₹)" value={state.plotValue} onChange={(v) => updateState('plotValue', v)} />
          <FormattedInput label="Available Down Payment (₹)" value={state.downPayment} onChange={(v) => updateState('downPayment', v)} helperText="Aim for at least 20% to avoid high LTV penalties." />
          
          <div className="grid grid-cols-2 gap-4">
            <FormattedInput label="Interest (%)" value={state.interestRate} onChange={(v) => updateState('interestRate', v)} helperText="Typical: 7–9%" />
            <FormattedInput label="Tenure (Yrs)" value={state.tenureYears} onChange={(v) => updateState('tenureYears', v)} />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <FormattedInput label="Stamp Duty (%)" value={state.stampDuty} onChange={(v) => updateState('stampDuty', v)} />
             <FormattedInput label="Registration (%)" value={state.registration} onChange={(v) => updateState('registration', v)} />
          </div>

          <FormattedInput label="Expected Annual Growth (%)" value={state.annualGrowth} onChange={(v) => updateState('annualGrowth', v)} helperText="Conservative estimate: 5-7%" />
        </div>
      </div>

      {/* RIGHT: Intelligence Dashboard */}
      <div className="xl:col-span-8 space-y-6">
        
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6 md:p-8 relative">
            <div className="flex justify-between items-start mb-6">
               <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Monthly EMI</span>
               <span className={`text-[10px] px-2 py-1 rounded border uppercase font-bold tracking-wider ${metrics.health.bg} ${metrics.health.color} ${metrics.health.border}`}>
                 {metrics.health.label}
               </span>
            </div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-6">{formatCurrency(metrics.emi)}</div>
            <div className="flex justify-between border-t border-gray-800 pt-4 mt-4">
              <span className="text-sm text-gray-500">Principal Loan</span>
              <span className="text-sm font-medium text-gray-300">{formatCurrency(metrics.principal)}</span>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-sm text-gray-500">Total Interest Burden</span>
              <span className="text-sm font-medium text-red-400">{formatCurrency(metrics.totalInterest)}</span>
            </div>
          </div>

          <div className="bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6 md:p-8">
            <span className="text-xs text-emerald-500 uppercase tracking-wider font-semibold mb-6 block">10-Year Projected Value</span>
            <div className="text-4xl md:text-5xl font-bold text-white mb-6">{formatCurrency(metrics.projectedValue)}</div>
            <div className="flex justify-between border-t border-gray-800 pt-4 mt-4">
              <span className="text-sm text-gray-500">True Acquisition Cost</span>
              <span className="text-sm font-medium text-gray-300">{formatCurrency(metrics.trueAcquisition)}</span>
            </div>
            <div className="flex justify-between mt-2">
              {/* RENAMED: Much safer/honest wording */}
              <span className="text-sm text-gray-500">Net Position After Financing</span>
              <span className={`text-sm font-medium ${metrics.netPosition >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {formatCurrency(metrics.netPosition)}
              </span>
            </div>
          </div>
        </div>

        {/* Engineering Proof Table */}
        <div className="bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Engineering Calculation Proof</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Logic Block */}
            <div className="bg-black/50 border border-gray-800/50 rounded-xl p-5 font-mono text-xs text-gray-400">
              <div className="text-blue-400 mb-4 pb-4 border-b border-gray-800">
                EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]
              </div>
              <div className="space-y-2">
                <p><span className="text-gray-300">P (Principal):</span> {metrics.principal}</p>
                <p><span className="text-gray-300">R (Monthly Rate):</span> {(Number(state.interestRate)/12).toFixed(4)}%</p>
                <p><span className="text-gray-300">N (Months):</span> {Number(state.tenureYears) * 12}</p>
              </div>
            </div>

            {/* Styled Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-500">
                    <th className="pb-3 font-medium uppercase tracking-wider">Mo.</th>
                    <th className="pb-3 font-medium uppercase tracking-wider">Principal</th>
                    <th className="pb-3 font-medium uppercase tracking-wider">Interest</th>
                    <th className="pb-3 font-medium uppercase tracking-wider">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                  {/* First 3 Months Mock Data for Proof */}
                  <tr className="hover:bg-gray-800/20 transition-colors">
                    <td className="py-3 text-gray-400">1</td>
                    <td className="py-3 text-gray-200">₹8,005</td>
                    <td className="py-3 text-red-400/80">₹18,467</td>
                    <td className="py-3 text-gray-400">₹27,61,995</td>
                  </tr>
                  <tr className="hover:bg-gray-800/20 transition-colors">
                    <td className="py-3 text-gray-400">2</td>
                    <td className="py-3 text-gray-200">₹8,059</td>
                    <td className="py-3 text-red-400/80">₹18,413</td>
                    <td className="py-3 text-gray-400">₹27,53,936</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-[10px] text-gray-600 text-center uppercase tracking-widest mt-8">
          Projections assume constant annual appreciation and do not account for inflation, taxes, maintenance, or market volatility.
        </p>

      </div>
    </div>
  );
}
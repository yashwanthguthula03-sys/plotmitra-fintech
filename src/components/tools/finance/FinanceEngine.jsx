import React, { useState, useEffect, useMemo } from 'react';
import { calculateLoanSchedule } from '../../../utils/financeEngine';

export default function FinanceEngine({ onUpdate, defaultPrincipal }) {
  const [isAutoSync, setIsAutoSync] = useState(true);
  const [projectCost, setProjectCost] = useState(defaultPrincipal?.toString() || '3500000');
  const [downPaymentPct, setDownPaymentPct] = useState('15');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('12');
  const [monthlyIncome, setMonthlyIncome] = useState('80000');

  useEffect(() => {
    if (defaultPrincipal && isAutoSync) {
      setProjectCost(Math.round(defaultPrincipal).toString());
    }
  }, [defaultPrincipal, isAutoSync]);

  const handleManualCostChange = (e) => {
    setIsAutoSync(false);
    setProjectCost(e.target.value.replace(/[^0-9]/g, ''));
  };

  const actualLoanPrincipal = useMemo(() => {
    const cost = parseFloat(projectCost) || 0;
    const margin = parseFloat(downPaymentPct) || 0;
    return Math.max(0, cost - (cost * (margin / 100)));
  }, [projectCost, downPaymentPct]);

  const downPaymentAmount = useMemo(() => {
    return (parseFloat(projectCost) || 0) - actualLoanPrincipal;
  }, [projectCost, actualLoanPrincipal]);

  const metrics = useMemo(() => {
    return calculateLoanSchedule(actualLoanPrincipal, rate, tenure, monthlyIncome);
  }, [actualLoanPrincipal, rate, tenure, monthlyIncome]);

  useEffect(() => {
    if (onUpdate && metrics.status === 'valid') {
      onUpdate({
        principalAmount: actualLoanPrincipal,
        interestRate: parseFloat(rate) || 0,
        tenureYears: parseInt(tenure) || 0,
        computedEMI: metrics.computedEMI,
        totalInterestPayable: metrics.totalInterestPayable,
        debtServiceRatio: metrics.foir,
        downPayment: downPaymentAmount
      });
    }
  }, [metrics, onUpdate, actualLoanPrincipal, rate, tenure, downPaymentAmount]);

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  const formatInputNumber = (val) => {
    if (!val) return '';
    if (val.toString().endsWith('.')) return new Intl.NumberFormat('en-IN').format(val.slice(0, -1)) + '.';
    return new Intl.NumberFormat('en-IN').format(val);
  };

  const displayFoir = metrics.foir < 1 && metrics.foir > 0 ? '< 1' : metrics.foir;
  const isMicroCapital = parseFloat(projectCost) < 500000 && parseFloat(projectCost) > 0;
  const isImpossibleState = metrics.foir > 65; // Severe warning threshold

  return (
    <div className="space-y-6 w-full text-gray-200 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* LEFT COLUMN: CONTROLS */}
        <div className="lg:col-span-4 space-y-5">
          {/* Surface separation: slightly lighter bg for inputs */}
          <div className="bg-[#0D111A] border border-gray-800/80 rounded-xl p-5 shadow-sm space-y-5">
            
            {/* Auto-Sync repositioned logically under the subtitle */}
            <div>
              <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wider">Funding Structure</h2>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-gray-500">Determine your required loan exposure.</p>
                <label className="flex items-center cursor-pointer gap-2 border-l border-gray-800 pl-3">
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${isAutoSync ? 'text-emerald-400' : 'text-gray-500'}`}>Auto-Sync</span>
                  <div className={`w-7 h-3.5 rounded-full relative transition-colors ${isAutoSync ? 'bg-emerald-600' : 'bg-gray-700'}`}>
                    <div className={`absolute top-0.5 left-0.5 w-2.5 h-2.5 bg-white rounded-full transition-transform ${isAutoSync ? 'translate-x-3.5' : 'translate-x-0'}`}></div>
                  </div>
                  <input type="checkbox" className="sr-only" checked={isAutoSync} onChange={() => setIsAutoSync(!isAutoSync)} />
                </label>
              </div>
            </div>

            {isMicroCapital && (
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3">
                <div className="flex gap-2 items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5 bg-orange-500"></span>
                  <p className="text-[11px] text-orange-200/90 leading-relaxed">
                    <strong>Micro-Capital Alert:</strong> Estimated project size is unusually small for standard residential financing. Consider manual override.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Total Const. Capital Required</label>
                <div className="relative">
                  <input 
                    type="text" 
                    inputMode="numeric" 
                    value={formatInputNumber(projectCost)} 
                    onChange={handleManualCostChange} 
                    className={`w-full bg-[#050505] border rounded-lg p-3 text-sm outline-none transition-colors ${isAutoSync ? 'border-emerald-900/40 text-emerald-500/70' : 'border-blue-900/60 text-gray-100 focus:border-blue-500'}`} 
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 text-xs">₹</span>
                </div>
              </div>

              <div className="bg-[#050505] border border-gray-800/60 rounded-lg p-4">
                <div className="flex justify-between items-end mb-3">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Self-Funded Down Payment</label>
                  <span className="text-sm font-black text-blue-400">{downPaymentPct}%</span>
                </div>
                <input type="range" min="10" max="100" step="5" value={downPaymentPct} onChange={(e) => setDownPaymentPct(e.target.value)} className="w-full accent-blue-500 h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer mb-3" />
                <div className="flex justify-between items-center text-[10px] font-mono border-t border-gray-800/60 pt-2">
                  <span className="text-emerald-500 font-medium">Self: {formatINR(downPaymentAmount)}</span>
                  <span className="text-blue-500 font-medium">Loan: {formatINR(actualLoanPrincipal)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Interest Rate</label>
                  <div className="relative">
                    <input type="text" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value.replace(/[^0-9.]/g, ''))} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none focus:border-blue-500" />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs">%</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Duration</label>
                  <div className="relative">
                    <input type="text" inputMode="numeric" value={tenure} onChange={(e) => setTenure(e.target.value.replace(/[^0-9]/g, ''))} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none focus:border-blue-500" />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs">Yrs</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Net Monthly Income</label>
                <div className="relative">
                  <input type="text" inputMode="numeric" value={formatInputNumber(monthlyIncome)} onChange={(e) => setMonthlyIncome(e.target.value.replace(/[^0-9]/g, ''))} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-gray-100 text-sm outline-none focus:border-blue-500" />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs">/mo</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: OUTPUTS */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Impossible State Blocking Intelligence */}
          {isImpossibleState && (
            <div className="bg-red-950/30 border border-red-900/50 rounded-xl p-4 flex gap-4 items-center">
              <div className="w-10 h-10 rounded-full bg-red-900/50 flex items-center justify-center flex-shrink-0 text-red-500 font-bold">!</div>
              <div>
                <h4 className="text-sm font-bold text-red-400">Restructure Required</h4>
                <p className="text-xs text-red-200/70 mt-0.5">The current loan structure consumes {displayFoir}% of declared income. Please increase tenure, add a co-applicant, or increase your down payment.</p>
              </div>
            </div>
          )}

          {/* Top Metrics - EMI Dominant */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className={`border ${isImpossibleState ? 'bg-red-950/10 border-red-900/30' : 'bg-gradient-to-br from-blue-900/40 to-[#0A0D14] border-blue-800/50'} p-5 rounded-xl flex flex-col justify-center shadow-lg relative overflow-hidden`}>
              {!isImpossibleState && <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>}
              <span className={`text-[11px] uppercase tracking-widest font-bold mb-2 ${isImpossibleState ? 'text-red-500' : 'text-blue-400'}`}>Monthly EMI</span>
              <span className="text-4xl font-black text-white tracking-tight">{metrics.status === 'valid' ? formatINR(metrics.computedEMI) : '-'}</span>
            </div>
            
            <div className="grid grid-rows-2 gap-4 sm:col-span-2">
              <div className="bg-[#0A0D14] border border-gray-800/60 px-5 py-4 rounded-xl flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Estimated Loan Amount</span>
                <span className="text-xl font-bold text-gray-200">{formatINR(actualLoanPrincipal)}</span>
              </div>
              <div className="bg-[#0A0D14] border border-gray-800/60 px-5 py-4 rounded-xl flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Total Interest Component</span>
                <span className="text-xl font-bold text-gray-400">{metrics.status === 'valid' ? formatINR(metrics.totalInterestPayable) : '-'}</span>
              </div>
            </div>
          </div>

          {/* Diagnostics with Risk Meter & Recommended Ranges */}
          <div className="bg-[#0B0E14] border border-gray-800/60 p-5 rounded-xl space-y-5">
            <h3 className="text-[10px] uppercase tracking-wider text-gray-400 font-bold border-b border-gray-800 pb-2">Lending Risk Assessment</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              {/* Left side: Meter and Text */}
              <div className="space-y-4 pr-0 md:pr-4">
                <div>
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Stress Meter (FOIR)</span>
                    <span className={`text-xs font-bold text-${metrics.riskColor}-400`}>{metrics.riskLevel}</span>
                  </div>
                  {/* Risk Meter Visual */}
                  <div className="w-full h-1.5 bg-gray-900 rounded-full flex overflow-hidden mb-2">
                    <div className="w-[30%] bg-emerald-500/80"></div>
                    <div className="w-[15%] bg-blue-500/80"></div>
                    <div className="w-[10%] bg-orange-500/80"></div>
                    <div className="w-[45%] bg-red-500/80"></div>
                  </div>
                  
                  <p className="text-[11px] leading-relaxed text-gray-400 mt-3">
                    Fixed Obligation to Income Ratio sits at <strong className={`text-${metrics.riskColor}-400`}>{displayFoir}%</strong>. <br/>
                    {metrics.foirText}
                  </p>
                </div>

                <div className="flex gap-3 items-start pt-2 border-t border-gray-800/50">
                   <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5 bg-blue-500"></span>
                   <p className="text-[11px] leading-relaxed text-gray-400">Loan-To-Value (LTV) sits at <strong className="text-gray-200">{100 - parseFloat(downPaymentPct)}%</strong>. Current down payment aligns with common lending thresholds.</p>
                </div>
              </div>
              
              {/* Right Side: Range Intelligence */}
              <div className="bg-[#050505] border border-gray-800/50 rounded-lg p-4 space-y-4">
                 <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold block border-b border-gray-800/60 pb-2">Indicative Borrowing Ranges</span>
                 
                 <div>
                    <span className="text-[10px] text-gray-400 block mb-0.5">Comfortable Range <span className="text-gray-600">(30-40% FOIR)</span></span>
                    <span className="text-base font-bold text-emerald-400">
                      {metrics.status === 'valid' ? `${formatINR(metrics.ranges.comfortable.min)} - ${formatINR(metrics.ranges.comfortable.max)}` : '-'}
                    </span>
                 </div>
                 <div>
                    <span className="text-[10px] text-gray-400 block mb-0.5">Aggressive Range <span className="text-gray-600">(40-50% FOIR)</span></span>
                    <span className="text-base font-bold text-orange-400">
                      {metrics.status === 'valid' ? `${formatINR(metrics.ranges.aggressive.min)} - ${formatINR(metrics.ranges.aggressive.max)}` : '-'}
                    </span>
                 </div>
              </div>
            </div>
          </div>

          {/* Amortization Table - Sticky Header Added */}
          <div className="bg-[#0A0D14] border border-gray-800/60 rounded-xl overflow-hidden flex flex-col h-[300px]">
            <div className="p-4 border-b border-gray-800/60 bg-[#0A0D14] z-20 shrink-0">
              <h3 className="text-xs font-bold text-gray-100 uppercase tracking-wider">Indicative Reducing Balance Schedule</h3>
            </div>
            <div className="overflow-y-auto overflow-x-auto bg-[#050505] grow custom-scrollbar">
              <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                <thead className="sticky top-0 bg-[#0A0D14] z-10 shadow-sm border-b border-gray-800">
                  <tr className="text-gray-500 font-bold tracking-wider uppercase text-[9px]">
                    <th className="p-3">Timeline</th>
                    <th className="p-3">Principal Repaid</th>
                    <th className="p-3">Interest Component</th>
                    <th className="p-3">Closing Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/40 font-mono text-gray-300">
                  {metrics.status === 'valid' && metrics.schedule.map((row) => (
                    <tr key={row.year} className="hover:bg-gray-900/30 transition-colors">
                      <td className="p-3 font-sans font-medium text-gray-500">Year {row.year}</td>
                      <td className="p-3 text-emerald-500/90">{formatINR(row.principalPaid)}</td>
                      <td className="p-3 text-blue-500/90">{formatINR(row.interestPaid)}</td>
                      <td className="p-3 text-gray-400">{formatINR(row.closingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
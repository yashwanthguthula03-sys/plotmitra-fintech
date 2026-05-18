import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { calculateLoanSchedule } from '../../../utils/financeEngine';

export default function FinanceEngine({ onUpdate, defaultPrincipal }) {
  // Catch the target budget directly from Step 2 dynamically, fallback to 35L
  const [principal, setPrincipal] = useState(defaultPrincipal?.toString() || '3500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('20');
  const [monthlyIncome, setMonthlyIncome] = useState('100000'); // Benchmarking input

  // Auto-sync principal if user modifies structural parameters in Step 2
  useEffect(() => {
    if (defaultPrincipal) {
      setPrincipal(Math.round(defaultPrincipal).toString());
    }
  }, [defaultPrincipal]);

  const metrics = useMemo(() => {
    return calculateLoanSchedule(principal, rate, tenure, monthlyIncome);
  }, [principal, rate, tenure, monthlyIncome]);

  useEffect(() => {
    if (onUpdate && metrics.status === 'valid') {
      onUpdate({
        principalAmount: parseFloat(principal) || 0,
        interestRate: parseFloat(rate) || 0,
        tenureYears: parseInt(tenure) || 0,
        computedEMI: metrics.computedEMI,
        totalInterestPayable: metrics.totalInterestPayable,
        debtServiceRatio: metrics.foir
      });
    }
  }, [metrics, onUpdate, principal, rate, tenure]);

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 w-full text-gray-200 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* LEFT COLUMN: PARAMETERS */}
        <div className="lg:col-span-4 space-y-5">
          {/* Construction Capital Bridge Context */}
          <div className="bg-emerald-950/20 border border-emerald-900/50 rounded-xl p-4 sm:p-5">
            <h2 className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-2">Estimated Capital Required</h2>
            <span className="text-xl sm:text-2xl font-black text-emerald-400">{formatINR(defaultPrincipal || 3600000)}</span>
            <p className="text-[11px] text-gray-500 mt-1">Derived construction outlay passed directly from calculation modules.</p>
          </div>

          {/* Form Stack */}
          <div className="bg-[#0A0D14] border border-gray-800/60 rounded-xl p-5 shadow-sm space-y-4">
            <div>
              <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wider">Loan Parameters</h2>
              <p className="text-xs text-gray-500 mt-0.5">Configure lending variables.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Target Borrowed Principal</label>
                <div className="relative">
                  <input type="text" inputMode="numeric" value={principal} onChange={(e) => setPrincipal(e.target.value.replace(/[^0-9]/g, ''))} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-2.5 text-gray-100 text-sm outline-none focus:border-blue-500" />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">₹</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Interest Rate</label>
                  <div className="relative">
                    <input type="text" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value.replace(/[^0-9.]/g, ''))} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-2.5 text-gray-100 text-sm outline-none" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">%</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Duration</label>
                  <div className="relative">
                    <input type="text" inputMode="numeric" value={tenure} onChange={(e) => setTenure(e.target.value.replace(/[^0-9]/g, ''))} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-2.5 text-gray-100 text-sm outline-none" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">Yrs</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Self-Reported Net Income (Mo.)</label>
                <div className="relative">
                  <input type="text" inputMode="numeric" value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value.replace(/[^0-9]/g, ''))} className="w-full bg-[#050505] border border-gray-800 rounded-lg p-2.5 text-gray-100 text-sm outline-none focus:border-blue-500" />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">/mo</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REPAYMENT GRAPHICS & OUTLAYS */}
        <div className="lg:col-span-8 space-y-5">
          {/* Main Financial Outlays */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-between col-span-2 sm:col-span-1">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Monthly Loan EMI</span>
              <span className="text-xl sm:text-2xl font-black text-blue-400">{metrics.status === 'valid' ? formatINR(metrics.computedEMI) : '-'}</span>
            </div>
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Total Interest</span>
              <span className="text-lg sm:text-xl font-bold text-gray-200">{metrics.status === 'valid' ? formatINR(metrics.totalInterestPayable) : '-'}</span>
            </div>
            <div className="bg-[#0A0D14] border border-gray-800/60 p-4 rounded-xl flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Total Outlay</span>
              <span className="text-lg sm:text-xl font-bold text-gray-200">{metrics.status === 'valid' ? formatINR(metrics.totalOutlay) : '-'}</span>
            </div>
          </div>

          {/* Table Matrix: Eliminates horizontal scroll on mobile viewports */}
          <div className="bg-[#0A0D14] border border-gray-800/60 rounded-xl p-4 sm:p-5 space-y-4">
            <div>
              <h3 className="text-xs font-bold text-gray-100 uppercase tracking-wider">Indicative Reducing Balance Schedule</h3>
              <p className="text-[11px] text-gray-500 mt-0.5">Yearly principal vs interest reduction breakdown mappings.</p>
            </div>

            <div className="w-full overflow-x-auto rounded-lg border border-gray-800/40 bg-[#050505]">
              <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-500 font-bold tracking-wider uppercase text-[10px]">
                    <th className="p-3">Timeline</th>
                    <th className="p-3">Principal Restitution</th>
                    <th className="p-3">Interest Premium</th>
                    <th className="p-3">Closing Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/40 font-mono text-gray-300">
                  {metrics.status === 'valid' && metrics.schedule.slice(0, 8).map((row) => (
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

          {/* Planning Implications Panel */}
          <div className="bg-[#050505] border border-gray-800/60 p-5 rounded-xl space-y-3">
            <h3 className="text-[10px] uppercase tracking-wider text-gray-400 font-bold border-b border-gray-800 pb-1.5">Lending Risk Notes</h3>
            <div className="space-y-3 pt-1">
              {metrics.status === 'valid' && metrics.insights.map((insight, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5 ${insight.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'}`}></span>
                  <p className="text-[11px] leading-relaxed text-gray-400">{insight.text}</p>
                </div>
              ))}
              {metrics.status !== 'valid' && <p className="text-xs text-gray-500 italic">Enter parameters to initialize indicative credit parsing.</p>}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
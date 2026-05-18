import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { calculateMortgageMetrics } from '../../../utils/financeUtils';
import { SanitizedFinInput } from './FinanceInputs';
import { FinanceMetrics } from './FinanceMetrics';
import { AmortizationTable } from './AmortizationTable';

export default function FinanceEngine() {
  const [loanAmount, setLoanAmount] = useState('3500000'); // Baseline ₹35 Lakhs default
  const [interestRate, setInterestRate] = useState('8.5'); // Baseline SBI/HDFC Index default
  const [tenureYears, setTenureYears] = useState('20');    // Baseline 20 Years default

  // Step 4: Core mathematical execution decoupled directly to centralized utility engine
  const metrics = useMemo(() => {
    return calculateMortgageMetrics(loanAmount, interestRate, tenureYears);
  }, [loanAmount, interestRate, tenureYears]);

  return (
    <div className="space-y-6 w-full text-gray-200 font-sans">
      
      {/* Primary Financial Workspace Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 w-full">
        
        {/* Input Parameters Control Panel */}
        <div className="xl:col-span-4 bg-[#0A0D14] border border-gray-800/60 rounded-xl p-5 shadow-sm h-fit space-y-4">
          <div>
            <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wider">Loan Parameters</h2>
            <p className="text-xs text-gray-500 mt-0.5">Configure target lending terms to evaluate exposure metrics.</p>
          </div>

          <SanitizedFinInput 
            label="Principal Loan Amount" 
            value={loanAmount} 
            onChange={setLoanAmount} 
            placeholder="0" 
            suffix="₹" 
            maxLimit={99000000} // Capped safely at ₹9.9 Crores to avoid overflow rendering limits
          />

          <SanitizedFinInput 
            label="Interest Rate (p.a.)" 
            value={interestRate} 
            onChange={setInterestRate} 
            placeholder="0.00" 
            suffix="%" 
            maxLimit={30} // 30% Absolute historical risk ceiling boundary
          />

          <SanitizedFinInput 
            label="Duration / Tenure" 
            value={tenureYears} 
            onChange={setTenureYears} 
            placeholder="0" 
            suffix="Yrs" 
            maxLimit={40} // 40-year statutory repayment maximum threshold
          />
        </div>

        {/* Live Metrics Monitoring & Schedules */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Responsive Metrics Stress-Tested Output Cards */}
          <FinanceMetrics 
            emi={metrics.emi} 
            totalInterest={metrics.totalInterest} 
            totalPayment={metrics.totalPayment} 
          />

          {/* Balanced Visual Composition Ratio Bar */}
          {metrics.emi > 0 && (
            <div className="p-4 bg-[#0A0D14] border border-gray-800/60 rounded-xl space-y-2.5 shadow-sm">
              <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-gray-500">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Borrowed Principal</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Total Interest Premium</span>
              </div>
              <div className="w-full h-2.5 bg-gray-900 rounded-full overflow-hidden flex">
                <motion.div animate={{ width: `${metrics.principalPct}%` }} className="h-full bg-emerald-600" />
                <motion.div animate={{ width: `${metrics.interestPct}%` }} className="h-full bg-blue-600" />
              </div>
            </div>
          )}

          {/* Chronological Annual Reducing Amortization Schedule Table */}
          <AmortizationTable 
            loanAmount={loanAmount} 
            interestRate={interestRate} 
            tenureYears={tenureYears} 
            emi={metrics.emi} 
          />
        </div>
      </div>

      {/* Simplified, Transparent Methodological Framework Footnote Section */}
      <div className="bg-[#0A0D14]/40 border border-gray-800/60 rounded-xl p-5 text-xs text-gray-400 space-y-3 leading-relaxed max-w-4xl mx-auto">
        <h3 className="text-[10px] font-bold text-gray-200 uppercase tracking-wider">Calculation Methodology Guidelines</h3>
        <p className="text-gray-500">
          Monthly loan amortizations execute via a standard reducing balance mathematical model where internal parameters derive from:
        </p>
        <div className="p-3 bg-[#050505] border border-gray-800/80 rounded-lg font-mono text-blue-400 text-center text-xs">
          {"EMI = [P x r x (1+r)^n] / [(1+r)^n - 1]"}
        </div>
        <p className="text-[11px] text-gray-500 font-medium">
          Where: <strong>P</strong> represents the principal borrowed amount, <strong>r</strong> represents the periodic flat monthly rate calculated as (Annual Rate / 12 / 100), and <strong>n</strong> represents the accumulated monthly durations calculated as (Tenure Years x 12).
        </p>
      </div>

    </div>
  );
}
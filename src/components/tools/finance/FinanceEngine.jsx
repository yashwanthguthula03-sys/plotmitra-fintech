import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SanitizedFinInput } from './FinanceInputs';
import { FinanceMetrics } from './FinanceMetrics';
import { AmortizationTable } from './AmortizationTable';

export default function FinanceEngine() {
  const [loanAmount, setLoanAmount] = useState('3500000'); // Baseline ₹35L
  const [interestRate, setInterestRate] = useState('8.5'); // Baseline SBI / HDFC Index
  const [tenureYears, setTenureYears] = useState('20');

  // Absolute Math Matrix Engine
  const metrics = useMemo(() => {
    const P = parseFloat(loanAmount) || 0;
    const annualR = parseFloat(interestRate) || 0;
    const totalYears = parseInt(tenureYears) || 0;
    const N = totalYears * 12;

    if (P <= 0 || annualR <= 0 || N <= 0) {
      return { emi: 0, totalPayment: 0, totalInterest: 0, interestPct: 0, principalPct: 0 };
    }

    const r = (annualR / 12) / 100;
    const factor = Math.pow(1 + r, N);
    
    const emi = (P * r * factor) / (factor - 1);
    const totalPayment = emi * N;
    const totalInterest = totalPayment - P;

    const interestPct = (totalInterest / totalPayment) * 100;
    const principalPct = (P / totalPayment) * 100;

    return { emi, totalPayment, totalInterest, interestPct, principalPct };
  }, [loanAmount, interestRate, tenureYears]);

  return (
    <div className="space-y-8 w-full text-gray-200">
      
      {/* Interactive Operational App Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 font-sans w-full">
        
        {/* Parametric Inputs Matrix */}
        <div className="xl:col-span-4 bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6 shadow-xl h-fit space-y-5">
          <div>
            <h2 className="text-base font-semibold text-gray-100 tracking-tight mb-1">Mortgage Strategy</h2>
            <p className="text-xs text-gray-500">Configure debt metrics profile.</p>
          </div>

          <SanitizedFinInput 
            label="Principal Loan Capital" 
            value={loanAmount} 
            onChange={setLoanAmount} 
            placeholder="0" 
            suffix="₹" 
            maxLimit={990000000} // Cap at ₹99 Crores max stress threshold
          />

          <SanitizedFinInput 
            label="Interest Rate (Nominal Compounding)" 
            value={interestRate} 
            onChange={setInterestRate} 
            placeholder="0.00" 
            suffix="%" 
            maxLimit={35} // Absolute limit tracking
          />

          <SanitizedFinInput 
            label="Amortization Period (Tenure)" 
            value={tenureYears} 
            onChange={setTenureYears} 
            placeholder="0" 
            suffix="Yrs" 
            maxLimit={40} // Strict housing limits cap
          />
        </div>

        {/* Dashboard Analytics Framework Panels */}
        <div className="xl:col-span-8 space-y-6">
          <FinanceMetrics 
            emi={metrics.emi} 
            totalInterest={metrics.totalInterest} 
            totalPayment={metrics.totalPayment} 
          />

          {/* Graphical Outlay Composition Summary */}
          {metrics.emi > 0 && (
            <div className="p-5 bg-[#0A0D14] border border-gray-800/50 rounded-2xl space-y-3 shadow-xl">
              <div className="flex justify-between items-center text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Borrowed Capital Ratio</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Accumulated Interest Premium</span>
              </div>
              <div className="w-full h-3 bg-gray-900 rounded-full overflow-hidden flex">
                <motion.div animate={{ width: `${metrics.principalPct}%` }} className="h-full bg-emerald-500" />
                <motion.div animate={{ width: `${metrics.interestPct}%` }} className="h-full bg-blue-500" />
              </div>
            </div>
          )}

          <AmortizationTable 
            loanAmount={loanAmount} 
            interestRate={interestRate} 
            tenureYears={tenureYears} 
            emi={metrics.emi} 
          />
        </div>
      </div>

      {/* =========================================================================
          HIGH-DENSITY SEMANTIC SEO REFERENCE PANEL (Guards from shallow content flags)
          ========================================================================= */}
      <hr className="border-gray-800/60" />
      
      <article className="bg-[#0A0D14]/40 border border-gray-800/40 rounded-2xl p-6 lg:p-8 text-xs lg:text-sm text-gray-400 space-y-6 leading-relaxed max-w-4xl mx-auto">
        <section className="space-y-3">
          <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider">Mathematical Proof & Structural Transparency</h3>
          <p>
            This finance application calculates values using the standard reducing balance loan formula for amortized liabilities. Payments are split into monthly interest calculations based on outstanding debt, while remaining funds directly pay down the underlying principal.
          </p>
          <div className="py-4 flex items-center justify-center bg-[#050505] border border-gray-800 rounded-xl my-2 font-mono text-blue-400 text-sm">
  {"EMI = [P x r x (1+r)^n] / [(1+r)^n - 1]"}
</div>
          <p className="text-[11px] text-gray-500 font-medium">
  Where: <strong>P</strong> represents the principal loan amount, <strong>r</strong> represents the monthly flat periodic interest rate derived via <strong>(Annual Rate / (12 x 100))</strong>, and <strong>n</strong> represents total monthly compound iterations calculated as <strong>Years x 12</strong>.
</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-gray-800/40">
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-200">How Reducing Balance Math Benefits Borrowers</h4>
            <p className="text-xs text-gray-500">
              Unlike archaic flat-rate loan schedules that bill interest over the initial borrowed capital across the full lifecycle, this engine applies a reducing balance architecture. Every single month, your processed principal reduction cuts down the underlying capital pool, ensuring subsequent interest checks apply strictly against your diminishing residual balance.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-200">Fixed vs. Floating Interest Mechanics in India</h4>
            <p className="text-xs text-gray-500">
              Most home financing pipelines throughout India utilize floating-rate mechanisms tied explicitly to external benchmarks like the RBI Repo-Linked Lending Rate (RLLR). While fixed frameworks yield predictable repayment trajectories, floating options update dynamically alongside shifting macroeconomic indexes, modifying total amortized tenures unless EMIs are adjusted.
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
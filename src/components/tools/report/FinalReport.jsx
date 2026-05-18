import React, { useState } from 'react';

export default function FinalReport({ plot = {}, construction = {}, finance = {} }) {
  const [isCompiling, setIsCompiling] = useState(false);

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val || 0);

  const handlePrintRequest = () => {
    setIsCompiling(true);
    setTimeout(() => {
      window.print();
      setIsCompiling(false);
    }, 600); // Slight delay simulates asynchronous document generation
  };

  const getDebtHealthMetrics = (ratio) => {
    if (ratio <= 30) return { label: "CONSERVATIVE", note: "EMI aligns with standard institutional debt-to-income benchmarks." };
    if (ratio <= 45) return { label: "MODERATE", note: "Standard commercial exposure profile. Verification required." };
    return { label: "HIGH", note: "Exceeds standard 45% FOIR threshold. Guarantor may be required." };
  };

  const health = getDebtHealthMetrics(finance.debtServiceRatio || 28.4);

  return (
    <div className="space-y-6 w-full text-gray-200 font-sans max-w-4xl mx-auto px-2 sm:px-0">
      
      {/* CRITICAL PRINT STYLES: 
        This style block forces the browser to treat this as a formal A4 document, 
        removes margins, hides URLs, and enforces serif typography.
      */}
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 15mm 20mm; }
          body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; background: white !important; }
          /* Enforce rigid consultancy-grade typography */
          .document-print { font-family: "Times New Roman", Times, serif !important; color: #000 !important; }
          .document-print * { border-color: #000 !important; }
          /* Prevent awkward page breaks inside critical sections */
          .avoid-break { page-break-inside: avoid; break-inside: avoid; }
        }
      `}</style>

      {/* Web Utility Bar (Hidden on Print) */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden bg-[#0A0D14] border border-gray-800/60 p-5 rounded-xl w-full">
        <div>
          <h2 className="text-xs font-bold text-gray-200 uppercase tracking-wider">Dossier Ready for Export</h2>
          <p className="text-xs text-gray-500 mt-0.5">Review indicative breakdown before generating the formal PDF document.</p>
        </div>
        <button onClick={handlePrintRequest} disabled={isCompiling} className="w-full sm:w-auto px-6 py-2.5 bg-gray-100 hover:bg-white text-black disabled:bg-gray-800 disabled:text-gray-500 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
          {isCompiling ? (
             <><svg className="animate-spin h-3.5 w-3.5 text-current" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> Compiling Document...</>
          ) : "Generate Official PDF"}
        </button>
      </div>

      {/* Main Document Body (Transforms to rigid Serif structure on print) */}
      <div className="document-print bg-[#0A0D14] border border-gray-800/60 rounded-xl p-6 sm:p-8 shadow-sm print:shadow-none print:border-none print:p-0 print:bg-white">
        
        {/* Institutional Header */}
        <header className="flex justify-between items-end border-b border-gray-800/60 pb-5 print:border-b-2 print:border-black print:pb-4 mb-6 print:mb-8">
          <div className="space-y-1">
            <span className="text-[9px] uppercase font-bold tracking-widest text-blue-500 block print:text-black print:text-[10px] print:font-bold">PRELIMINARY VALUATION REPORT</span>
            <h1 className="text-xl font-bold tracking-tight text-gray-100 print:text-black print:text-3xl print:font-bold print:uppercase tracking-wide">Property Dossier</h1>
            <p className="text-xs text-gray-500 font-medium print:text-black print:text-[12px] print:mt-2">Site Designation: <strong>{plot.location}</strong></p>
          </div>
          <div className="text-right text-xs space-y-1 print:text-[11px]">
            <h2 className="font-bold text-gray-300 uppercase tracking-wider print:text-black print:text-[14px]">PlotMitra PropTech</h2>
            <p className="text-gray-500 print:text-black">Date: {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
            <p className="text-gray-500 print:text-black">Ref: PM-{new Date().getFullYear()}-{Math.floor(1000 + Math.random() * 9000)}</p>
          </div>
        </header>

        {/* Executive Summary (Formal Grid) */}
        <div className="avoid-break mb-8 print:mb-10">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-800 pb-2 mb-4 print:text-black print:text-[14px] print:border-black">Executive Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-gray-800/80 bg-[#050505] rounded-xl print:bg-transparent print:border-black print:rounded-none">
            <div className="p-4 border-b sm:border-b-0 sm:border-r border-gray-800/80 print:border-black">
              <span className="text-[9px] uppercase tracking-wider font-bold text-gray-500 block print:text-black print:text-[10px]">Leverage Classification</span>
              <span className="text-sm font-bold block mt-1 text-gray-200 print:text-black print:text-[14px]">{health.label}</span>
            </div>
            <div className="p-4 border-b sm:border-b-0 sm:border-r border-gray-800/80 print:border-black">
              <span className="text-[9px] uppercase tracking-wider font-bold text-gray-500 block print:text-black print:text-[10px]">Estimated FOIR</span>
              <span className="text-sm font-bold text-gray-200 block mt-1 print:text-black print:text-[14px]">{finance.debtServiceRatio || 28.4}%</span>
            </div>
            <div className="p-4">
              <span className="text-[9px] uppercase tracking-wider font-bold text-gray-500 block print:text-black print:text-[10px]">Assessment Notes</span>
              <span className="text-[11px] text-gray-400 block mt-1 print:text-black leading-tight print:text-[12px]">{health.note}</span>
            </div>
          </div>
        </div>

        {/* Detailed Breakdowns (Monochrome strict layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 print:gap-12 mb-8 print:mb-12">
          
          <div className="avoid-break space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-800 pb-2 mb-3 print:text-black print:text-[14px] print:border-black">I. Spatial Parameters</h3>
              <div className="space-y-2 text-xs print:text-[13px]">
                <div className="flex justify-between print:border-b print:border-black print:border-dotted print:pb-1"><span className="text-gray-500 print:text-black">Gross Area (Sq. Yards)</span> <span className="font-bold text-gray-300 print:text-black">{(plot.areaSqYds || 115).toFixed(2)}</span></div>
                <div className="flex justify-between print:border-b print:border-black print:border-dotted print:pb-1"><span className="text-gray-500 print:text-black">Gross Area (Sq. Feet)</span> <span className="font-bold text-gray-300 print:text-black">{(plot.areaSqFt || 1035).toFixed(1)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500 print:text-black">Zoning Classification</span> <span className="text-gray-400 print:text-black">Residential Plot</span></div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-800 pb-2 mb-3 print:text-black print:text-[14px] print:border-black">II. Construction Projections</h3>
              <div className="space-y-2 text-xs print:text-[13px]">
                <div className="flex justify-between print:border-b print:border-black print:border-dotted print:pb-1"><span className="text-gray-500 print:text-black">Proposed Built-up Area</span> <span className="font-bold text-gray-300 print:text-black">{(construction.builtAreaSqFt || 1500)} sq.ft</span></div>
                <div className="flex justify-between print:border-b print:border-black print:border-dotted print:pb-1"><span className="text-gray-500 print:text-black">Material Specification</span> <span className="font-bold text-gray-300 print:text-black">{construction.tierClass || "Premium Class"}</span></div>
                <div className="flex justify-between"><span className="text-gray-500 print:text-black font-bold">Estimated Capital Outlay</span> <span className="font-bold text-gray-100 print:text-black">{formatINR(construction.totalEstimatedCost || 3600000)}</span></div>
              </div>
            </div>
          </div>

          <div className="avoid-break">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-800 pb-2 mb-3 print:text-black print:text-[14px] print:border-black">III. Capital & Liability Exposure</h3>
            <div className="border border-gray-800/80 bg-[#050505] rounded-xl p-5 print:bg-transparent print:border-2 print:border-black print:rounded-none">
              <div className="space-y-3 text-xs print:text-[13px]">
                <div className="flex justify-between items-center border-b border-gray-800/40 pb-2 print:border-black print:border-solid">
                  <span className="text-gray-500 print:text-black">Intended Loan Principal</span>
                  <span className="font-bold text-gray-300 print:text-black">{formatINR(finance.principalAmount || 3500000)}</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-800/40 pb-2 print:border-black print:border-solid">
                  <span className="text-gray-500 print:text-black">Cumulative Interest</span>
                  <span className="font-bold text-gray-300 print:text-black">{formatINR(finance.totalInterestPayable || 3789715)}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-gray-300 font-bold print:text-black print:uppercase print:tracking-wider">Equated Monthly Installment</span>
                  <span className="font-bold text-blue-400 print:text-black print:text-[16px]">{formatINR(finance.computedEMI || 30374)} / mo</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Institutional Disclaimers (Pushed to bottom, avoiding breaks) */}
        <section className="avoid-break border-t border-gray-800/60 pt-6 print:border-t-2 print:border-black print:pt-4">
          <h4 className="text-[9px] font-bold uppercase tracking-wider text-gray-500 print:text-black print:text-[11px] mb-2">IV. Methodology & Regulatory Disclaimers</h4>
          <p className="text-[11px] text-gray-400 leading-relaxed print:text-black print:text-[10px] print:text-justify print:leading-normal">
            Repayment metrics are modelled utilizing standard monthly reducing balance algorithms utilized by scheduled commercial banks. Material resource parameters constitute baseline approximations reflecting prevailing localized pricing index trends. This document constitutes an indicative pre-feasibility planning estimate and must be independently validated through official institutional underwriting processes, statutory site clearances, and physical verification protocols executed by certified land surveyors.
          </p>
        </section>

      </div>
    </div>
  );
}
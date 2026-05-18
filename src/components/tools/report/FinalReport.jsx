import React from 'react';

export default function FinalReport({ plot, construction, finance }) {
  // Formatting Helpers
  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  const formatNumber = (val) => new Intl.NumberFormat('en-IN').format(val);

  // Safe data extraction
  const safeAreaSqFt = plot?.areaSqFt || 0;
  const safeAreaSqYds = safeAreaSqFt / 9;
  const foir = finance?.debtServiceRatio || 0;
  
  // Determine Leverage Classification
  let leverageClass = "MODERATE";
  if (foir > 40) leverageClass = "HIGH EXPOSURE";
  if (foir < 30) leverageClass = "CONSERVATIVE";

  // Generate a mock reference number for the report
  const reportRef = `PM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  return (
    <div className="w-full text-gray-200 font-sans space-y-6">
      
      {/* DOSSIER EXPORT HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0A0D14] border border-gray-800/60 p-4 sm:p-5 rounded-xl shadow-sm">
        <div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Dossier Ready For Export</span>
          <p className="text-xs text-gray-500">Review indicative breakdown before generating the formal PDF document.</p>
        </div>
        {/* Update 1: Legal Semantics Button */}
        <button className="bg-white text-black px-6 py-2.5 rounded-lg text-sm font-bold shadow-md hover:bg-gray-200 transition-colors whitespace-nowrap">
          Export Feasibility Report
        </button>
      </div>

      {/* MAIN REPORT CONTAINER */}
      <div className="bg-[#0A0D14] border border-gray-800/60 rounded-xl p-6 sm:p-8 shadow-sm">
        
        {/* Report Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start border-b border-gray-800 pb-6 mb-6 gap-4">
          <div>
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider block mb-1">Preliminary Valuation Report</span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-100 tracking-tight">Property Dossier</h1>
            <p className="text-xs text-gray-400 mt-1">Site Designation: {plot?.location || 'Hyderabad, Telangana'}</p>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">PlotMitra PropTech</span>
            <span className="text-xs text-gray-400 block mt-1">Date: {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
            <span className="text-xs text-gray-400 block">Ref: {reportRef}</span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-8 border border-gray-800 rounded-lg overflow-hidden bg-[#050505]">
          <h3 className="text-[10px] uppercase tracking-wider text-gray-500 font-bold bg-[#0A0D14] border-b border-gray-800 px-4 py-2">Executive Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            <div className="p-4 border-b md:border-b-0 md:border-r border-gray-800 flex flex-col justify-center bg-[#0A0D14]">
              <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold mb-1">Leverage Classification</span>
              <span className={`text-sm font-bold ${leverageClass === 'HIGH EXPOSURE' ? 'text-red-400' : 'text-gray-200'}`}>{leverageClass}</span>
            </div>
            <div className="p-4 border-b md:border-b-0 md:border-r border-gray-800 flex flex-col justify-center bg-[#0A0D14]">
              <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold mb-1">Estimated FOIR</span>
              <span className="text-sm font-bold text-gray-200">{foir}%</span>
            </div>
            {/* Update 2: Assessment Notes */}
            <div className="p-4 flex flex-col justify-center">
              <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold mb-1">Assessment Notes</span>
              <span className="text-xs text-gray-300">Municipal setback validation recommended prior to permit filing.</span>
            </div>
          </div>
        </div>

        {/* Core Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Column */}
          <div className="space-y-8">
            {/* I. Spatial Parameters */}
            <div>
              <h3 className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-3 border-b border-gray-800 pb-2">I. Spatial Parameters</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Gross Area (Sq. Yards)</span>
                  <span className="text-gray-200 font-mono">{formatNumber(Math.round(safeAreaSqYds))}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Gross Area (Sq. Feet)</span>
                  <span className="text-gray-200 font-mono">{formatNumber(Math.round(safeAreaSqFt))}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Zoning Classification</span>
                  <span className="text-gray-200 font-medium">Residential Plot</span>
                </div>
              </div>
            </div>

            {/* II. Construction Projections */}
            <div>
              <h3 className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-3 border-b border-gray-800 pb-2">II. Construction Projections</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Proposed Built-up Area</span>
                  <span className="text-gray-200 font-mono">{formatNumber(construction?.builtAreaSqFt || 0)} <span className="text-gray-500 font-sans text-[10px]">sq.ft</span></span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Material Specification</span>
                  <span className="text-gray-200 font-medium">{construction?.tierClass || 'Premium Finish'}</span>
                </div>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-800/50">
                  <span className="text-gray-400 font-bold">Estimated Capital Outlay</span>
                  <span className="text-gray-200 font-bold">{formatINR(construction?.totalEstimatedCost || 0)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div>
            {/* III. Capital & Liability Exposure */}
            <h3 className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-3 border-b border-gray-800 pb-2">III. Capital & Liability Exposure</h3>
            <div className="bg-[#050505] border border-gray-800 rounded-lg p-5 space-y-4 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Intended Loan Principal</span>
                <span className="text-gray-200 font-mono">{formatINR(finance?.principalAmount || 0)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Cumulative Interest</span>
                <span className="text-gray-200 font-mono">{formatINR(finance?.totalInterestPayable || 0)}</span>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-800 font-bold">
                <span className="text-gray-300">Equated Monthly Installment</span>
                <span className="text-blue-400 text-sm">
                  {formatINR(finance?.computedEMI || 0)} <span className="text-[10px] text-blue-500/60 font-medium">/ mo</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Update 3: Methodology & Regulatory Limitations Grid */}
        <div className="mt-10 border-t border-gray-800 pt-6">
          <h4 className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-4">Methodology & Regulatory Limitations</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[10px] leading-relaxed text-gray-400">
            <div>
              <strong className="text-gray-300 block mb-1">I. Spatial Approximations</strong>
              Material resource parameters and spatial footprints constitute baseline approximations reflecting prevailing localized zoning trends. Not to be used as architectural schematics.
            </div>
            <div>
              <strong className="text-gray-300 block mb-1">II. Financial Modelling</strong>
              Repayment metrics are modelled utilizing standard monthly reducing balance algorithms. Rates are indicative and subject to commercial bank underwriting and credit scores.
            </div>
            <div>
              <strong className="text-gray-300 block mb-1">III. Validation Requirements</strong>
              This document constitutes an indicative pre-feasibility estimate. It must be independently validated through official physical verification protocols executed by certified surveyors.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
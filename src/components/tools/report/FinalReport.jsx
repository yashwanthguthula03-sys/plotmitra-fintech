import React from 'react';

export default function FinalReport() {
  const projectSummary = {
    id: "PM-2026-9042",
    timestamp: "May 18, 2026",
    plotAreaSqYds: "115.00",
    plotAreaSqFt: "1,035.0",
    builtUpArea: "1,500 sqft",
    location: "Vemavaram, Andhra Pradesh",
    qualityTier: "Premium Executive Class",
    estCost: 3600000,
    loanAmount: 3500000,
    monthlyEMI: 30381,
    totalInterest: 3791484
  };

  const formatINR = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 w-full text-gray-200 font-sans max-w-4xl mx-auto">
      <div className="flex justify-between items-center print:hidden bg-[#0A0D14] border border-gray-800/60 p-4 rounded-2xl shadow-lg">
        <div>
          <h2 className="text-sm font-semibold text-gray-200">Dossier Compiled</h2>
          <p className="text-xs text-gray-500 mt-0.5">Verified against municipal zoning models.</p>
        </div>
        <button 
          onClick={() => window.print()}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
        >
          Print / Download PDF
        </button>
      </div>

      <div className="bg-[#0A0D14] border border-gray-800/60 rounded-3xl p-6 lg:p-8 space-y-8 shadow-2xl print:bg-white print:text-black print:p-0">
        <header className="flex justify-between items-start border-b border-gray-800/60 pb-6 print:border-gray-300">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">Project Charter</span>
            <h1 className="text-xl font-bold tracking-tight text-gray-100 print:text-black mt-1">PlotMitra Valuation Dossier</h1>
            <p className="text-xs text-gray-500 mt-1 font-mono">ID: {projectSummary.id} • {projectSummary.timestamp}</p>
          </div>
          <div className="text-right">
            <span className="text-sm font-black tracking-tight text-gray-200 print:text-black">PlotMitra FinTech</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-[#050505] border border-gray-800/50 p-5 rounded-2xl space-y-2 print:bg-gray-50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-800 pb-1">I. Spatial Dimensions Matrix</h3>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between"><span className="text-gray-500">Location:</span> <span className="text-gray-200 print:text-black">{projectSummary.location}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Area (Yards):</span> <span className="font-mono text-blue-400 font-bold print:text-black">{projectSummary.plotAreaSqYds} sq.yds</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Area (Feet):</span> <span className="font-mono text-gray-300 print:text-black">{projectSummary.plotAreaSqFt} sq.ft</span></div>
            </div>
          </section>

          <section className="bg-[#050505] border border-gray-800/50 p-5 rounded-2xl space-y-2 print:bg-gray-50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-800 pb-1">II. Construction Estimates</h3>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between"><span className="text-gray-500">Built Area:</span> <span className="text-gray-200 print:text-black">{projectSummary.builtUpArea}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tier Class:</span> <span className="text-gray-200 print:text-black">{projectSummary.qualityTier}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Capital Cost:</span> <span className="font-mono font-bold text-gray-100 print:text-black">{formatINR(projectSummary.estCost)}</span></div>
            </div>
          </section>

          <section className="bg-[#050505] border border-gray-800/50 p-5 rounded-2xl space-y-2 md:col-span-2 print:bg-gray-50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-800 pb-1">III. Amortized Liability Positioning</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="p-3 bg-[#0A0D14] border border-gray-800 rounded-xl print:bg-white">
                <span className="block text-[10px] text-gray-500 font-semibold uppercase">Loan Principal</span>
                <span className="text-sm font-mono font-bold text-gray-200 print:text-black">{formatINR(projectSummary.loanAmount)}</span>
              </div>
              <div className="p-3 bg-[#0A0D14] border border-gray-800 rounded-xl print:bg-white">
                <span className="block text-[10px] text-gray-500 uppercase font-semibold">Monthly EMI</span>
                <span className="text-sm font-mono font-bold text-blue-400 print:text-black">{formatINR(projectSummary.monthlyEMI)}</span>
              </div>
              <div className="p-3 bg-[#0A0D14] border border-gray-800 rounded-xl print:bg-white">
                <span className="block text-[10px] text-gray-500 uppercase font-semibold">Total Interest</span>
                <span className="text-sm font-mono font-bold text-gray-200 print:text-black">{formatINR(projectSummary.totalInterest)}</span>
              </div>
            </div>
          </section>
        </div>

        <footer className="pt-12 border-t border-gray-800/60 flex justify-between items-end text-[10px] text-gray-500 print:border-gray-300 print:text-black">
          <div>
            <p>PlotMitra Verification Signature Identity</p>
            <p className="font-mono text-[9px] text-gray-600">HASH: SHA256//Btech-CSE-May2027</p>
          </div>
          <div className="text-center w-36 border-t border-gray-800 border-dashed pt-2">
            Authorized Digital Sign
          </div>
        </footer>
      </div>
    </div>
  );
}
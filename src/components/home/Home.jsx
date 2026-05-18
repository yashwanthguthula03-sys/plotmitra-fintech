import React from 'react';
import { motion } from 'framer-motion';

export default function Home({ onStart }) {
  return (
    <div className="w-full text-gray-200 font-sans pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-20 pb-24 sm:pt-32 sm:pb-32 px-4 sm:px-6 lg:px-8 border-b border-gray-800/60 bg-[#05070A]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600/5 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/30 border border-blue-900/50 text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              Indicative Planning Intelligence
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-100 tracking-tight leading-tight mb-6"
          >
            Connect spatial geometry, construction outlay, and financial leverage.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            A unified workflow platform built for land buyers, independent builders, and planners. Stop using disconnected calculators. Start using indicative decision intelligence.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button 
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold tracking-wide transition-all shadow-lg shadow-blue-900/20 border-none cursor-pointer"
            >
              Start Planning Workflow
            </button>
            <span className="text-xs font-mono text-gray-600 mt-2 sm:mt-0 sm:ml-2">Auto-saves locally</span>
          </motion.div>
        </div>
      </section>

      {/* 2. THE PIPELINE SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">The Integrated Workflow</h2>
          <p className="text-2xl font-bold text-gray-200">Four modules. One continuous feasibility pipeline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 1 */}
          <div className="bg-[#0A0D14] border border-gray-800/60 p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl font-black transition-opacity group-hover:opacity-20">1</div>
            <div className="w-10 h-10 rounded-lg bg-blue-950/50 border border-blue-900/50 flex items-center justify-center mb-5 text-blue-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l-5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-100 mb-2">Spatial Boundary</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Resolve irregular plot geometry using Heron's triangulation. Visualize indicative municipal setbacks and validate buildable footprint limits.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-[#0A0D14] border border-gray-800/60 p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl font-black transition-opacity group-hover:opacity-20">2</div>
            <div className="w-10 h-10 rounded-lg bg-emerald-950/50 border border-emerald-900/50 flex items-center justify-center mb-5 text-emerald-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-100 mb-2">Cost Estimation</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Convert footprint into realistic built-up area configurations. Model structural and finishing outlays with indicative phase mapping.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-[#0A0D14] border border-gray-800/60 p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl font-black transition-opacity group-hover:opacity-20">3</div>
            <div className="w-10 h-10 rounded-lg bg-indigo-950/50 border border-indigo-900/50 flex items-center justify-center mb-5 text-indigo-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-100 mb-2">Funding Structure</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Structure financing based on realistic project capital. Assess loan eligibility, FOIR stress metrics, and amortization schedules.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-[#0A0D14] border border-gray-800/60 p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl font-black transition-opacity group-hover:opacity-20">4</div>
            <div className="w-10 h-10 rounded-lg bg-purple-950/50 border border-purple-900/50 flex items-center justify-center mb-5 text-purple-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-100 mb-2">Summary Dossier</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Compile all spatial, construction, and underwriting diagnostics into a cohesive, exportable preliminary feasibility report.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY PLOTMITRA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-800/40 bg-[#07090E]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-black text-gray-100 mb-4">Beyond basic calculations.</h2>
              <p className="text-gray-400 leading-relaxed text-sm mb-6">
                Most online tools act as isolated calculators. PlotMitra is designed as a continuous decision-support engine. When you adjust your plot dimensions, your buildable footprint updates. When your footprint updates, your construction outlay shifts. When your outlay shifts, your underwriting risk adjusts.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                  <span className="text-xs text-gray-300">True geometric validation, not just area multiplication.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                  <span className="text-xs text-gray-300">Underwriting diagnostics based on commercial lending limits.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                  <span className="text-xs text-gray-300">Designed strictly as indicative pre-feasibility guidance.</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-[#0A0D14] border border-gray-800 rounded-2xl p-6 h-[300px] flex flex-col justify-center relative overflow-hidden">
               <div className="absolute right-0 top-1/4 w-32 h-32 bg-blue-600/10 blur-2xl rounded-full"></div>
               <div className="absolute left-10 bottom-10 w-24 h-24 bg-emerald-600/10 blur-2xl rounded-full"></div>
               
               <div className="space-y-4 relative z-10">
                 <div className="w-3/4 h-8 bg-[#050505] border border-gray-800 rounded-md flex items-center px-3 opacity-50"><div className="w-1/2 h-2 bg-gray-700 rounded-full"></div></div>
                 <div className="w-full h-8 bg-[#050505] border border-gray-800 rounded-md flex items-center px-3 opacity-75 ml-4"><div className="w-2/3 h-2 bg-gray-600 rounded-full"></div></div>
                 <div className="w-5/6 h-8 bg-[#050505] border border-blue-900/40 rounded-md flex items-center px-3 shadow-lg shadow-blue-900/10 ml-8"><div className="w-full h-2 bg-blue-500/50 rounded-full"></div></div>
                 <div className="w-2/3 h-8 bg-[#050505] border border-gray-800 rounded-md flex items-center px-3 opacity-50 ml-12"><div className="w-1/3 h-2 bg-gray-700 rounded-full"></div></div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FOOTER / DISCLAIMER */}
      <footer className="py-8 text-center text-[10px] text-gray-600 border-t border-gray-800/60 max-w-7xl mx-auto px-4 mt-10">
        <p>PlotMitra provides indicative pre-feasibility parameters reflecting prevailing localized trends. <br/> Not to be used as architectural schematics or official underwriting guarantees.</p>
      </footer>
    </div>
  );
}
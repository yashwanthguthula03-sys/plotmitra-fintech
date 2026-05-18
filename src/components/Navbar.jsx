import React from "react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <div>
          <h1 className="text-2xl font-bold tracking-wide text-white">
            Plot<span className="text-blue-400">Mitra</span>
          </h1>

          <p className="text-xs text-slate-400 mt-1">
            Smart Geometry & Plot Calculator
          </p>
        </div>

        {/* MENU */}
        <div className="hidden md:flex items-center gap-8 text-slate-300">
          <button className="hover:text-white transition-all">
            Calculator
          </button>

          <button className="hover:text-white transition-all">
            Shapes
          </button>

          <button className="hover:text-white transition-all">
            Units
          </button>
        </div>
      </div>
    </header>
  );
}
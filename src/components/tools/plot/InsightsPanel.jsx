import React from 'react';
import { Panel } from '../../ui/Cards';
import PlotVisualizer from './PlotVisualizer';

export default function InsightsPanel({ metrics, state }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-blue-400';
    if (score >= 40) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <Panel className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pb-4 border-b border-gray-800/50 gap-4">
        <div>
          <h2 className="text-base font-semibold text-gray-100">Architectural Feasibility</h2>
          <p className="text-xs text-gray-400 mt-1">Algorithmic evaluation of dimensions and municipal rules.</p>
        </div>
        <div className="flex items-center gap-3 bg-black/40 px-3 py-2 rounded-lg border border-gray-800/50">
          <span className="text-[10px] text-gray-500 uppercase tracking-widest">Plot Score</span>
          <div className={`text-2xl font-bold ${getScoreColor(metrics.feasibility.score)}`}>
            {metrics.feasibility.score}<span className="text-sm text-gray-600 font-normal">/100</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
        
        {/* Left: Visualizer */}
        <div className="md:col-span-6 lg:col-span-5">
           <PlotVisualizer metrics={metrics} facing={state.facing} />
        </div>

        {/* Right: Score Explainability Ledger */}
        <div className="md:col-span-6 lg:col-span-7 space-y-3">
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Score Breakdown</h3>
          
          <div className="space-y-2">
            {metrics.feasibility.breakdown.map((item, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-[#05070A] border border-gray-800/40">
                <span className="text-sm text-gray-300">{item.label}</span>
                <span className={`text-sm font-medium ${item.type === 'pos' ? 'text-emerald-400' : item.type === 'neg' ? 'text-red-400' : 'text-gray-400'}`}>
                  {item.points}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Stats Footer */}
          <div className="flex justify-between mt-6 px-4 py-3 bg-black/40 border border-gray-800/50 rounded-lg text-sm">
            <div className="text-center"><span className="text-gray-500 block text-[10px] uppercase mb-0.5">Est. Floors</span>G + {metrics.construction.floors - 1}</div>
            <div className="text-center"><span className="text-gray-500 block text-[10px] uppercase mb-0.5">Front Margin</span>{metrics.setbacks.front}'</div>
            <div className="text-center"><span className="text-gray-500 block text-[10px] uppercase mb-0.5">Side Margin</span>{metrics.setbacks.side}'</div>
          </div>
        </div>
      </div>
    </Panel>
  );
}
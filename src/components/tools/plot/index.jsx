import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { MetricCard, DisclaimerCard, ConfidenceBadge } from '../../ui/Cards';
import { formatDecimal, formatINR } from '../../../utils/formatters';
import { validatePlotDimensions } from '../../../utils/validators';
import { calculateFeasibility } from '../../../utils/geometryLogic';

import PlotControls from './PlotControls';
import InsightsPanel from './InsightsPanel';
import BudgetPanel from './BudgetPanel';

export default function PlotPlanningCalculator() {
  const [state, setState] = useState({ length: '40', width: '30', roadWidth: '30', facing: 'East', location: 'ap_local' });
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Semantic URL generation & Sync
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
      // Parses format: 40x30-East-ap_local
      const parts = q.split('-');
      if (parts.length >= 3) {
        const [dims, face, ...locParts] = parts;
        const [l, w] = dims.split('x');
        setState(s => ({ ...s, length: l || s.length, width: w || s.width, facing: face || s.facing, location: locParts.join('-') || s.location }));
      }
    }
  }, []);

  useEffect(() => {
    const semanticPath = `?q=${state.length}x${state.width}-${state.facing}-${state.location}`;
    window.history.replaceState(null, '', semanticPath);
    document.title = `${state.length}x${state.width} Plot Plan (${state.facing}) - PlotMitra`;
  }, [state]);

  const handlers = useMemo(() => ({
    setLength: (v) => setState(s => ({ ...s, length: v })),
    setWidth: (v) => setState(s => ({ ...s, width: v })),
    setRoadWidth: (v) => setState(s => ({ ...s, roadWidth: v })),
    setFacing: (v) => setState(s => ({ ...s, facing: v })),
    setLocation: (v) => setState(s => ({ ...s, location: v }))
  }), []);

  const validation = useMemo(() => validatePlotDimensions(state.length, state.width), [state.length, state.width]);
  const metrics = useMemo(() => calculateFeasibility(state.length, state.width, state.roadWidth, state.facing, state.location), [state]);
  const isEmpty = !state.length || !state.width || state.length === '0' || state.width === '0';

  // Share Actions
  const handleCopyLink = useCallback(() => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const handlePrint = useCallback(() => window.print(), []);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 font-sans pb-24">
      
      <header className="mb-6 pt-6 border-b border-gray-800/50 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-100 tracking-tight">{state.length}x{state.width} Land Feasibility Report</h1>
          <p className="text-sm md:text-base text-gray-400 mt-2 max-w-2xl">
            Evaluate land dimensions against regional municipal heuristics to determine buildable area.
          </p>
        </div>
        
        {/* Action Bar (Share/Export) */}
        {!isEmpty && (
          <div className="flex items-center gap-3">
            <ConfidenceBadge confidence={metrics.confidence} />
            <div className="hidden sm:flex items-center gap-2 border-l border-gray-800/50 pl-3">
              <button onClick={handleCopyLink} className="text-xs font-medium px-3 py-1.5 rounded-md bg-gray-800/50 hover:bg-gray-700 text-gray-300 transition-colors">
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
              <button onClick={handlePrint} className="text-xs font-medium px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white transition-colors">
                Print PDF
              </button>
            </div>
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 mb-16">
        
        {/* Mobile progressive disclosure */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          <div className="xl:hidden">
            <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="w-full bg-[#0A0D14] border border-gray-800/80 p-4 rounded-xl text-sm font-medium text-gray-300 flex justify-between items-center">
              Configure Plot Parameters <span className="text-blue-400">{isMobileOpen ? 'Close ▲' : 'Open ▼'}</span>
            </button>
          </div>
          <div className={`${isMobileOpen ? 'block' : 'hidden'} xl:block`}>
            <PlotControls state={state} handlers={handlers} validation={validation} />
          </div>
        </div>

        <div className="xl:col-span-8 space-y-6">
          {isEmpty || !metrics.isBuildable ? (
            <div className="bg-[#0A0D14] border border-gray-800/50 rounded-xl p-12 text-center h-full flex items-center justify-center">
              <span className="text-gray-500 text-sm">{isEmpty ? 'Configure dimensions.' : 'Unviable Dimensions for standard planning.'}</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <MetricCard title="Total Plot Area" value={formatDecimal(metrics.areaSqYards)} unit="Square Yards (Gajam)" type="primary" />
                <MetricCard title="Est. Usable Footprint" value={formatDecimal(metrics.buildableAreaSqFt)} unit="Square Feet" type="insight" />
              </div>
              
              <InsightsPanel metrics={metrics} state={state} />
              <BudgetPanel metrics={metrics} />
              <DisclaimerCard items={metrics.assumptions} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
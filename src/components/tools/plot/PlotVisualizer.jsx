import React from 'react';

const PlotVisualizer = React.memo(({ metrics, facing }) => {
  const getNorthRotation = (face) => {
    switch(face) { case 'East': return -90; case 'West': return 90; case 'South': return 180; case 'North': default: return 0; }
  };
  const scaleX = (val) => val * metrics.visual.scale;

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="h-72 bg-[#05070A] rounded-xl border border-gray-800/80 flex items-center justify-center relative overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]">
        
        {/* Subtle ground texture */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '12px 12px' }} />
        
        <div className="absolute top-4 right-4 flex flex-col items-center opacity-40">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400" style={{ transform: `rotate(${getNorthRotation(facing)}deg)` }}>
            <path d="M12 2v20M12 2l4 4M12 2l-4 4"/>
          </svg>
          <span className="text-[10px] font-bold text-gray-500 mt-1">N</span>
        </div>

        {/* Outer Plot Box (The Land) */}
        <div 
          style={{ width: metrics.visual.width, height: metrics.visual.height }}
          className="border-2 border-gray-600 bg-gray-800/30 rounded flex items-center justify-center relative shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <span className="absolute -left-7 top-1/2 -translate-y-1/2 text-[10px] font-mono text-gray-500 -rotate-90">{metrics.l}'</span>
          <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-mono text-gray-500">{metrics.w}'</span>
          
          {/* Emotional Realism: Entrance Gate & Driveway Hint */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/4 h-2 bg-gray-500/20 border-t border-gray-400/50 rounded-t-sm" />
          <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-[9px] text-gray-400 uppercase tracking-widest bg-[#05070A] px-2 py-0.5 border border-gray-800 rounded z-10">{facing} Road</span>

          {/* Buildable Inner Zone (The Structure) */}
          <div 
            className="absolute border border-blue-500/50 bg-gradient-to-br from-blue-500/10 to-blue-600/20 flex flex-col items-center justify-center text-center shadow-[inset_0_0_20px_rgba(59,130,246,0.1),0_4px_10px_rgba(0,0,0,0.4)]"
            style={{ 
              top: `${(metrics.setbacks.rear / metrics.l) * 100}%`,
              bottom: `${(metrics.setbacks.front / metrics.l) * 100}%`, 
              left: `${(metrics.setbacks.side / metrics.w) * 100}%`,
              right: `${(metrics.setbacks.side / metrics.w) * 100}%`,
            }}
          >
            {metrics.visual.width > 100 && (
              <span className="text-[10px] font-medium leading-tight text-blue-300 drop-shadow-md">
                {Math.round(metrics.buildableAreaSqFt)} sqft
              </span>
            )}

            {/* Stair Core simulation */}
            {metrics.simulation.fitsStairs && (
               <div className="absolute top-0 right-0 border-l border-b border-gray-500/40 bg-gray-900/50 flex items-center justify-center opacity-80" style={{ width: scaleX(metrics.simulation.stairConfig.w), height: scaleX(metrics.simulation.stairConfig.l) }}>
                 <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gray-400"><path d="M3 21h18M3 17h18M3 13h18M3 9h18"/></svg>
               </div>
            )}
          </div>

          {/* Parking simulation */}
          {metrics.simulation.fitsCar && (
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 border border-emerald-500/40 bg-emerald-900/40 rounded flex items-center justify-center shadow-[0_2px_5px_rgba(0,0,0,0.3)]" style={{ width: scaleX(metrics.simulation.carConfig.w), height: scaleX(metrics.simulation.carConfig.l) }}>
               <span className="text-[6px] text-emerald-400 uppercase tracking-widest">Park</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
export default PlotVisualizer;
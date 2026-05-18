import React from 'react';

export const ConstraintSimulationLayer = ({ envelope, fs }) => {
  if (!envelope) return null;
  return (
    <g className="constraint-simulation-layer">
      {envelope.fits ? (
        <g>
          <polygon points={envelope.pts.map(p => `${p.x},${p.y}`).join(' ')} className="fill-orange-500/20 stroke-orange-500" strokeWidth={fs * 0.15} />
          <text x={envelope.center.x} y={envelope.center.y} fill="#fb923c" fontSize={fs * 0.6} textAnchor="middle" dominantBaseline="central" fontWeight="bold">SUV</text>
        </g>
      ) : (
        <g>
          <polygon points={envelope.pts.map(p => `${p.x},${p.y}`).join(' ')} className="fill-red-500/10 stroke-red-500" strokeWidth={fs * 0.15} strokeDasharray="2,2" />
          <text x={envelope.center.x} y={envelope.center.y} fill="#ef4444" fontSize={fs * 0.6} textAnchor="middle" dominantBaseline="central" fontWeight="bold">CONFLICT</text>
        </g>
      )}
    </g>
  );
};
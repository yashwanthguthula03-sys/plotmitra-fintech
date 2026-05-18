import React from 'react';

export const SetbackLayer = ({ setbackPts, setbackLabels, fs }) => (
  <g className="setback-zone-layer">
    <polygon points={setbackPts.map(p => `${p.x},${p.y}`).join(' ')} className="fill-blue-900/10 stroke-blue-400" strokeWidth={fs * 0.1} strokeLinejoin="round" strokeDasharray="2,2" />
    {setbackLabels.map((lbl, i) => (
      <g key={`sb-lbl-${i}`}>
        <line x1={lbl.outerMid.x} y1={lbl.outerMid.y} x2={lbl.innerMid.x} y2={lbl.innerMid.y} className="stroke-gray-600" strokeWidth={fs * 0.08} strokeDasharray="1,1" />
        <rect x={(lbl.outerMid.x + lbl.innerMid.x)/2 - fs*1.5} y={(lbl.outerMid.y + lbl.innerMid.y)/2 - fs*0.5} width={fs*3} height={fs} fill="#050505" rx={fs*0.2} />
        <text x={(lbl.outerMid.x + lbl.innerMid.x)/2} y={(lbl.outerMid.y + lbl.innerMid.y)/2} fill="#9ca3af" fontSize={fs * 0.5} textAnchor="middle" dominantBaseline="central" fontWeight="500">{lbl.text}</text>
      </g>
    ))}
  </g>
);
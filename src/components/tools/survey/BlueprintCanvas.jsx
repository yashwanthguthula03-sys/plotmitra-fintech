import React, { useMemo } from 'react';
import { CompassLayer } from './layers/CompassLayer';
import { SetbackLayer } from './layers/SetbackLayer';
import { ConstraintSimulationLayer } from './layers/ConstraintSimulationLayer';
// Assuming you extracted these too:
import { RoadAccessLayer } from './layers/RoadAccessLayer'; 
import { GeometryLayer } from './layers/GeometryLayer';
import { BlueprintDimensionLines } from './layers/BlueprintDimensionLines';

export default function BlueprintCanvas({ geometry, northSide }) {
  const northAngle = useMemo(() => {
    if (geometry.status !== 'valid') return 0;
    const { pts } = geometry;
    if (northSide === 'ab') return Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) + Math.PI/2;
    if (northSide === 'bc') return Math.atan2(pts[2].y - pts[1].y, pts[2].x - pts[1].x) + Math.PI/2;
    if (northSide === 'cd') return Math.atan2(pts[3].y - pts[2].y, pts[3].x - pts[2].x) + Math.PI/2;
    if (northSide === 'da') return Math.atan2(pts[0].y - pts[3].y, pts[0].x - pts[3].x) + Math.PI/2;
    return 0;
  }, [geometry, northSide]);

  if (geometry.status !== 'valid') {
    return <p className="text-gray-500 text-sm font-medium">Enter all dimensions to render indicative blueprint.</p>;
  }

  const fs = Math.max(geometry.baseScale * 0.035, 3);
  const offset = geometry.baseScale * 0.12;

  // Z-Index ordering is handled implicitly by SVG render order (Top to Bottom = Back to Front)
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <CompassLayer northAngle={northAngle} />

      <svg className="w-full h-full max-h-[380px]" viewBox={geometry.viewBox} preserveAspectRatio="xMidYMid meet">
        <RoadAccessLayer roadEdge={geometry.roadEdge} offset={offset} fs={fs} />
        <GeometryLayer pts={geometry.pts} fs={fs} />
        <SetbackLayer setbackPts={geometry.setbackPts} setbackLabels={geometry.setbackLabels} fs={fs} />
        <ConstraintSimulationLayer envelope={geometry.parkingEnvelope} fs={fs} />
        <BlueprintDimensionLines pts={geometry.pts} inputs={geometry.rawInputs} offset={offset} fs={fs} />
      </svg>
    </div>
  );
}
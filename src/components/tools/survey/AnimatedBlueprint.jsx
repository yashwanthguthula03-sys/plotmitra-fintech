import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBlueprint({ metrics, activeEdge }) {
  if (!metrics || !metrics.isValidGeometry || !metrics.nodes || metrics.nodes.length < 4) return null;

  const xs = metrics.nodes.map(n => n.x);
  const ys = metrics.nodes.map(n => n.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  
  const width = maxX - minX || 100;
  const height = maxY - minY || 100;
  const pad = Math.max(width, height) * 0.25;
  const viewBox = `${minX - pad} ${minY - pad} ${width + pad*2} ${height + pad*2}`;

  const pts = metrics.nodes;
  const polygonPoints = `${pts[0].x},${pts[0].y} ${pts[1].x},${pts[1].y} ${pts[2].x},${pts[2].y} ${pts[3].x},${pts[3].y}`;
  const getMid = (p1, p2) => ({ x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 });

  const edges = {
    ab: { p1: pts[0], p2: pts[1], val: metrics.ab },
    bc: { p1: pts[1], p2: pts[2], val: metrics.bc },
    cd: { p1: pts[2], p2: pts[3], val: metrics.cd },
    da: { p1: pts[3], p2: pts[0], val: metrics.da },
    ac: { p1: pts[0], p2: pts[2], val: metrics.ac, isDiag: true }
  };

  const strokeScale = Math.max(width, height) * 0.01;
  const fontScale = Math.max(width, height) * 0.05;

  return (
    <div className="w-full h-[350px] bg-[#050505] border border-gray-800/50 rounded-xl flex items-center justify-center p-4 relative overflow-hidden">
      <svg width="100%" height="100%" viewBox={viewBox} className="overflow-visible z-10 drop-shadow-2xl">
        <motion.polygon 
          animate={{ points: polygonPoints }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
          fill="rgba(59, 130, 246, 0.03)" 
        />
        {Object.entries(edges).map(([key, edge]) => {
          const isActive = activeEdge === key;
          const isFaded = activeEdge && !isActive;
          const mid = getMid(edge.p1, edge.p2);
          
          return (
            <g key={key}>
              <motion.line 
                animate={{ x1: edge.p1.x, y1: edge.p1.y, x2: edge.p2.x, y2: edge.p2.y }}
                transition={{ type: "spring", stiffness: 60, damping: 15 }}
                stroke={isActive ? "#60a5fa" : edge.isDiag ? "#27272a" : "#3b82f6"} 
                strokeWidth={isActive ? strokeScale * 2.5 : strokeScale * 1.2}
                strokeDasharray={edge.isDiag ? `${strokeScale*2},${strokeScale*2}` : "none"}
                opacity={isFaded ? 0.2 : 1}
              />
              <motion.text 
                animate={{ x: mid.x, y: mid.y + (edge.isDiag ? fontScale : 0) }}
                transition={{ type: "spring", stiffness: 60, damping: 15 }}
                fill={isActive ? "#fff" : "#71717a"}
                fontSize={fontScale}
                textAnchor="middle"
                opacity={isFaded ? 0.1 : 1}
              >
                {edge.val} ft
              </motion.text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
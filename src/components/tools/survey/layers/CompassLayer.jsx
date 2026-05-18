import React from 'react';

export const CompassLayer = ({ northAngle }) => (
  <div className="absolute top-4 right-4 flex flex-col items-center justify-center w-10 h-10 bg-[#0A0D14]/80 rounded-full border border-gray-800 z-10 shadow-lg backdrop-blur-sm">
    <div style={{ transform: `rotate(${northAngle}rad)`, transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }}>
      <svg width="12" height="24" viewBox="0 0 16 32" fill="none">
        <path d="M8 0L16 16H0L8 0Z" fill="#ef4444"/>
        <path d="M8 32L16 16H0L8 32Z" fill="#4b5563"/>
      </svg>
    </div>
    <span className="absolute text-[8px] font-black text-gray-300 bg-[#050505] px-1 rounded-full z-10 border border-gray-800" style={{top: '-6px'}}>N</span>
  </div>
);
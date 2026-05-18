import React from 'react';

export default function WorkflowStepper({ steps, activeStep, onStepClick }) {
  const activeIndex = steps.findIndex(s => s.id === activeStep);

  return (
    <div className="w-full bg-[#0A0D14] border-b border-gray-800/60 sticky top-16 z-40 overflow-x-auto hide-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 min-w-[600px]">
        <div className="flex items-center justify-between relative">
          {/* Background Connector Line */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-gray-800/50 z-0"></div>
          
          {/* Active Connector Line (Progress) */}
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-blue-500 transition-all duration-500 z-0 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
            style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
          ></div>

          {steps.map((step, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <button
                key={step.id}
                onClick={() => onStepClick(step.id)}
                className="relative z-10 flex flex-col items-center group outline-none"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.6)] ring-4 ring-[#0A0D14]' 
                    : isCompleted 
                      ? 'bg-emerald-500 text-white ring-4 ring-[#0A0D14]' 
                      : 'bg-gray-800 text-gray-400 ring-4 ring-[#0A0D14] group-hover:bg-gray-700'
                }`}>
                  {isCompleted ? '✓' : index + 1}
                </div>
                <span className={`mt-2 text-[10px] uppercase tracking-wider font-semibold transition-colors ${
                  isActive ? 'text-blue-400' : isCompleted ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
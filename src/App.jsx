import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SurveyEngine from './components/tools/survey/SurveyEngine';
import CostEstimator from './components/CostEstimator';
import FinanceEngine from './components/tools/finance/FinanceEngine';
import FinalReport from "./components/tools/report/FinalReport";

function LocalWorkflowStepper({ steps, activeStep, onStepClick }) {
  const activeIndex = steps.findIndex(s => s.id === activeStep);

  return (
    <div className="w-full bg-[#0A0D14] border-b border-gray-800/60 sticky top-16 z-40 overflow-x-auto hide-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 min-w-[600px]">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-gray-800/50 z-0"></div>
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
                className="relative z-10 flex flex-col items-center group outline-none focus:outline-none"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.6)] ring-4 ring-[#0A0D14]' 
                    : isCompleted 
                      ? 'bg-emerald-500 text-white ring-4 ring-[#0A0D14]' 
                      : 'bg-gray-800 text-gray-400 ring-4 ring-[#0A0D14]'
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

export default function App() {
  const [activeStep, setActiveStep] = useState('survey'); 

  const WORKFLOW_STEPS = [
    { id: 'survey', label: 'Survey Engine' },
    { id: 'cost', label: 'Construction Estimation' },
    { id: 'finance', label: 'Financing' },
    { id: 'report', label: 'Final Dossier' }
  ];

  const pageVariants = {
    initial: { opacity: 0, y: 12, filter: 'blur(2px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, y: -8, filter: 'blur(2px)', transition: { duration: 0.15 } }
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-gray-200 font-sans selection:bg-blue-500/30 print:bg-white overflow-x-hidden">
      <nav className="bg-[#0A0D14] border-b border-gray-800/60 sticky top-0 z-50 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-16 items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]">P</div>
            <span className="text-lg font-bold tracking-tight text-gray-100">PlotMitra</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-gray-400 border border-gray-700 bg-gray-800/50 px-2 py-1 rounded uppercase tracking-widest font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Auto Saved Locally
            </span>
          </div>
        </div>
      </nav>

      <LocalWorkflowStepper steps={WORKFLOW_STEPS} activeStep={activeStep} onStepClick={setActiveStep} />

      <main className="pt-8 pb-24 px-4 sm:px-6 lg:px-8 relative max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full"
          >
            {activeStep === 'survey' && <SurveyEngine />}
            {activeStep === 'cost' && <CostEstimator />}
            {activeStep === 'finance' && <FinanceEngine />}
            {activeStep === 'report' && <FinalReport />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
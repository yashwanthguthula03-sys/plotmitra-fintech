import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SurveyEngine from './components/tools/survey/SurveyEngine';
import CostEstimator from './components/CostEstimator';
import FinanceEngine from './components/tools/finance/FinanceEngine';
import FinalReport from './components/tools/report/FinalReport';

function WorkflowStepper({ steps, activeStep, onStepClick }) {
  const activeIndex = steps.findIndex(s => s.id === activeStep);

  return (
    <div className="w-full bg-[#0A0D14] border-b border-gray-800/60 sticky top-14 z-40 overflow-x-auto print:hidden">
      <div className="px-4 sm:px-6 lg:px-8 py-4 min-w-max md:min-w-[768px] mx-auto max-w-7xl">
        <div className="flex items-center justify-between relative px-4">
          
          {/* Horizontal progress baselines */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gray-800/40 z-0 mx-8"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-blue-600 transition-all duration-500 z-0 mx-8" 
            style={{ width: `calc(${(activeIndex / (steps.length - 1)) * 100}% - 16px)` }}
          ></div>

          {steps.map((step, index) => {
            const isActive = step.id === activeStep;
            const isCompleted = index < activeIndex;

            return (
              <button
                key={step.id}
                onClick={() => onStepClick(step.id)}
                className="relative z-10 flex flex-col items-center group outline-none focus:outline-none transition-colors"
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-600 text-white ring-4 ring-[#05070A]' 
                    : isCompleted 
                      ? 'bg-emerald-600 text-white ring-4 ring-[#05070A]' 
                      : 'bg-[#0A0D14] text-gray-500 border border-gray-800 ring-4 ring-[#05070A]'
                }`}>
                  {isCompleted ? '✓' : index + 1}
                </div>
                <span className={`mt-2 text-[10px] uppercase tracking-wider font-bold transition-colors whitespace-nowrap ${
                  isActive ? 'text-blue-500' : isCompleted ? 'text-gray-400' : 'text-gray-600'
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

  // Stateful core containers passing downstream context
  const [plotData, setPlotData] = useState({ 
    areaSqYds: 0, 
    areaSqFt: 0, 
    buildableSqFt: 0,
    location: "Hyderabad, Telangana" 
  });
  
  const [costData, setCostData] = useState({ 
    builtAreaSqFt: 0, 
    tierClass: "Premium Finish", 
    totalEstimatedCost: 0 
  });
  
  const [financeData, setFinanceData] = useState({ 
    principalAmount: 0, 
    interestRate: 8.5, 
    tenureYears: 20, 
    computedEMI: 0, 
    totalInterestPayable: 0, 
    debtServiceRatio: 0 
  });

  const WORKFLOW_STEPS = [
    { id: 'survey', label: '1. Site Boundary' },
    { id: 'cost', label: '2. Cost Estimation' },
    { id: 'finance', label: '3. Capital Leverage' },
    { id: 'report', label: '4. Summary Dossier' }
  ];

  // Bridge functions to merge child state variations seamlessly
  const handleSurveyUpdate = (data) => {
    setPlotData({
      areaSqYds: data.areaSqYds,
      areaSqFt: data.areaSqFt,
      buildableSqFt: data.buildableSqFt,
      location: data.location
    });
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-gray-200 font-sans selection:bg-blue-500/20 print:bg-white overflow-x-hidden antialiased">
      {/* Structural Navigation Bar */}
      <nav className="bg-[#0A0D14] border-b border-gray-800/60 sticky top-0 z-50 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-14 items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-sm">P</div>
            <span className="text-base font-bold tracking-tight text-gray-100">PlotMitra</span>
          </div>
          <div className="flex items-center">
            <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-500 bg-emerald-950/30 px-2.5 py-1 rounded-full border border-emerald-900/40">
              Auto-Saved Locally
            </span>
          </div>
        </div>
      </nav>

      {/* Synchronized Linear Stepper */}
      <WorkflowStepper steps={WORKFLOW_STEPS} activeStep={activeStep} onStepClick={setActiveStep} />

      {/* Main Context Stage */}
      <main className="pt-6 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeStep} 
            initial={{ opacity: 0, y: 8 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -6 }} 
            transition={{ duration: 0.2 }} 
            className="w-full"
          >
            {/* Step 1: Physical Survey & Bound Verification */}
            {activeStep === 'survey' && (
              <SurveyEngine onUpdate={handleSurveyUpdate} />
            )}

            {/* Step 2: Context-Aware Structural Cost Calculation */}
            {activeStep === 'cost' && (
              <CostEstimator 
                onUpdate={setCostData} 
                defaultPlotArea={plotData.areaSqFt} 
                defaultBuildableArea={plotData.buildableSqFt} 
              />
            )}

            {/* Step 3: Capital Lending & Financial Exposure Simulation */}
            {activeStep === 'finance' && (
              <FinanceEngine 
                onUpdate={setFinanceData} 
                defaultPrincipal={costData.totalEstimatedCost} 
              />
            )}

            {/* Step 4: Final Compiled Project Evaluation Blueprint */}
            {activeStep === 'report' && (
              <FinalReport 
                plot={plotData} 
                construction={costData} 
                finance={financeData} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
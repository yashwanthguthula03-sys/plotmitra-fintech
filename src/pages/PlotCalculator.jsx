import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PlotVisualizer from '../components/PlotVisualizer';
import { GEOMETRY_CONFIG } from '../utils/geometry';

// Apple-Grade Input Field with Smooth Focus Animations
const InputField = ({ label, dimKey, value, onChange, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="flex flex-col gap-2"
    >
      <label className="text-[10px] font-bold tracking-[0.2em] text-cyan-500/70 uppercase ml-1">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(dimKey, e.target.value)}
          placeholder="0.00"
          style={{
            width: '100%',
            background: '#040b14',
            border: '1px solid rgba(34, 211, 238, 0.1)',
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)',
            color: 'white',
            padding: '16px 20px',
            fontSize: '1.25rem',
            borderRadius: '16px',
            outline: 'none',
            transition: 'all 0.3s ease'
          }}
          onFocus={(e) => {
            e.target.style.border = '1px solid #22d3ee';
            e.target.style.boxShadow = 'inset 0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(34, 211, 238, 0.2)';
            e.target.style.background = '#071526';
          }}
          onBlur={(e) => {
            e.target.style.border = '1px solid rgba(34, 211, 238, 0.1)';
            e.target.style.boxShadow = 'inset 0 2px 10px rgba(0,0,0,0.5)';
            e.target.style.background = '#040b14';
          }}
          className="font-mono [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          min="0"
        />
      </div>
    </motion.div>
  );
};

export default function PlotCalculator() {
  const [selectedTool, setSelectedTool] = useState('rectangle');
  const [inputDims, setInputDims] = useState({});
  const [submittedDims, setSubmittedDims] = useState({});
  const [isCalculated, setIsCalculated] = useState(false);
  const [isComputing, setIsComputing] = useState(false);

  const tools = Object.keys(GEOMETRY_CONFIG);

  const handleDimChange = (key, value) => {
    if (value === '' || Number(value) >= 0) {
      setInputDims((prev) => ({ ...prev, [key]: value }));
    }
  };

  const handleCalculate = () => {
    // Simulating that "deliberate processing" animation
    setIsComputing(true);
    setTimeout(() => {
      setSubmittedDims({ ...inputDims });
      setIsCalculated(true);
      setIsComputing(false);
    }, 400); // 400ms smooth processing delay
  };

  const handleClearData = () => {
    setInputDims({});
    setSubmittedDims({});
    setIsCalculated(false);
  };

  const handleToolChange = (toolKey) => {
    setSelectedTool(toolKey);
    setIsCalculated(false);
    setInputDims({});
    setSubmittedDims({});
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#020611', padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Background Ambient Glow */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 20% 0%, rgba(34, 211, 238, 0.05) 0%, transparent 50%)' }} />

      {/* THE BULLETPROOF MACRO-LAYOUT:
        This flexbox setup guarantees a sidebar on large screens and stacks on small screens, 
        completely bypassing Tailwind's responsive classes. 
      */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1600px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'flex-start' }}>
        
        {/* ================= LEFT COLUMN: CONTROLS (FROSTED GLASS PANEL) ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ 
            flex: '1 1 400px', 
            maxWidth: '480px', 
            background: 'linear-gradient(145deg, #081221 0%, #030812 100%)', 
            border: '1px solid rgba(34, 211, 238, 0.1)',
            borderRadius: '2rem',
            padding: '2rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '999px', background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)', marginBottom: '1rem' }}>
              <p style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#22d3ee', margin: 0 }}>Core Engine</p>
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', lineHeight: '1.1', margin: '0 0 0.5rem 0' }}>
              Standard <br/><span style={{ color: '#22d3ee' }}>Geometry.</span>
            </h1>
            <p style={{ fontSize: '0.875rem', color: '#9ca3af', lineHeight: '1.6', margin: 0 }}>
              Select a geometry profile and enter dimensions to generate architectural calculations.
            </p>
          </div>

          {/* Segmented Control (iOS Style) */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', background: '#020611', padding: '6px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '2rem' }}>
            {tools.map((tool) => (
              <button
                key={tool} 
                onClick={() => handleToolChange(tool)}
                style={{
                  flex: '1 1 auto',
                  minWidth: '70px',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  background: selectedTool === tool ? '#22d3ee' : 'transparent',
                  color: selectedTool === tool ? '#000' : '#9ca3af',
                  boxShadow: selectedTool === tool ? '0 4px 15px rgba(34, 211, 238, 0.3)' : 'none'
                }}
                onMouseEnter={(e) => { if (selectedTool !== tool) e.target.style.color = 'white'; }}
                onMouseLeave={(e) => { if (selectedTool !== tool) e.target.style.color = '#9ca3af'; }}
              >
                {tool}
              </button>
            ))}
          </div>

          {/* Inputs Array */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
            <AnimatePresence mode="wait">
              <motion.div key={selectedTool} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {GEOMETRY_CONFIG[selectedTool].inputs.map((input, index) => (
                  <InputField key={input.key} label={input.label} dimKey={input.key} value={inputDims[input.key] || ''} onChange={handleDimChange} index={index} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={handleClearData} 
              style={{
                padding: '16px 24px', borderRadius: '16px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
                color: '#9ca3af', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer', transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => { e.target.style.background = 'rgba(255,255,255,0.05)'; e.target.style.color = 'white'; }}
              onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#9ca3af'; }}
            >
              Reset
            </button>
            <button 
              onClick={handleCalculate} 
              style={{
                flex: 1, padding: '16px 24px', borderRadius: '16px', background: '#22d3ee', border: 'none',
                color: '#000', fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer',
                boxShadow: '0 0 20px rgba(34, 211, 238, 0.2)', transition: 'all 0.2s', display: 'flex', justifyContent: 'center', alignItems: 'center'
              }}
              onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 5px 25px rgba(34, 211, 238, 0.4)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 0 20px rgba(34, 211, 238, 0.2)'; }}
              onMouseDown={(e) => { e.target.style.transform = 'scale(0.98)'; }}
              onMouseUp={(e) => { e.target.style.transform = 'translateY(-2px)'; }}
            >
              {isComputing ? 'Computing...' : 'Generate Visual'}
            </button>
          </div>
        </motion.div>

        {/* ================= RIGHT COLUMN: VISUALIZER ENGINE ================= */}
        <div style={{ flex: '999 1 600px', minWidth: '320px' }}>
           <motion.div animate={{ opacity: isComputing ? 0.5 : 1, scale: isComputing ? 0.98 : 1 }} transition={{ duration: 0.3 }}>
             <PlotVisualizer tool={selectedTool} dimensions={submittedDims} isCalculated={isCalculated} />
           </motion.div>
        </div>

      </div>
    </div>
  );
}
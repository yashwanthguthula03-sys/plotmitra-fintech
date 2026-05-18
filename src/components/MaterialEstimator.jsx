import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Apple-Grade Input Field
const InputField = ({ label, value, onChange, unit }) => (
  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-2">
    <label style={{ fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.2em', color: 'rgba(34, 211, 238, 0.7)', textTransform: 'uppercase', marginLeft: '4px' }}>
      {label}
    </label>
    <div style={{ position: 'relative' }}>
      <input
        type="number" value={value} onChange={(e) => onChange(e.target.value)} placeholder="0.0"
        style={{
          width: '100%', background: '#040b14', border: '1px solid rgba(34, 211, 238, 0.1)', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)',
          color: 'white', padding: '16px 40px 16px 20px', fontSize: '1.25rem', borderRadius: '16px', outline: 'none', transition: 'all 0.3s ease'
        }}
        onFocus={(e) => { e.target.style.border = '1px solid #22d3ee'; e.target.style.boxShadow = 'inset 0 2px 10px rgba(0,0,0,0.5), 0 0 15px rgba(34, 211, 238, 0.2)'; e.target.style.background = '#071526'; }}
        onBlur={(e) => { e.target.style.border = '1px solid rgba(34, 211, 238, 0.1)'; e.target.style.boxShadow = 'inset 0 2px 10px rgba(0,0,0,0.5)'; e.target.style.background = '#040b14'; }}
      />
      <span style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '12px', fontWeight: 'bold' }}>{unit}</span>
    </div>
  </motion.div>
);

export default function MaterialEstimator() {
  const [length, setLength] = useState('');
  const [height, setHeight] = useState('');
  const [thickness, setThickness] = useState(9); // 4.5 or 9 inches
  const [ratio, setRatio] = useState(6); // 1:4 or 1:6
  
  const [isComputing, setIsComputing] = useState(false);
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    if (!length || !height) return;
    setIsComputing(true);

    setTimeout(() => {
      const L = parseFloat(length);
      const H = parseFloat(height);
      const T = thickness / 12; // convert inches to feet

      // 1. Volumes in Cubic Feet (CuFt)
      const wallVolCuFt = L * H * T;
      
      // Standard Indian Brick: 9" x 4.5" x 3" (in feet)
      const actualBrickVol = (9/12) * (4.5/12) * (3/12);
      
      // Brick with 0.5" mortar: 9.5" x 5" x 3.5" (in feet)
      const nominalBrickVol = (9.5/12) * (5/12) * (3.5/12);

      // 2. Brick Count
      const rawBricks = wallVolCuFt / nominalBrickVol;
      const totalBricks = rawBricks * 1.05; // 5% Wastage

      // 3. Mortar Volume
      const brickVolInWall = rawBricks * actualBrickVol;
      const wetMortarVol = wallVolCuFt - brickVolInWall;
      const dryMortarVol = wetMortarVol * 1.33; // Standard dry volume constant

      // 4. Cement & Sand
      const totalRatio = 1 + ratio;
      const cementCuFt = dryMortarVol * (1 / totalRatio);
      const sandCuFt = dryMortarVol * (ratio / totalRatio);
      
      const cementBags = cementCuFt / 1.226; // 1 bag = 50kg = 1.226 CuFt

      setResults({
        wallVol: wallVolCuFt,
        bricks: Math.ceil(totalBricks),
        cement: cementBags,
        sand: sandCuFt,
        dryMortar: dryMortarVol
      });
      setIsComputing(false);
    }, 500);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', background: '#020611', padding: '2rem', fontFamily: 'system-ui, sans-serif', userSelect: 'none' }}>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.03) 0%, transparent 70%)' }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1600px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'stretch' }}>
        
        {/* ================= LEFT COLUMN: INPUTS ================= */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ flex: '1 1 400px', maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ background: 'linear-gradient(145deg, rgba(8,18,33,0.9) 0%, rgba(3,8,18,0.9) 100%)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '2rem', padding: '2rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '999px', background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)', marginBottom: '1rem' }}>
              <p style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#22d3ee', margin: 0 }}>Material Layer</p>
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', lineHeight: '1.1', margin: '0 0 1rem 0' }}>Cost <span style={{ color: '#22d3ee' }}>Estimator.</span></h1>
            <p style={{ fontSize: '0.875rem', color: '#9ca3af', lineHeight: '1.6', margin: '0 0 2rem 0' }}>Calculate exact brick, cement, and sand requirements including standard 5% wastage and dry volume expansion.</p>

            {/* Inputs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
              <InputField label="Wall Length" value={length} onChange={setLength} unit="ft" />
              <InputField label="Wall Height" value={height} onChange={setHeight} unit="ft" />
              
              {/* Wall Thickness Selector */}
              <div>
                <label style={{ fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.2em', color: 'rgba(34, 211, 238, 0.7)', textTransform: 'uppercase', marginLeft: '4px', display: 'block', marginBottom: '8px' }}>Wall Thickness</label>
                <div style={{ display: 'flex', gap: '4px', background: '#020611', padding: '6px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  {[4.5, 9].map((val) => (
                    <button key={val} onClick={() => setThickness(val)} style={{
                      flex: 1, padding: '12px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold', border: 'none', cursor: 'pointer', transition: 'all 0.3s',
                      background: thickness === val ? '#22d3ee' : 'transparent', color: thickness === val ? '#000' : '#9ca3af',
                      boxShadow: thickness === val ? '0 4px 15px rgba(34, 211, 238, 0.3)' : 'none'
                    }}>
                      {val === 4.5 ? '4.5" (Half Brick)' : '9" (Full Brick)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mortar Ratio Selector */}
              <div>
                <label style={{ fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.2em', color: 'rgba(34, 211, 238, 0.7)', textTransform: 'uppercase', marginLeft: '4px', display: 'block', marginBottom: '8px' }}>Cement : Sand Ratio</label>
                <div style={{ display: 'flex', gap: '4px', background: '#020611', padding: '6px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  {[4, 6].map((val) => (
                    <button key={val} onClick={() => setRatio(val)} style={{
                      flex: 1, padding: '12px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold', border: 'none', cursor: 'pointer', transition: 'all 0.3s',
                      background: ratio === val ? '#22d3ee' : 'transparent', color: ratio === val ? '#000' : '#9ca3af',
                      boxShadow: ratio === val ? '0 4px 15px rgba(34, 211, 238, 0.3)' : 'none'
                    }}>
                      {val === 4 ? '1 : 4 (Strong)' : '1 : 6 (Standard)'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={handleCalculate} 
              style={{
                width: '100%', padding: '18px', borderRadius: '16px', background: '#22d3ee', border: 'none', color: '#000', fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.15em', cursor: 'pointer', boxShadow: '0 0 20px rgba(34, 211, 238, 0.2)', transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 5px 25px rgba(34, 211, 238, 0.4)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 0 20px rgba(34, 211, 238, 0.2)'; }}
            >
              {isComputing ? 'Calculating Logistics...' : 'Estimate Materials'}
            </button>
          </div>
        </motion.div>

        {/* ================= RIGHT COLUMN: RESULTS DASHBOARD ================= */}
        <div style={{ flex: '999 1 600px', minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <motion.div animate={{ opacity: isComputing ? 0.5 : 1, scale: isComputing ? 0.98 : 1 }} transition={{ duration: 0.3 }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            
            {/* BRICKS CARD */}
            <div style={{ background: 'linear-gradient(145deg, #081221 0%, #030812 100%)', border: '1px solid rgba(34, 211, 238, 0.15)', borderRadius: '2rem', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#ef4444' }} />
              <p style={{ fontSize: '0.875rem', color: '#9ca3af', margin: '0 0 0.5rem 0' }}>Red Bricks (with 5% Waste)</p>
              <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#fca5a5', letterSpacing: '0.15em', margin: 0 }}>Wall Vol ÷ (9.5"×5"×3.5")</p>
              <p style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'white', margin: '1rem 0 0.25rem 0', letterSpacing: '-0.02em' }}>{results ? results.bricks.toLocaleString('en-IN') : '0'}</p>
              <p style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.25em', color: '#ef4444', margin: 0 }}>Pieces</p>
            </div>

            {/* CEMENT CARD */}
            <div style={{ background: 'linear-gradient(145deg, #081221 0%, #030812 100%)', border: '1px solid rgba(34, 211, 238, 0.15)', borderRadius: '2rem', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#9ca3af' }} />
              <p style={{ fontSize: '0.875rem', color: '#9ca3af', margin: '0 0 0.5rem 0' }}>Cement Required</p>
              <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#d1d5db', letterSpacing: '0.15em', margin: 0 }}>Vol × (1/{1+ratio}) ÷ 1.226</p>
              <p style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'white', margin: '1rem 0 0.25rem 0', letterSpacing: '-0.02em' }}>{results ? results.cement.toFixed(2) : '0.00'}</p>
              <p style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.25em', color: '#9ca3af', margin: 0 }}>Bags (50kg)</p>
            </div>

            {/* SAND CARD */}
            <div style={{ background: 'linear-gradient(145deg, #081221 0%, #030812 100%)', border: '1px solid rgba(34, 211, 238, 0.15)', borderRadius: '2rem', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#f59e0b' }} />
              <p style={{ fontSize: '0.875rem', color: '#9ca3af', margin: '0 0 0.5rem 0' }}>Sand Required</p>
              <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#fcd34d', letterSpacing: '0.15em', margin: 0 }}>Vol × ({ratio}/{1+ratio})</p>
              <p style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'white', margin: '1rem 0 0.25rem 0', letterSpacing: '-0.02em' }}>{results ? results.sand.toFixed(1) : '0.0'}</p>
              <p style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.25em', color: '#f59e0b', margin: 0 }}>Cubic Feet</p>
            </div>

          </motion.div>

          {/* THE ENGINEERING PROOF HUD */}
          {results && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: '#030a14', border: '1px solid rgba(34, 211, 238, 0.2)', borderRadius: '2rem', padding: '2rem', boxShadow: 'inset 0 0 60px rgba(0,0,0,0.8)' }}>
              <p style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#06b6d4', margin: '0 0 1.5rem 0' }}>Engineering Calculation Proof</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', fontFamily: 'monospace', color: '#9ca3af', fontSize: '13px', lineHeight: '1.8' }}>
                <div>
                  <span style={{ color: '#22d3ee' }}>[ Wall Parameters ]</span><br/>
                  Total Volume = {results.wallVol.toFixed(2)} CuFt<br/>
                  Thickness = {thickness}"
                </div>
                <div>
                  <span style={{ color: '#22d3ee' }}>[ Mortar Logic ]</span><br/>
                  Wet Mortar = {(results.dryMortar / 1.33).toFixed(2)} CuFt<br/>
                  Dry Volume (×1.33) = <span style={{ color: 'white', fontWeight: 'bold' }}>{results.dryMortar.toFixed(2)} CuFt</span>
                </div>
                <div>
                  <span style={{ color: '#22d3ee' }}>[ Constants ]</span><br/>
                  Brick = 9"×4.5"×3"<br/>
                  1 Cement Bag = 1.226 CuFt
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
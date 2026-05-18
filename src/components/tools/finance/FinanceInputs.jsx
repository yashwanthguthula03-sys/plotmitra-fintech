import React from 'react';

export function SanitizedFinInput({ label, value, onChange, suffix, placeholder, maxLimit }) {
  // Format raw input string with native Indian comma separations
  const getDisplayValue = (valStr) => {
    if (!valStr) return '';
    const num = parseFloat(valStr.replace(/,/g, ''));
    if (isNaN(num)) return valStr;
    
    const parts = valStr.split('.');
    const integerPart = parts[0].replace(/,/g, '');
    
    // Indian Currency Number System Formatting (e.g., 9,99,99,999)
    let lastThree = integerPart.slice(-3);
    const otherBits = integerPart.slice(0, -3);
    if (otherBits !== '') {
      lastThree = ',' + lastThree;
    }
    const formattedInt = otherBits.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    
    return parts.length > 1 ? `${formattedInt}.${parts[1].slice(0, 2)}` : formattedInt;
  };

  const handleInputChange = (e) => {
    let raw = e.target.value.replace(/,/g, '');
    
    // Clean non-numeric data entry
    if (raw !== '' && !/^\d*\.?\d*$/.test(raw)) return;

    // Apply strict maximum boundaries to prevent mathematical DOM overflow crashes
    if (maxLimit && parseFloat(raw) > maxLimit) {
      raw = maxLimit.toString();
    }

    onChange(raw);
  };

  return (
    <div className="w-full">
      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">{label}</label>
      <div className="relative rounded-xl overflow-hidden shadow-inner bg-[#050505] border border-gray-800 focus-within:border-blue-500 transition-all">
        <input 
          type="text"
          inputMode="numeric"
          value={getDisplayValue(value)}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="w-full bg-transparent p-3.5 pr-12 text-gray-100 text-sm font-medium outline-none"
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-semibold select-none">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
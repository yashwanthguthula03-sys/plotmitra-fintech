import React, { useState, useEffect } from 'react';

export const FormattedInput = ({ 
  label, 
  value, 
  onChange, 
  placeholder = "0", 
  suffix, 
  helperText 
}) => {
  const [displayValue, setDisplayValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const formatINR = (val) => {
    if (val === undefined || val === null || val === '') return '';
    return new Intl.NumberFormat('en-IN').format(Number(val) || 0);
  };

  const unformatINR = (val) => {
    if (!val) return '';
    // Strip everything except digits and decimals
    let sanitized = val.toString().replace(/[^0-9.]/g, '');
    // Prevent multiple decimals
    const parts = sanitized.split('.');
    if (parts.length > 2) sanitized = parts[0] + '.' + parts.slice(1).join('');
    // Remove leading zeros safely
    if (sanitized.length > 1 && sanitized.startsWith('0') && !sanitized.startsWith('0.')) {
      sanitized = sanitized.replace(/^0+/, '');
      if (sanitized === '' || sanitized.startsWith('.')) sanitized = '0' + sanitized;
    }
    return sanitized;
  };

  useEffect(() => {
    if (!isFocused) {
      setDisplayValue(formatINR(value));
    } else {
      setDisplayValue(value.toString());
    }
  }, [value, isFocused]);

  const handleChange = (e) => {
    const rawValue = unformatINR(e.target.value);
    setDisplayValue(e.target.value); // Allow free typing
    onChange(rawValue); 
  };

  return (
    <div className="w-full">
      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      <div className="relative">
        <input 
          type="text"
          inputMode="decimal" // Mobile-friendly numeric keyboard
          value={displayValue} 
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3.5 text-gray-100 text-sm outline-none transition-all focus-visible:border-blue-500 focus-visible:ring-1 focus-visible:ring-blue-500/50"
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-medium">
            {suffix}
          </span>
        )}
      </div>
      {helperText && (
        <span className="text-[10px] text-gray-500 mt-1.5 block">{helperText}</span>
      )}
    </div>
  );
};
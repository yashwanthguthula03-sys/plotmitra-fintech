import React from 'react';

export const ValidatedInput = ({ 
  label, value, onChange, min, max, placeholder, error, suffix 
}) => {
  const isInvalid = Boolean(error);

  return (
    <div className="w-full">
      <label className="block text-sm text-gray-300 font-medium mb-1.5">
        {label}
      </label>
      <div className="relative">
        <input 
          type="number"
          min={min} max={max}
          value={value} 
          onChange={onChange} 
          placeholder={placeholder}
          aria-invalid={isInvalid}
          className={`w-full bg-[#050505] border rounded-lg p-3 text-gray-100 text-base outline-none transition-all
            focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-[#0A0D14]
            ${isInvalid 
              ? 'border-amber-500/50 focus-visible:border-amber-500 focus-visible:ring-amber-500/20' 
              : 'border-gray-800 hover:border-gray-700 focus-visible:border-blue-500 focus-visible:ring-blue-500/20'
            }`}
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
            {suffix}
          </span>
        )}
      </div>
      <div className="h-5 mt-1">
        {isInvalid && (
          <span className="text-xs text-amber-500 font-medium" role="alert">
            {error}
          </span>
        )}
      </div>
    </div>
  );
};
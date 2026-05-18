import React from 'react';

export function FinanceMetrics({ emi, totalInterest, totalPayment }) {
  const formatINR = (val) => {
    const num = typeof val === 'string' ? parseFloat(val || 0) : val;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num || 0);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-[#0A0D14] border border-gray-800/50 p-5 rounded-2xl flex flex-col justify-between shadow-xl">
        <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Monthly Loan EMI</span>
        <span className="text-xl sm:text-2xl font-black text-blue-400 tracking-tight break-all truncate">
          {formatINR(emi)}
        </span>
      </div>
      <div className="bg-[#0A0D14] border border-gray-800/50 p-5 rounded-2xl flex flex-col justify-between shadow-xl">
        <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Total Interest Outstanding</span>
        <span className="text-lg sm:text-xl font-bold text-gray-200 tracking-tight break-all truncate">
          {formatINR(totalInterest)}
        </span>
      </div>
      <div className="bg-[#0A0D14] border border-gray-800/50 p-5 rounded-2xl flex flex-col justify-between shadow-xl">
        <span className="block text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">Total Cumulative Outlay</span>
        <span className="text-lg sm:text-xl font-bold text-emerald-400 tracking-tight break-all truncate">
          {formatINR(totalPayment)}
        </span>
      </div>
    </div>
  );
}
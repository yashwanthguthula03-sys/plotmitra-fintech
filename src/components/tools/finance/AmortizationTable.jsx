import React from 'react';

export function AmortizationTable({ loanAmount, interestRate, tenureYears, emi }) {
  const schedule = React.useMemo(() => {
    const principalBase = parseFloat(loanAmount) || 0;
    const rateAnnual = parseFloat(interestRate) || 0;
    const years = parseInt(tenureYears) || 0;
    
    if (!principalBase || !rateAnnual || !years || !emi) return [];

    const r = (rateAnnual / 12) / 100;
    let outstandingBalance = principalBase;
    const yearlyLogs = [];

    for (let year = 1; year <= years; year++) {
      let principalPaidThisYear = 0;
      let interestPaidThisYear = 0;

      for (let month = 1; month <= 12; month++) {
        const interestM = outstandingBalance * r;
        const principalM = Math.min(outstandingBalance, emi - interestM);
        
        interestPaidThisYear += interestM;
        principalPaidThisYear += principalM;
        outstandingBalance -= principalM;
        
        if (outstandingBalance <= 0) break;
      }

      yearlyLogs.push({
        year,
        principalPaid: principalPaidThisYear,
        interestPaid: interestPaidThisYear,
        totalPaid: principalPaidThisYear + interestPaidThisYear,
        endingBalance: Math.max(0, outstandingBalance)
      });

      if (outstandingBalance <= 0) break;
    }

    return yearlyLogs;
  }, [loanAmount, interestRate, tenureYears, emi]);

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  if (schedule.length === 0) return null;

  return (
    <div className="bg-[#0A0D14] border border-gray-800/60 rounded-2xl p-6 shadow-xl space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-gray-200">Annual Reducing Balance Schedule</h3>
        <p className="text-xs text-gray-500 mt-1">Yearly principal vs interest reduction mapping matrix.</p>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-gray-800/50">
        <div className="max-h-[280px] overflow-y-auto overflow-x-auto text-xs text-left">
          <table className="w-full border-collapse">
            <thead className="bg-[#050505] text-gray-400 font-bold sticky top-0 border-b border-gray-800 z-10">
              <tr>
                <th className="p-3">Timeline</th>
                <th className="p-3">Principal Restitution</th>
                <th className="p-3">Interest Premium</th>
                <th className="p-3">Total Serviced</th>
                <th className="p-3">Closing Outstanding</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/40 text-gray-300 font-mono">
              {schedule.map((row) => (
                <tr key={row.year} className="hover:bg-blue-950/10 transition-colors">
                  <td className="p-3 font-sans font-medium text-gray-400">Year {row.year}</td>
                  <td className="p-3 text-emerald-500/90">{formatINR(row.principalPaid)}</td>
                  <td className="p-3 text-blue-400/90">{formatINR(row.interestPaid)}</td>
                  <td className="p-3 text-gray-400">{formatINR(row.totalPaid)}</td>
                  <td className="p-3 text-gray-100 font-bold">{formatINR(row.endingBalance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
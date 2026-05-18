import React, { useState } from 'react';
import { tokens } from './theme';

export const Panel = ({ children, className = "", noPad = false }) => (
  <section className={`bg-[#0A0D14] border border-gray-800/60 rounded-xl ${noPad ? '' : 'p-5 md:p-6'} shadow-[0_2px_12px_-4px_rgba(0,0,0,0.4)] ${className}`}>
    {children}
  </section>
);

export const SectionCard = ({ title, subtitle, children, className = "", noBg = false }) => (
  <Panel className={className} noPad={noBg}>
    {(title || subtitle) && (
      <header className="mb-5 pb-3 border-b border-gray-800/50">
        {title && <h2 className="text-base font-semibold text-gray-100">{title}</h2>}
        {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
      </header>
    )}
    {children}
  </Panel>
);

export const MetricCard = ({ title, value, unit, type = "default" }) => {
  const styles = {
    primary: "border-blue-900/30 bg-blue-950/10 text-blue-400",
    insight: "border-emerald-900/30 bg-emerald-950/10 text-emerald-400",
    default: "border-gray-800/50 bg-[#0A0D14] text-gray-100"
  };
  return (
    <article className={`${styles[type] || styles.default} border rounded-xl p-5 shadow-sm transition-colors`}>
      <h3 className="text-[11px] text-gray-500 font-semibold mb-1.5 uppercase tracking-wider">{title}</h3>
      <div className="text-2xl md:text-3xl font-semibold break-words leading-tight">{value}</div>
      {unit && <span className="text-xs text-gray-500 mt-1.5 block">{unit}</span>}
    </article>
  );
};

export const FeaturedInsightCard = ({ label, insight }) => (
  <article className="p-5 rounded-xl border border-blue-900/40 bg-gradient-to-br from-blue-950/20 to-[#0A0D14] shadow-inner">
    <span className="block text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-2 flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>{label}
    </span>
    <p className="text-sm font-medium leading-relaxed text-gray-200">{insight}</p>
  </article>
);

export const InsightCard = ({ label, insight, type = "default" }) => {
  const styles = {
    warning: "border-amber-900/30 bg-amber-950/10 text-amber-400",
    default: "border-gray-800/50 bg-transparent text-gray-300"
  };
  return (
    <article className={`p-4 rounded-xl border ${styles[type] || styles.default}`}>
      <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">{label}</span>
      <p className="text-sm leading-relaxed">{insight}</p>
    </article>
  );
};

// Upgraded Numerical Confidence Badge
export const ConfidenceBadge = ({ confidence }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const color = confidence.score >= 80 ? "emerald" : confidence.score >= 60 ? "amber" : "red";

  return (
    <div className="relative inline-block" onMouseEnter={() => setShowTooltip(true)} onMouseLeave={() => setShowTooltip(false)}>
      <div className={`cursor-help inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-[11px] font-bold tracking-wider bg-${color}-900/30 text-${color}-400 border-${color}-800/50 shadow-sm`}>
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70"></span>
        Data Confidence: {confidence.score}/100
      </div>
      
      {showTooltip && (
        <div className="absolute right-0 sm:left-0 top-full mt-2 w-72 p-4 bg-[#0A0D14] border border-gray-700 rounded-lg shadow-2xl z-50">
          <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-2 border-b border-gray-700 pb-2">Heuristic Reliability Factors</span>
          <ul className="space-y-2">
            {confidence.reasons.map((r, i) => (
              <li key={i} className="text-xs text-gray-300 flex items-start gap-2 leading-relaxed">
                <span className={`text-${color}-500 mt-0.5`}>•</span>{r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

// Prominent Contextual Disclaimer
export const DisclaimerCard = ({ items }) => (
  <aside className="p-5 rounded-xl border-l-4 border-l-amber-500 border-y border-r border-y-amber-900/30 border-r-amber-900/30 bg-amber-950/10">
    <div className="flex items-center gap-2 mb-3">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-500"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      <span className="text-[11px] font-bold text-amber-500 uppercase tracking-wider">Important Advisory</span>
    </div>
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="text-xs text-amber-200/70 flex items-start gap-2 leading-relaxed">
          <span className="text-amber-500 mt-0.5">•</span>{item}
        </li>
      ))}
    </ul>
  </aside>
);
import React, { useState } from 'react';
import { TrendingUp, Gauge, BarChart3, MapPin, Clock, ChevronDown, Info } from 'lucide-react';

export const AnalysisView: React.FC = () => {
  const [timeGranularity, setTimeGranularity] = useState<'month' | 'quarter' | 'year'>('month');

  // Time series points for observed frequency
  const timePoints = [
    { date: '2025-01-01', count: 2 },
    { date: '2025-02-01', count: 2 },
    { date: '2025-03-01', count: 3 },
    { date: '2025-04-01', count: 3 },
    { date: '2025-05-01', count: 2 },
  ];

  // Severity distribution
  const severityData = [
    { label: 'MEDIUM', count: 4, max: 4, widthPct: 100 },
    { label: 'HIGH', count: 4, max: 4, widthPct: 100 },
    { label: 'LOW', count: 3, max: 4, widthPct: 75 },
    { label: 'CRITICAL', count: 1, max: 4, widthPct: 25 },
  ];

  // Category breakdown
  const categoryData = [
    { name: 'Theft', count: 4, heightPct: 80 },
    { name: 'Burglary', count: 2, heightPct: 40 },
    { name: 'Robbery', count: 2, heightPct: 40 },
    { name: 'Assault', count: 2, heightPct: 40 },
    { name: 'Vandalism', count: 1, heightPct: 20 },
    { name: 'Fraud', count: 1, heightPct: 20 },
  ];

  // Area breakdown
  const areaData = [
    { name: 'New Haven', count: 3, heightPct: 75 },
    { name: 'Independence L...', fullName: 'Independence Layout', count: 3, heightPct: 75 },
    { name: 'Abakpa Nike', count: 2, heightPct: 50 },
    { name: 'Ogui', count: 2, heightPct: 50 },
    { name: 'Trans-Ekulu', count: 2, heightPct: 50 },
  ];

  return (
    <div id="analysis-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Title & Scope Header */}
      <div id="analysis-header-block" className="mb-8">
        <span 
          id="analysis-eyebrow"
          className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
        >
          ANALYTICAL VIEWS
        </span>
        <h1 
          id="analysis-main-title"
          className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
        >
          Look for the shape.
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p 
            id="analysis-subtext"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            Grouped counts and time series are descriptive views of the connected records. They do not adjust for reporting propensity, population, or exposure.
          </p>

          {/* Granularity Dropdown (month) */}
          <div className="self-start lg:self-center shrink-0">
            <div className="relative inline-block">
              <button
                id="btn-granularity-selector"
                className="border border-[#E2DDD3] bg-white rounded-2xl px-4 py-2 text-xs text-[#141C2E] font-medium flex items-center gap-2 shadow-2xs hover:bg-neutral-50 transition-colors cursor-pointer"
                onClick={() => setTimeGranularity(timeGranularity === 'month' ? 'quarter' : 'month')}
              >
                <Clock className="w-3.5 h-3.5 text-[#D48B28]" />
                <span className="capitalize">{timeGranularity}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 1: 2 Cards (Observed frequency & Intensity mix) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Card 1: RECORDS OVER TIME (7 cols) */}
        <div 
          id="card-records-over-time"
          className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
                RECORDS OVER TIME
              </span>
              <TrendingUp className="w-4 h-4 text-[#E5A13B]" strokeWidth={2.2} />
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141C2E] font-normal mt-2.5 mb-8">
              Observed frequency
            </h2>
          </div>

          {/* Time Series Canvas Area */}
          <div className="relative pt-6 pb-2">
            {/* Horizontal dashed reference lines */}
            <div className="space-y-12 mb-6">
              <div className="border-b border-dashed border-[#EAE4D9]/90 w-full" />
              <div className="border-b border-dashed border-[#EAE4D9]/90 w-full" />
            </div>

            {/* Subtle trendline vector */}
            <svg 
              className="w-full h-16 absolute top-10 left-0 right-0 pointer-events-none opacity-80" 
              viewBox="0 0 500 60" 
              preserveAspectRatio="none"
            >
              <path 
                d="M 20 40 Q 120 40, 180 25 T 320 20 T 420 30 T 480 35" 
                fill="none" 
                stroke="#E5A13B" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
              />
              <circle cx="20" cy="40" r="3" fill="#E5A13B" />
              <circle cx="180" cy="25" r="3" fill="#E5A13B" />
              <circle cx="320" cy="20" r="3" fill="#E5A13B" />
              <circle cx="420" cy="30" r="3" fill="#E5A13B" />
              <circle cx="480" cy="35" r="3" fill="#E5A13B" />
            </svg>

            {/* X-axis date labels */}
            <div className="border-t border-[#EAE4D9] pt-3 flex items-center justify-between font-mono text-[10.5px] text-[#7E8B9F]">
              {timePoints.map((tp) => (
                <span key={tp.date}>{tp.date}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: BY SEVERITY (5 cols) */}
        <div 
          id="card-by-severity"
          className="lg:col-span-5 bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
                BY SEVERITY
              </span>
              <Gauge className="w-4 h-4 text-[#E5A13B]" strokeWidth={2.2} />
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141C2E] font-normal mt-2.5 mb-8">
              Intensity mix
            </h2>

            {/* Severity horizontal progress bars */}
            <div className="space-y-4 pt-1">
              {severityData.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="font-mono text-[11px] font-medium text-[#7E8B9F] w-18 shrink-0">
                    {item.label}
                  </span>
                  <div className="flex-1 h-3 bg-[#F0EBE1] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#161D2E] rounded-full transition-all duration-500"
                      style={{ width: `${item.widthPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#141C2E] w-4 text-right">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: 2 Cards (GROUPED BY CATEGORY & GROUPED BY AREA) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Card 3: GROUPED BY CATEGORY */}
        <div 
          id="card-grouped-category"
          className="bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs flex flex-col justify-between min-h-[280px]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
                GROUPED BY CATEGORY
              </span>
              <BarChart3 className="w-4 h-4 text-[#E5A13B]" strokeWidth={2.2} />
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141C2E] font-normal mt-2.5 mb-6">
              What is reported
            </h2>
          </div>

          {/* Minimalist Bar Columns with Numbers on baseline */}
          <div>
            <div className="border-b border-[#EAE4D9] pb-4 flex items-end justify-between px-2">
              {categoryData.map((c) => (
                <div key={c.name} className="flex flex-col items-center group cursor-pointer">
                  <span className="font-bold text-[15px] text-[#141C2E] group-hover:text-[#D48B28] transition-colors mb-1">
                    {c.count}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-3 flex items-start justify-between px-1 text-center">
              {categoryData.map((c) => (
                <span key={c.name} className="text-[12px] text-[#525F75] font-normal w-14 truncate" title={c.name}>
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card 4: GROUPED BY AREA */}
        <div 
          id="card-grouped-area"
          className="bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs flex flex-col justify-between min-h-[280px]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
                GROUPED BY AREA
              </span>
              <MapPin className="w-4 h-4 text-[#E5A13B]" strokeWidth={2.2} />
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141C2E] font-normal mt-2.5 mb-6">
              Where it is recorded
            </h2>
          </div>

          {/* Area Numbers on baseline */}
          <div>
            <div className="border-b border-[#EAE4D9] pb-4 flex items-end justify-between px-2">
              {areaData.map((a) => (
                <div key={a.name} className="flex flex-col items-center group cursor-pointer">
                  <span className="font-bold text-[15px] text-[#141C2E] group-hover:text-[#D48B28] transition-colors mb-1">
                    {a.count}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-3 flex items-start justify-between px-1 text-center">
              {areaData.map((a) => (
                <span key={a.name} className="text-[12px] text-[#525F75] font-normal w-18 truncate" title={a.fullName || a.name}>
                  {a.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Bottom Full-Width Methodological Callout */}
      <div 
        id="analysis-disclaimer-callout"
        className="bg-[#FAF4E9] rounded-3xl border border-[#ECD9BF] p-6 sm:p-7 shadow-xs flex items-start gap-3.5"
      >
        <div className="mt-0.5 text-[#D48B28] shrink-0">
          <Info className="w-4 h-4 text-[#D48B28]" />
        </div>
        <p className="text-[13.5px] leading-[1.62] text-[#4A5568] font-normal">
          Counts are returned by the API. A high count can reflect many things—including reporting access, recording practices, or population—so use this view to form questions, not to assign blame.
        </p>
      </div>
    </div>
  );
};

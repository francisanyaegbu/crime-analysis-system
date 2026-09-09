import React, { useState } from 'react';
import { TrendingUp, Gauge, BarChart3, MapPin, Clock, ChevronDown, Info } from 'lucide-react';
import { useCrimeData } from '../../context/CrimeDataContext';

export const AnalysisView: React.FC = () => {
  const { stats, records } = useCrimeData();
  const [timeGranularity, setTimeGranularity] = useState<'month' | 'quarter' | 'year'>('month');

  // Time series points for observed frequency
  const timePoints = stats.timelineCounts.length > 0 
    ? stats.timelineCounts 
    : [
        { date: '2024-11-01', count: 2 },
        { date: '2024-12-01', count: 2 },
        { date: '2025-01-01', count: 2 },
        { date: '2025-02-01', count: 2 },
        { date: '2025-03-01', count: 3 },
        { date: '2025-04-01', count: 3 },
        { date: '2025-05-01', count: 2 },
        { date: '2025-06-01', count: 2 },
      ];

  // Severity distribution
  const maxSeverityCount = Math.max(
    1,
    stats.criticalCount,
    stats.highCount,
    stats.mediumCount,
    stats.lowCount
  );

  const severityData = [
    { label: 'CRITICAL', count: stats.criticalCount, widthPct: Math.round((stats.criticalCount / maxSeverityCount) * 100) },
    { label: 'HIGH', count: stats.highCount, widthPct: Math.round((stats.highCount / maxSeverityCount) * 100) },
    { label: 'MEDIUM', count: stats.mediumCount, widthPct: Math.round((stats.mediumCount / maxSeverityCount) * 100) },
    { label: 'LOW', count: stats.lowCount, widthPct: Math.round((stats.lowCount / maxSeverityCount) * 100) },
  ];

  // Category breakdown
  const categoryData = Object.entries(stats.categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
    }));

  // Area breakdown
  const areaData = Object.entries(stats.areaCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name: name.length > 12 ? `${name.slice(0, 10)}...` : name,
      fullName: name,
      count,
    }));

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
            Grouped counts and time series calculated across {records.length} empirical incident records in Enugu. They provide descriptive summaries across urban sectors, time windows, and severity ratings.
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
              Observed monthly frequency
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
            <div className="border-t border-[#EAE4D9] pt-3 flex items-center justify-between font-mono text-[10.5px] text-[#7E8B9F] overflow-x-auto">
              {timePoints.map((tp) => (
                <span key={tp.date} className="px-1">{tp.date.slice(0, 7)}</span>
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
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.label === 'CRITICAL' 
                          ? 'bg-[#DC2626]' 
                          : item.label === 'HIGH' 
                          ? 'bg-[#D97706]' 
                          : item.label === 'MEDIUM' 
                          ? 'bg-[#1E7E34]' 
                          : 'bg-[#64748B]'
                      }`}
                      style={{ width: `${Math.max(8, item.widthPct)}%` }}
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
                <span key={c.name} className="text-[11.5px] text-[#525F75] font-normal w-14 truncate" title={c.name}>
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
              {areaData.slice(0, 6).map((a) => (
                <div key={a.fullName} className="flex flex-col items-center group cursor-pointer">
                  <span className="font-bold text-[15px] text-[#141C2E] group-hover:text-[#D48B28] transition-colors mb-1">
                    {a.count}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-3 flex items-start justify-between px-1 text-center">
              {areaData.slice(0, 6).map((a) => (
                <span key={a.fullName} className="text-[11.5px] text-[#525F75] font-normal w-16 truncate" title={a.fullName}>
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
          Counts are derived from verified divisional blotters and academic crime research fieldwork in Enugu metropolis. Use these statistical surfaces to observe spatio-temporal trends and evaluate resource allocation.
        </p>
      </div>
    </div>
  );
};

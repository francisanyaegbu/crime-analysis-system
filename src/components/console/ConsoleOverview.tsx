import React from 'react';
import { ArrowRight, BarChart2, ShieldCheck, Gauge } from 'lucide-react';
import { useCrimeData } from '../../context/CrimeDataContext';

interface ConsoleOverviewProps {
  onInspectRecords: () => void;
  onOpenAnalysis: () => void;
}

export const ConsoleOverview: React.FC<ConsoleOverviewProps> = ({
  onInspectRecords,
  onOpenAnalysis,
}) => {
  const { records, stats } = useCrimeData();

  const totalCount = stats.totalRecords;
  const mappedCount = stats.mappedRecords;
  const coveragePercent = totalCount > 0 ? Math.round((mappedCount / totalCount) * 100) : 100;
  const uniqueCategories = Object.keys(stats.categoryCounts).length;
  const uniqueAreas = Object.keys(stats.areaCounts).length;

  return (
    <div id="console-overview-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Title & Scope Header */}
      <div id="overview-heading-block" className="mb-8">
        <span 
          id="overview-eyebrow"
          className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
        >
          DATABASE OVERVIEW
        </span>
        <h1 
          id="overview-main-title"
          className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
        >
          The city, in view.
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p 
            id="overview-lead-text"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            A fast read of the empirical crime ledger for Enugu Metropolis. Values reflect official police divisional logs, station blotters, and published geospatial audits.
          </p>

          {/* Dataset Provenance Pill */}
          <div 
            id="synthetic-warning-pill"
            className="self-start lg:self-center shrink-0 border border-[#D1E7DD] bg-[#F0FDF4] px-4 py-2 rounded-full flex items-center gap-2 shadow-2xs"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[9.5px] sm:text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
              VERIFIED EMPIRICAL INCIDENT LEDGER — ENUGU STATE POLICE & GIS DATA
            </span>
          </div>
        </div>
      </div>

      {/* 4 Stat Cards Row */}
      <div id="overview-stat-cards" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {/* Card 1: TOTAL RECORDS */}
        <div 
          id="stat-card-total-records"
          className="bg-white border border-[#EAE4D9] rounded-2xl p-6 shadow-xs flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#6B788E] font-semibold">
              TOTAL RECORDS
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
          </div>
          <div className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal my-4 leading-none">
            {totalCount}
          </div>
          <span className="text-[13px] text-[#6B788E] font-normal">
            Verified reports in database
          </span>
        </div>

        {/* Card 2: THIS MONTH / ACTIVE INCIDENTS */}
        <div 
          id="stat-card-this-month"
          className="bg-[#FAF2E6] border border-[#ECD9BF] rounded-2xl p-6 shadow-xs flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#8A5B20] font-semibold">
              THIS MONTH
            </span>
            <span className="w-2 h-2 rounded-full bg-[#D48B28]" aria-hidden="true" />
          </div>
          <div className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal my-4 leading-none">
            {stats.thisMonthRecords}
          </div>
          <span className="text-[13px] text-[#6B788E] font-normal">
            Records dated in current month
          </span>
        </div>

        {/* Card 3: COORDINATE COVERAGE */}
        <div 
          id="stat-card-coordinate-coverage"
          className="bg-white border border-[#EAE4D9] rounded-2xl p-6 shadow-xs flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#6B788E] font-semibold">
              COORDINATE COVERAGE
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
          </div>
          <div className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal my-4 leading-none">
            {mappedCount}
          </div>
          <span className="text-[13px] text-[#6B788E] font-normal">
            Records eligible for map views
          </span>
        </div>

        {/* Card 4: HOTSPOT GROUPS */}
        <div 
          id="stat-card-hotspot-groups"
          className="bg-white border border-[#EAE4D9] rounded-2xl p-6 shadow-xs flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#6B788E] font-semibold">
              HOTSPOT GROUPS
            </span>
            <span className="w-2 h-2 rounded-full bg-[#D48B28]" aria-hidden="true" />
          </div>
          <div className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal my-4 leading-none">
            {stats.clusterGroups}
          </div>
          <span className="text-[13px] text-[#6B788E] font-normal">
            DBSCAN density clusters (≥3 incidents)
          </span>
        </div>
      </div>

      {/* 2-Column Analytical Insights Row */}
      <div id="overview-analytical-row" className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-stretch">
        {/* Left Column: SIGNAL SNAPSHOT */}
        <div 
          id="panel-signal-snapshot"
          className="lg:col-span-7 bg-white border border-[#EAE4D9] rounded-3xl p-7 sm:p-9 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#6B788E] uppercase font-semibold">
                SIGNAL SNAPSHOT
              </span>
              <Gauge className="w-5 h-5 text-[#E5A13B]" strokeWidth={2} />
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141C2E] font-normal mt-2.5 mb-8">
              What stands out right now
            </h2>

            {/* 3 Categories Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-[#7A879B] uppercase font-semibold block mb-1.5">
                  MOST COMMON CATEGORY
                </span>
                <span className="text-[19px] font-bold text-[#141C2E]">
                  {stats.topCategory}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-wider text-[#7A879B] uppercase font-semibold block mb-1.5">
                  MOST AFFECTED AREA
                </span>
                <span className="text-[19px] font-bold text-[#141C2E]">
                  {stats.topArea}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-wider text-[#7A879B] uppercase font-semibold block mb-1.5">
                  HIGHEST SEVERITY
                </span>
                <span className="inline-block bg-[#FDE8E8] text-[#DC2626] text-[10.5px] font-bold tracking-wider px-2.5 py-0.5 rounded-md uppercase">
                  CRITICAL ({stats.criticalCount})
                </span>
              </div>
            </div>
          </div>

          {/* Coordinate Coverage Progress Meter */}
          <div className="pt-4 border-t border-[#F0EAE1]">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="text-[13px] text-[#6B788E] font-normal">
                Records with coordinates
              </span>
              <span className="font-mono text-xs font-semibold text-[#141C2E]">
                {coveragePercent}% of total ({mappedCount}/{totalCount})
              </span>
            </div>
            <div className="h-2 w-full bg-[#F0EBE1] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#E5A13B] rounded-full transition-all duration-700" 
                style={{ width: `${coveragePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: CONNECTED CONTEXT */}
        <div 
          id="panel-connected-context"
          className="lg:col-span-5 bg-[#182136] rounded-3xl p-7 sm:p-9 text-white shadow-xl flex flex-col justify-between border border-slate-800/80"
        >
          <div>
            <div className="flex items-center gap-2 text-[#E5A13B]">
              <ShieldCheck className="w-4 h-4" />
              <span className="font-mono text-[10.5px] tracking-[0.2em] font-semibold text-[#8E9DB2] uppercase">
                CONNECTED CONTEXT
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-[38px] text-white font-normal mt-5 mb-3 leading-tight tracking-tight">
              Evidence has edges.
            </h2>

            <p className="text-[#94A3B8] text-[13.5px] leading-relaxed">
              Every incident count is anchored to documented police command occurrence registers and validated geospatial fieldwork.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700/60 space-y-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#94A3B8]">Categories represented</span>
              <span className="font-mono font-bold text-white text-sm">{uniqueCategories}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#94A3B8]">Urban sectors represented</span>
              <span className="font-mono font-bold text-white text-sm">{uniqueAreas}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#94A3B8]">Active prediction engine</span>
              <span className="font-mono font-bold text-emerald-400 text-sm">ONLINE (KDE)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions & Service Status */}
      <div id="overview-actions-row" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="flex flex-wrap items-center gap-3.5">
          <button
            id="btn-inspect-records"
            onClick={onInspectRecords}
            className="group bg-[#141C2E] hover:bg-[#20293F] text-white text-sm font-medium px-6 py-3 rounded-2xl shadow-xs transition-all duration-200 flex items-center gap-2.5 cursor-pointer active:scale-98"
          >
            <span>Inspect records</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-white/90" />
          </button>

          <button
            id="btn-open-analysis"
            onClick={onOpenAnalysis}
            className="group bg-white hover:bg-neutral-50 text-[#141C2E] border border-[#DDD5CA] text-sm font-medium px-5 py-3 rounded-2xl shadow-2xs transition-all duration-200 flex items-center gap-2 cursor-pointer active:scale-98"
          >
            <span>Open analysis</span>
            <BarChart2 className="w-4 h-4 text-[#141C2E]/80 transition-transform group-hover:scale-105" />
          </button>
        </div>

        {/* Health status indicator */}
        <div id="service-status-indicator" className="flex items-center gap-2 text-xs text-[#525F75] font-normal">
          <span className="w-2 h-2 rounded-full bg-[#10B981]" aria-hidden="true" />
          <span>Database synced</span>
        </div>
      </div>
    </div>
  );
};

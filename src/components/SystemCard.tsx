import React, { useState } from 'react';

interface SystemCardProps {
  onToggleStatus?: () => void;
}

export const SystemCard: React.FC<SystemCardProps> = ({ onToggleStatus }) => {
  const [isLive, setIsLive] = useState(false);

  const handleToggle = () => {
    setIsLive(!isLive);
    if (onToggleStatus) onToggleStatus();
  };

  return (
    <div id="system-card-container" className="relative w-full max-w-[560px] mx-auto lg:ml-auto select-none">
      {/* Main Dark Console Card */}
      <div 
        id="system-view-card"
        className="relative bg-[#161D2E] text-white rounded-[28px] p-7 sm:p-9 md:p-10 shadow-2xl shadow-slate-950/20 border border-slate-800/60 overflow-hidden"
      >
        {/* Subtle Engineering Grid / Technical Hatch Pattern */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.045]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
            backgroundSize: '18px 18px'
          }}
          aria-hidden="true"
        />

        {/* Top Header Row */}
        <div className="relative z-10 flex items-center justify-between">
          <span 
            id="system-view-index"
            className="text-[11px] font-mono tracking-[0.25em] text-[#8695AA] uppercase font-medium"
          >
            SYSTEM VIEW / 01
          </span>

          {/* Golden Pulse Wave Icon (Electrocardiogram/Telemetry style) */}
          <div 
            id="system-pulse-icon"
            className="text-[#E5A13B] flex items-center justify-center"
            title="Telemetry active"
          >
            <svg 
              className="w-7 h-5" 
              viewBox="0 0 32 20" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M1 10.5H8.5L11.5 2.5L16.5 17.5L20.5 7.5L23.5 12.5H31" 
                stroke="#E5A13B" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>
        </div>

        {/* Philosophy Subheading */}
        <div className="relative z-10 mt-4 mb-12 sm:mb-14">
          <h2 
            id="card-subheading" 
            className="text-lg sm:text-[21px] font-semibold text-white tracking-[-0.01em]"
          >
            Evidence, not spectacle.
          </h2>
        </div>

        {/* Metrics Display Grid */}
        <div id="card-metrics-grid" className="relative z-10 grid grid-cols-2 gap-6 sm:gap-10 mb-14">
          {/* Metric 1: Coordinates */}
          <div className="flex flex-col">
            <span 
              id="metric-coordinates-label"
              className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-[#7E8B9F] font-medium"
            >
              COORDINATES
            </span>
            <span 
              id="metric-coordinates-val"
              className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-normal text-white mt-1.5 leading-none tracking-tight"
            >
              Mapped
            </span>
          </div>

          {/* Metric 2: Provenance */}
          <div className="flex flex-col">
            <span 
              id="metric-provenance-label"
              className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-[#7E8B9F] font-medium"
            >
              PROVENANCE
            </span>
            <span 
              id="metric-provenance-val"
              className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-normal text-white mt-1.5 leading-none tracking-tight"
            >
              Visible
            </span>
          </div>
        </div>

        {/* Technical Baseline & Database Connection Status */}
        <div id="card-status-section" className="relative z-10 pt-4">
          <div className="flex items-center justify-between text-xs mb-3">
            <span 
              id="db-connection-label" 
              className="text-[12px] text-[#8695AA] font-medium"
            >
              Database connection
            </span>
            <button
              id="db-status-badge"
              onClick={handleToggle}
              className="flex items-center gap-2 font-mono text-[11px] sm:text-[12px] text-[#E5A13B] font-medium hover:text-[#f3b55c] transition-colors cursor-pointer"
              title="Click to toggle simulated live streaming"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E5A13B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E5A13B]" />
              </span>
              <span>{isLive ? 'Stream synchronized (1,482 events)' : 'Awaiting live data'}</span>
            </button>
          </div>

          {/* Horizontal Progress / Meter Bar */}
          <div 
            id="connection-meter-track"
            className="h-[3.5px] w-full bg-[#20293D] rounded-full overflow-hidden"
          >
            <div 
              id="connection-meter-active"
              className={`h-full bg-[#E5A13B] rounded-full transition-all duration-700 ease-out ${
                isLive ? 'w-full bg-emerald-400' : 'w-[28%]'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Floating Badge: STUDY BOUNDARY / Enugu Metropolis */}
      <div 
        id="study-boundary-badge"
        className="absolute -bottom-5 left-4 sm:-bottom-6 sm:left-6 z-20 bg-white rounded-[18px] px-5 py-3.5 shadow-xl shadow-slate-900/10 border border-neutral-100/90 flex flex-col min-w-[170px]"
      >
        <span 
          id="study-boundary-label" 
          className="text-[9.5px] font-mono tracking-[0.22em] text-[#8C96A6] uppercase font-semibold leading-none mb-1.5"
        >
          STUDY BOUNDARY
        </span>
        <span 
          id="study-boundary-val" 
          className="text-[14.5px] font-bold text-[#141C2E] leading-tight"
        >
          Enugu Metropolis
        </span>
      </div>
    </div>
  );
};

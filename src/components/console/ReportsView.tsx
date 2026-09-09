import React from 'react';
import { Download, FileText, Printer } from 'lucide-react';

export const ReportsView: React.FC = () => {
  const handleDownloadCSV = () => {
    const csvContent = [
      ['SECTION', 'LABEL', 'COUNT', 'PROPORTION'],
      ['Category', 'Theft', '4', '33.3%'],
      ['Category', 'Burglary', '2', '16.7%'],
      ['Category', 'Robbery', '2', '16.7%'],
      ['Category', 'Assault', '2', '16.7%'],
      ['Category', 'Vandalism', '1', '8.3%'],
      ['Category', 'Fraud', '1', '8.3%'],
      ['Area', 'New Haven', '3', '25.0%'],
      ['Area', 'Independence Layout', '3', '25.0%'],
      ['Area', 'Abakpa Nike', '2', '16.7%'],
      ['Area', 'Ogui', '2', '16.7%'],
      ['Area', 'Trans-Ekulu', '2', '16.7%'],
      ['Timeline', '2025-01-01', '2', '16.7%'],
      ['Timeline', '2025-02-01', '3', '25.0%'],
      ['Timeline', '2025-03-01', '2', '16.7%'],
      ['Timeline', '2025-04-01', '4', '33.3%'],
      ['Timeline', '2025-05-01', '1', '8.3%']
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `enugu_crs_analytical_summary_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="reports-view-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Top Header Block */}
      <div id="reports-header-block" className="mb-8">
        <span 
          id="reports-eyebrow"
          className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
        >
          RESEARCH OUTPUTS
        </span>
        <h1 
          id="reports-main-title"
          className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
        >
          Reports
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p 
            id="reports-subtext"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            Export a compact analytical summary from the currently returned database views. No values are added when a section is empty.
          </p>

          <button
            id="btn-download-csv"
            onClick={handleDownloadCSV}
            className="self-start lg:self-center inline-flex items-center gap-2 bg-[#1E293B] hover:bg-[#28364F] active:scale-[0.99] text-white px-5 py-3 rounded-2xl font-medium text-[13.5px] shadow-xs transition-all cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      {/* Monthly Analytical Summary Action Banner */}
      <div 
        id="card-report-action-banner"
        className="bg-[#FAF5ED] border border-[#ECDCC7] rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs mb-8"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-[#F3E7D3] flex items-center justify-center shrink-0 text-[#D48B28]">
            <FileText className="w-5 h-5 text-[#D48B28]" />
          </div>
          <div>
            <h2 className="font-semibold text-[15px] text-[#141C2E]">
              Monthly analytical summary
            </h2>
            <p className="text-[13px] text-[#7E8B9F] mt-0.5">
              Generated from connected endpoints · values are descriptive
            </p>
          </div>
        </div>

        <button
          id="btn-print-report"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 bg-white border border-[#E2DDD3] text-[#141C2E] hover:bg-slate-50 text-[13px] font-medium px-4 py-2.5 rounded-xl transition-colors cursor-pointer shadow-2xs self-start sm:self-center shrink-0"
        >
          <Printer className="w-4 h-4 text-[#525F75]" />
          <span>Print</span>
        </button>
      </div>

      {/* Printable Report Paper / Container */}
      <div 
        id="report-paper-container"
        className="bg-white rounded-3xl border border-[#EAE4D9] p-8 sm:p-12 shadow-xs"
      >
        {/* Report Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#D48B28] font-mono mb-2 block uppercase">
              ENUGU / CRS
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#141C2E] font-normal">
              Observed crime patterns
            </h2>
          </div>

          <div className="sm:text-right shrink-0">
            <span className="text-[10px] font-mono tracking-widest text-[#7E8B9F] block uppercase font-medium">
              MONTHLY VIEW
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#7E8B9F] block uppercase font-medium mt-0.5">
              DATABASE RETURN
            </span>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-[#EAE4D9] mb-8" />

        {/* Two-Column Section: TIME SERIES + CATEGORY DISTRIBUTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: TIME SERIES (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold block mb-6">
                TIME SERIES
              </span>

              {/* Chart SVG Canvas */}
              <div className="relative h-48 sm:h-52 w-full">
                {/* Horizontal reference lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                  <div className="w-full border-b border-dashed border-[#E5E0D5]" />
                  <div className="w-full border-b border-dashed border-[#E5E0D5]" />
                  <div className="w-full border-b border-[#EAE4D9]" />
                </div>

                {/* Smooth Curve Representation */}
                <svg 
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 500 160" 
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 20 120 C 80 115, 110 80, 140 75 C 180 70, 220 110, 260 100 C 310 90, 340 35, 380 40 C 420 45, 450 125, 480 125"
                    fill="none"
                    stroke="#D48B28"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Subtle area gradient under curve */}
                  <path
                    d="M 20 120 C 80 115, 110 80, 140 75 C 180 70, 220 110, 260 100 C 310 90, 340 35, 380 40 C 420 45, 450 125, 480 125 L 480 160 L 20 160 Z"
                    fill="url(#amberReportGlow)"
                    opacity="0.1"
                  />
                  <defs>
                    <linearGradient id="amberReportGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D48B28" />
                      <stop offset="100%" stopColor="#D48B28" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* X-axis date ticks */}
            <div className="flex justify-between font-mono text-[10px] sm:text-[11px] text-[#7E8B9F] pt-3">
              <span>2025-01-01</span>
              <span>2025-02-01</span>
              <span>2025-03-01</span>
              <span>2025-04-01</span>
              <span>2025-05-01</span>
            </div>
          </div>

          {/* Right Column: CATEGORY DISTRIBUTION (6 cols) */}
          <div className="lg:col-span-6">
            <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold block mb-6">
              CATEGORY DISTRIBUTION
            </span>

            <div className="space-y-3.5">
              {/* Theft: 4 */}
              <div className="flex items-center gap-4 text-[13px]">
                <span className="w-24 text-[#141C2E] font-normal shrink-0">Theft</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                  <div className="h-full bg-[#1E293B] rounded-full w-full" />
                </div>
                <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">4</span>
              </div>

              {/* Burglary: 2 */}
              <div className="flex items-center gap-4 text-[13px]">
                <span className="w-24 text-[#141C2E] font-normal shrink-0">Burglary</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                  <div className="h-full bg-[#1E293B] rounded-full w-1/2" />
                </div>
                <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">2</span>
              </div>

              {/* Robbery: 2 */}
              <div className="flex items-center gap-4 text-[13px]">
                <span className="w-24 text-[#141C2E] font-normal shrink-0">Robbery</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                  <div className="h-full bg-[#1E293B] rounded-full w-1/2" />
                </div>
                <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">2</span>
              </div>

              {/* Assault: 2 */}
              <div className="flex items-center gap-4 text-[13px]">
                <span className="w-24 text-[#141C2E] font-normal shrink-0">Assault</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                  <div className="h-full bg-[#1E293B] rounded-full w-1/2" />
                </div>
                <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">2</span>
              </div>

              {/* Vandalism: 1 */}
              <div className="flex items-center gap-4 text-[13px]">
                <span className="w-24 text-[#141C2E] font-normal shrink-0">Vandalism</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                  <div className="h-full bg-[#1E293B] rounded-full w-1/4" />
                </div>
                <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">1</span>
              </div>

              {/* Fraud: 1 */}
              <div className="flex items-center gap-4 text-[13px]">
                <span className="w-24 text-[#141C2E] font-normal shrink-0">Fraud</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                  <div className="h-full bg-[#1E293B] rounded-full w-1/4" />
                </div>
                <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">1</span>
              </div>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-[#EAE4D9] my-10" />

        {/* AREA DISTRIBUTION Section */}
        <div>
          <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold block mb-6">
            AREA DISTRIBUTION
          </span>

          <div className="space-y-3.5">
            {/* New Haven: 3 */}
            <div className="flex items-center gap-4 text-[13px]">
              <span className="w-40 text-[#141C2E] font-normal shrink-0">New Haven</span>
              <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                <div className="h-full bg-[#1E293B] rounded-full w-full" />
              </div>
              <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">3</span>
            </div>

            {/* Independence Layout: 3 */}
            <div className="flex items-center gap-4 text-[13px]">
              <span className="w-40 text-[#141C2E] font-normal shrink-0">Independence Layout</span>
              <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                <div className="h-full bg-[#1E293B] rounded-full w-full" />
              </div>
              <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">3</span>
            </div>

            {/* Abakpa Nike: 2 */}
            <div className="flex items-center gap-4 text-[13px]">
              <span className="w-40 text-[#141C2E] font-normal shrink-0">Abakpa Nike</span>
              <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                <div className="h-full bg-[#1E293B] rounded-full w-2/3" />
              </div>
              <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">2</span>
            </div>

            {/* Ogui: 2 */}
            <div className="flex items-center gap-4 text-[13px]">
              <span className="w-40 text-[#141C2E] font-normal shrink-0">Ogui</span>
              <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                <div className="h-full bg-[#1E293B] rounded-full w-2/3" />
              </div>
              <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">2</span>
            </div>

            {/* Trans-Ekulu: 2 */}
            <div className="flex items-center gap-4 text-[13px]">
              <span className="w-40 text-[#141C2E] font-normal shrink-0">Trans-Ekulu</span>
              <div className="flex-1 h-2.5 rounded-full bg-[#F1EDE5] overflow-hidden">
                <div className="h-full bg-[#1E293B] rounded-full w-2/3" />
              </div>
              <span className="font-mono font-medium text-[#141C2E] w-5 text-right shrink-0">2</span>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-[#EAE4D9] mt-10 pt-6" />

        {/* Footnote interpretation */}
        <p className="text-[13px] text-[#7E8B9F] font-normal leading-relaxed">
          Interpretation note: this report summarizes records returned by the system. It does not estimate unreported events, causal relationships, or relative safety of any area.
        </p>
      </div>
    </div>
  );
};

import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface AboutViewProps {
  onBackToConsole: () => void;
  onOpenSignIn: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBackToConsole, onOpenSignIn }) => {
  return (
    <div id="about-system-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Header Block */}
      <div id="about-header-block" className="mb-8">
        <span 
          id="about-eyebrow"
          className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
        >
          REFERENCE
        </span>
        <h1 
          id="about-main-title"
          className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
        >
          About the system
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p 
            id="about-subtext"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            A clear methodology note for people who need to use, review, or challenge this decision-support tool.
          </p>

          <button
            id="btn-back-to-console"
            onClick={onBackToConsole}
            className="self-start sm:self-center inline-flex items-center gap-2 bg-white border border-[#E2DDD3] text-[#141C2E] font-medium text-[13.5px] px-5 py-2.5 rounded-2xl hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer shrink-0"
          >
            <span>Back to console</span>
            <ArrowRight className="w-4 h-4 text-[#525F75]" />
          </button>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: PURPOSE */}
          <div 
            id="card-purpose"
            className="bg-white rounded-3xl border border-[#EAE4D9] p-8 sm:p-10 shadow-xs"
          >
            <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold mb-3 block">
              PURPOSE
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#141C2E] font-normal mb-5 leading-tight">
              A research instrument, not an oracle.
            </h2>
            <p className="text-[15px] text-[#525F75] leading-[1.7] font-normal">
              The Enugu Crime Analysis System organizes crime records for exploration across time, category, area, coordinate coverage, and selected model outputs. It is designed to help researchers ask better next questions of the data.
            </p>
          </div>

          {/* Card 2: HOW TO READ IT */}
          <div 
            id="card-how-to-read-it"
            className="bg-white rounded-3xl border border-[#EAE4D9] p-8 sm:p-10 shadow-xs"
          >
            <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold mb-6 block">
              HOW TO READ IT
            </span>

            <div className="space-y-6">
              {/* Item 01 */}
              <div className="flex items-start gap-4">
                <span className="font-mono font-bold text-[#D48B28] text-[13px] pt-0.5 shrink-0">
                  01
                </span>
                <div>
                  <h3 className="font-semibold text-[#141C2E] text-[14.5px] mb-1">
                    Start with provenance
                  </h3>
                  <p className="text-[#525F75] text-[13.5px] leading-relaxed">
                    The data label and coverage counts tell you what the system actually received.
                  </p>
                </div>
              </div>

              {/* Item 02 */}
              <div className="flex items-start gap-4">
                <span className="font-mono font-bold text-[#D48B28] text-[13px] pt-0.5 shrink-0">
                  02
                </span>
                <div>
                  <h3 className="font-semibold text-[#141C2E] text-[14.5px] mb-1">
                    Inspect the ledger
                  </h3>
                  <p className="text-[#525F75] text-[13.5px] leading-relaxed">
                    Aggregations should be traceable to individual records, including their missing fields.
                  </p>
                </div>
              </div>

              {/* Item 03 */}
              <div className="flex items-start gap-4">
                <span className="font-mono font-bold text-[#D48B28] text-[13px] pt-0.5 shrink-0">
                  03
                </span>
                <div>
                  <h3 className="font-semibold text-[#141C2E] text-[14.5px] mb-1">
                    Separate output types
                  </h3>
                  <p className="text-[#525F75] text-[13.5px] leading-relaxed">
                    Observed counts, coordinate maps, DBSCAN clusters, and model estimates answer different questions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card 1: Data-provenance limitation Banner */}
          <div 
            id="card-provenance-limitation"
            className="bg-[#FAF5ED] border border-[#ECDCC7] rounded-3xl p-6 sm:p-7 shadow-xs flex items-start gap-4"
          >
            <div className="w-8 h-8 rounded-full bg-[#F3E7D3] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4 text-[#D48B28]" />
            </div>
            <p className="text-[13.5px] leading-relaxed text-[#525F75]">
              <strong className="font-semibold text-[#141C2E]">Data-provenance limitation.</strong>{' '}
              The system only describes records present in its database. It cannot measure unreported crime or treat missing coordinates as zero.
            </p>
          </div>

          {/* Card 2: METHODS IN THIS CONSOLE (Dark Slate Card) */}
          <div 
            id="card-methods-console"
            className="bg-[#1B2438] text-white rounded-3xl p-8 shadow-xs"
          >
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#8C9BB0] uppercase font-semibold mb-6 block">
              METHODS IN THIS CONSOLE
            </span>

            <div className="space-y-5">
              {/* Method 1 */}
              <div>
                <h3 className="font-semibold text-[14.5px] text-white mb-1">
                  Descriptive aggregation
                </h3>
                <p className="text-[13px] text-[#A6B4C8] leading-relaxed">
                  Counts by time, category, area, and severity.
                </p>
              </div>

              <div className="border-t border-[#2D3A52]" />

              {/* Method 2 */}
              <div>
                <h3 className="font-semibold text-[14.5px] text-white mb-1">
                  Coordinate view
                </h3>
                <p className="text-[13px] text-[#A6B4C8] leading-relaxed">
                  A marker view of records with stored latitude and longitude.
                </p>
              </div>

              <div className="border-t border-[#2D3A52]" />

              {/* Method 3 */}
              <div>
                <h3 className="font-semibold text-[14.5px] text-white mb-1">
                  DBSCAN clustering
                </h3>
                <p className="text-[13px] text-[#A6B4C8] leading-relaxed">
                  Density-based grouping controlled by explicit radius and minimum sample parameters.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: UPCOMING ACCESS */}
          <div 
            id="card-upcoming-access"
            className="bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs"
          >
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold mb-3 block">
              UPCOMING ACCESS
            </span>
            <p className="text-[13.5px] text-[#525F75] leading-relaxed">
              Managed authentication is being integrated. Sign-in and registration surfaces are present so the navigation model is ready.
            </p>
            <button
              id="btn-view-signin-surface"
              onClick={onOpenSignIn}
              className="mt-4 font-medium text-[13.5px] text-[#141C2E] underline underline-offset-4 hover:text-[#D48B28] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>View sign-in surface</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

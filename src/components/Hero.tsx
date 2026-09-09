import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { SystemCard } from './SystemCard';

interface HeroProps {
  onExploreEvidence: () => void;
  onHowThisWorks: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreEvidence, onHowThisWorks }) => {
  return (
    <section 
      id="hero-section"
      aria-label="Enugu CRS Introduction"
      className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-8 sm:pt-14 pb-24 lg:pb-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-14 items-center">
        {/* Left Column: Conceptual Statement & Direct Action */}
        <div id="hero-statement-column" className="lg:col-span-7 flex flex-col justify-center">
          {/* Eyebrow / Classification Rule */}
          <div id="hero-eyebrow" className="flex items-center gap-3.5 mb-6 sm:mb-8">
            <span 
              className="h-[2px] w-8 sm:w-10 bg-[#D48B28]" 
              aria-hidden="true" 
            />
            <span 
              id="hero-eyebrow-text"
              className="text-[11px] sm:text-[12px] font-bold tracking-[0.26em] text-[#D48B28] uppercase font-sans"
            >
              A RESEARCH INSTRUMENT FOR ENUGU
            </span>
          </div>

          {/* Editorial Display Headline */}
          <h1 
            id="hero-main-title" 
            className="font-editorial text-6xl sm:text-7xl md:text-8xl lg:text-[88px] xl:text-[96px] leading-[0.96] tracking-[-0.02em] text-[#141C2E] font-normal"
          >
            <span>Read the city</span>
            <br />
            <span className="italic text-[#D48B28] font-normal">through its</span>
            <br />
            <span className="italic text-[#D48B28] font-normal">records.</span>
          </h1>

          {/* Explanatory Body */}
          <p 
            id="hero-description" 
            className="mt-8 sm:mt-10 mb-9 sm:mb-11 max-w-[540px] text-base sm:text-[18px] lg:text-[19px] leading-[1.65] text-[#515E74] font-normal"
          >
            A precise workspace for exploring reported crime patterns across Enugu Metropolis.
            Trace what is known, see where evidence is missing, and keep the boundary between
            observation and inference visible.
          </p>

          {/* Action Triggers */}
          <div id="hero-action-buttons" className="flex flex-wrap items-center gap-4">
            <button
              id="cta-explore-evidence"
              onClick={onExploreEvidence}
              className="group bg-[#161D2E] hover:bg-[#20293F] text-white text-[15px] font-medium px-6 py-3.5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-2.5 cursor-pointer active:scale-98"
            >
              <span>Explore the evidence</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-white/90" />
            </button>

            <button
              id="cta-how-this-works"
              onClick={onHowThisWorks}
              className="group bg-white hover:bg-[#F3EFEA]/80 text-[#141C2E] border border-[#DDD5CA]/70 text-[15px] font-medium px-6 py-3.5 rounded-2xl shadow-xs transition-all duration-200 flex items-center gap-2.5 cursor-pointer active:scale-98"
            >
              <span>How this works</span>
              <Info className="w-4 h-4 text-[#141C2E]/80 transition-transform group-hover:rotate-6" />
            </button>
          </div>
        </div>

        {/* Right Column: Instrument Telemetry Card */}
        <div id="hero-instrument-column" className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
          <SystemCard />
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const LimitSection: React.FC = () => {
  return (
    <section 
      id="limit-section"
      aria-label="The Important Limit"
      className="w-full border-t border-[#EAE4D9]/80 py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading & Body */}
          <div id="limit-content-col" className="lg:col-span-7">
            <span 
              id="limit-eyebrow"
              className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-5"
            >
              THE IMPORTANT LIMIT
            </span>
            <h2 
              id="limit-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#141C2E] font-normal tracking-[-0.01em] max-w-[520px]"
            >
              This system does not claim to describe unreported crime.
            </h2>
            <p 
              id="limit-body"
              className="mt-6 sm:mt-8 text-base sm:text-[16.5px] leading-[1.68] text-[#5A667A] font-normal max-w-[540px]"
            >
              Its conclusions are bounded by the records available to the database: their dates, categories, locations, and the quality of their entry. Missing coordinates are not zero risk. A model estimate is not a fact.
            </p>
          </div>

          {/* Right Column: Highlight Card with Shield Icon */}
          <div id="limit-callout-col" className="lg:col-span-5">
            <div 
              id="limit-highlight-card"
              className="bg-[#F8F4EA]/80 border border-[#E5DDD0] rounded-3xl p-8 sm:p-10 shadow-xs flex items-start gap-4 sm:gap-5"
            >
              <div 
                id="limit-shield-icon-wrapper"
                className="mt-0.5 text-[#D48B28] shrink-0"
              >
                <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-[#D48B28]" strokeWidth={1.75} />
              </div>
              <p 
                id="limit-card-statement"
                className="text-[14.5px] sm:text-[15.5px] leading-[1.62] text-[#3E4A5C] font-normal"
              >
                The interface carries the database label through every analytical view, so an empty dataset reads as an honest state—not a fabricated dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

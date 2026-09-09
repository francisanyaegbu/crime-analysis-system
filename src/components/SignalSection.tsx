import React from 'react';

interface SignalSectionProps {
  onSelectFeature?: (index: number) => void;
}

export const SignalSection: React.FC<SignalSectionProps> = ({ onSelectFeature }) => {
  const features = [
    {
      num: '01',
      title: 'What was reported?',
      description: 'Search, filter, and inspect the underlying record.',
    },
    {
      num: '02',
      title: 'Where is it visible?',
      description: 'Use coordinate coverage and area views without hiding gaps.',
    },
    {
      num: '03',
      title: 'What is only a model?',
      description: 'Keep hotspot and risk outputs separate from observed facts.',
    },
  ];

  return (
    <section 
      id="signal-section"
      aria-label="What You Can Ask"
      className="w-full border-t border-[#EAE4D9]/80 py-20 lg:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading */}
          <div id="signal-headline-col" className="lg:col-span-5">
            <span 
              id="signal-eyebrow"
              className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-5"
            >
              WHAT YOU CAN ASK
            </span>
            <h2 
              id="signal-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#141C2E] font-normal tracking-[-0.01em] max-w-[420px]"
            >
              A calmer way to look for signal.
            </h2>
          </div>

          {/* Right Column: 3-Segment Card */}
          <div id="signal-cards-col" className="lg:col-span-7">
            <div 
              id="signal-cards-container"
              className="bg-[#F8F5EE]/60 rounded-3xl border border-[#E6DEC $\rightarrow$ #E6DFD3] border-[#E8E1D5] overflow-hidden shadow-xs"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E8E1D5]">
                {features.map((feature, idx) => (
                  <div
                    key={feature.num}
                    id={`signal-card-${feature.num}`}
                    onClick={() => onSelectFeature && onSelectFeature(idx)}
                    className="p-7 sm:p-8 flex flex-col justify-start hover:bg-[#F3EFE7]/80 transition-colors duration-200 cursor-pointer group"
                  >
                    <span 
                      className="font-mono text-xs font-semibold text-[#D48B28] tracking-wider mb-6 block"
                    >
                      {feature.num}
                    </span>
                    <h3 className="text-[16px] sm:text-[17px] font-bold text-[#141C2E] leading-snug mb-3 group-hover:text-[#D48B28] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] leading-[1.6] text-[#5A667A] font-normal">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

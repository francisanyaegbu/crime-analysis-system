import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer 
      id="main-footer"
      className="w-full border-t border-[#E8E1D5]/90 py-8 sm:py-10 bg-[#FAF7F1]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div id="footer-system-label">
          <span className="font-mono text-[11px] sm:text-[12px] tracking-[0.22em] text-[#6B788E] uppercase font-medium">
            ENUGU CRIME ANALYSIS SYSTEM
          </span>
        </div>
        <div id="footer-disclaimer">
          <span className="text-[12px] sm:text-[13px] text-[#6B788E] font-normal">
            Decision support for research. Not a substitute for official reporting.
          </span>
        </div>
      </div>
    </footer>
  );
};

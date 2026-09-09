import React, { useState } from 'react';
import { ArrowRight, Fingerprint, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsole: () => void;
  onOpenInfo: (section: 'scope' | 'method' | 'about') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsole, onOpenInfo }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header id="main-header" className="w-full relative z-30">
      <nav 
        id="navbar"
        aria-label="Main Navigation"
        className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-6 sm:py-8 flex items-center justify-between"
      >
        {/* Brand & Logo */}
        <div 
          id="brand-identity" 
          className="flex items-center gap-3.5 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          {/* Circular Badge with Fingerprint and Accent Dot */}
          <div className="relative">
            <div 
              id="brand-icon-wrapper" 
              className="w-11 h-11 rounded-full bg-[#141C2E] flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
            >
              <Fingerprint className="w-6 h-6 text-white/95" strokeWidth={1.75} />
            </div>
            {/* Amber Accent Dot at bottom-right edge */}
            <span 
              id="brand-accent-dot" 
              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#D48B28] ring-2 ring-[#FBF9F5]"
              aria-hidden="true"
            />
          </div>

          {/* Text Identifier */}
          <div className="flex flex-col">
            <span 
              id="brand-title" 
              className="text-[15px] font-bold tracking-[0.06em] text-[#141C2E] leading-tight"
            >
              ENUGU / CRS
            </span>
            <span 
              id="brand-subtitle" 
              className="text-[10px] font-semibold tracking-[0.22em] text-[#6B7280] uppercase leading-tight mt-0.5"
            >
              RESEARCH CONSOLE
            </span>
          </div>
        </div>

        {/* Center Navigation Links - Desktop */}
        <div id="desktop-nav-links" className="hidden md:flex items-center gap-10">
          <button
            id="nav-link-scope"
            onClick={() => onOpenInfo('scope')}
            className="text-[14px] font-medium text-[#4B5565] hover:text-[#141C2E] transition-colors py-1 cursor-pointer"
          >
            Scope
          </button>
          <button
            id="nav-link-method"
            onClick={() => onOpenInfo('method')}
            className="text-[14px] font-medium text-[#4B5565] hover:text-[#141C2E] transition-colors py-1 cursor-pointer"
          >
            Method
          </button>
          <button
            id="nav-link-about"
            onClick={() => onOpenInfo('about')}
            className="text-[14px] font-medium text-[#4B5565] hover:text-[#141C2E] transition-colors py-1 cursor-pointer"
          >
            About the study
          </button>
        </div>

        {/* Right Call to Action Button */}
        <div className="hidden md:flex items-center">
          <button
            id="open-console-nav-btn"
            onClick={onOpenConsole}
            className="group bg-[#141C2E] hover:bg-[#1f2a44] text-white text-[13px] font-medium px-5 py-2.5 rounded-xl shadow-xs transition-all duration-200 flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <span>Open console</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 text-white/90" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center">
          <button
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#141C2E] hover:bg-neutral-200/50 rounded-lg cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-nav-menu"
          className="md:hidden bg-[#FBF9F5] border-b border-neutral-200 px-6 py-5 shadow-lg space-y-4"
        >
          <div className="flex flex-col space-y-3">
            <button
              onClick={() => { onOpenInfo('scope'); setMobileMenuOpen(false); }}
              className="text-left text-[15px] font-medium text-[#4B5565] py-1"
            >
              Scope
            </button>
            <button
              onClick={() => { onOpenInfo('method'); setMobileMenuOpen(false); }}
              className="text-left text-[15px] font-medium text-[#4B5565] py-1"
            >
              Method
            </button>
            <button
              onClick={() => { onOpenInfo('about'); setMobileMenuOpen(false); }}
              className="text-left text-[15px] font-medium text-[#4B5565] py-1"
            >
              About the study
            </button>
          </div>
          <div className="pt-2">
            <button
              onClick={() => { onOpenConsole(); setMobileMenuOpen(false); }}
              className="w-full bg-[#141C2E] text-white text-[14px] font-medium py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <span>Open console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

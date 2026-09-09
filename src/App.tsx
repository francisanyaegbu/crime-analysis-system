import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignalSection } from './components/SignalSection';
import { LimitSection } from './components/LimitSection';
import { Footer } from './components/Footer';
import { ConsoleWorkspace } from './components/console/ConsoleWorkspace';
import { InfoModal, InfoSection } from './components/InfoModal';
import { AuthProvider } from './context/AuthContext';
import { CrimeDataProvider } from './context/CrimeDataContext';

export default function App() {
  const [viewMode, setViewMode] = useState<'landing' | 'console'>('landing');
  const [infoSection, setInfoSection] = useState<InfoSection | null>(null);

  const handleOpenConsole = () => {
    setViewMode('console');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnHome = () => {
    setViewMode('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInfo = (section: 'scope' | 'method' | 'about') => {
    setInfoSection(section);
  };

  const handleHowThisWorks = () => {
    setInfoSection('how-it-works');
  };

  return (
    <AuthProvider>
      <CrimeDataProvider>
        {viewMode === 'console' ? (
          <ConsoleWorkspace
            onReturnHome={handleReturnHome}
            onOpenMethodology={() => setInfoSection('method')}
          />
        ) : (
          <div className="min-h-screen bg-[#FBF9F5] text-[#141C2E] flex flex-col selection:bg-[#E5A13B]/20 selection:text-[#141C2E] relative overflow-x-hidden">
            {/* Soft warm background illumination matching the screenshot */}
            <div 
              className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#F3ECE0]/50 rounded-full blur-3xl pointer-events-none -z-10"
              aria-hidden="true" 
            />

            {/* Top Header Navigation */}
            <Navbar 
              onOpenConsole={handleOpenConsole}
              onOpenInfo={handleOpenInfo}
            />

            {/* Main Landing Page Content */}
            <main id="main-content" className="flex-1 flex flex-col">
              {/* Section 1: Hero & System View 01 */}
              <Hero 
                onExploreEvidence={handleOpenConsole}
                onHowThisWorks={handleHowThisWorks}
              />

              {/* Section 2: WHAT YOU CAN ASK */}
              <SignalSection 
                onSelectFeature={handleOpenConsole}
              />

              {/* Section 3: THE IMPORTANT LIMIT */}
              <LimitSection />
            </main>

            {/* Bottom Technical Footer */}
            <Footer />
          </div>
        )}

        {/* Shared Info / Methodology Modal */}
        <InfoModal 
          section={infoSection}
          onClose={() => setInfoSection(null)}
        />
      </CrimeDataProvider>
    </AuthProvider>
  );

}

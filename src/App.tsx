import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { SeasonsSection } from './components/SeasonsSection';
import { ArrivalExperience } from './components/ArrivalExperience';
import { ResidencesSection } from './components/ResidencesSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { PoolSection } from './components/PoolSection';
import { GreenLivingSection } from './components/GreenLivingSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { FAQSection } from './components/FAQSection';
import { DeveloperSection } from './components/DeveloperSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';

import { EnquiryModal } from './components/EnquiryModal';
import { BrochureModal } from './components/BrochureModal';
import { LegalPageModal } from './components/LegalPageModal';
import { StickyMobileCTA } from './components/StickyMobileCTA';
import { LaunchOfferPopup } from './components/LaunchOfferPopup';
import { QuickCallbackWidget } from './components/QuickCallbackWidget';

export function App() {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState<boolean>(false);
  const [isSiteVisitMode, setIsSiteVisitMode] = useState<boolean>(false);
  const [selectedConfig, setSelectedConfig] = useState<string>('2 BHK');

  const [brochureModalOpen, setBrochureModalOpen] = useState<boolean>(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'disclaimer' | 'terms' | null>(null);

  // Custom cursor positioning tracking for subtle luxury micro-interactions
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorLabel, setCursorLabel] = useState<string>('');

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      // Check if target has custom data-cursor
      const target = (e.target as HTMLElement)?.closest('[data-cursor]');
      if (target) {
        setCursorLabel(target.getAttribute('data-cursor') || '');
      } else {
        setCursorLabel('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleOpenEnquiry = (config: string = '2 BHK') => {
    setSelectedConfig(config);
    setIsSiteVisitMode(false);
    setEnquiryModalOpen(true);
  };

  const handleOpenSiteVisit = () => {
    setIsSiteVisitMode(true);
    setEnquiryModalOpen(true);
  };

  const handleOpenBrochure = () => {
    setBrochureModalOpen(true);
  };

  const handleOpenLegal = (type: 'privacy' | 'disclaimer' | 'terms') => {
    setLegalModalType(type);
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#222321] selection:bg-[#B89B63] selection:text-[#222321] font-sans relative">
      {/* Custom Desktop Floating Cursor */}
      {cursorLabel && (
        <div
          className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-[#B89B63] text-[#222321] text-[10px] font-mono tracking-widest uppercase font-bold shadow-xl border border-[#F5F3EE] hidden sm:block transition-transform duration-75"
          style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
        >
          {cursorLabel}
        </div>
      )}

      {/* Navigation Header */}
      <Header
        onOpenEnquire={() => handleOpenEnquiry('2 BHK')}
        onOpenBrochure={handleOpenBrochure}
      />

      {/* Main Narrative Flow */}
      <main id="main-content" className="relative z-10">
        <Hero
          onOpenEnquire={() => handleOpenEnquiry('2 BHK')}
          onOpenBrochure={handleOpenBrochure}
        />

        <Introduction />

        <SeasonsSection />

        <ArrivalExperience />

        <ResidencesSection
          onOpenEnquire={handleOpenEnquiry}
          onOpenBrochure={handleOpenBrochure}
        />

        <ArchitectureSection />

        <PoolSection />

        <GreenLivingSection />

        <AmenitiesSection />

        <GallerySection />

        <LocationSection />

        <FAQSection
          onOpenEnquire={handleOpenEnquiry}
        />

        <DeveloperSection />

        <EnquirySection
          onOpenSiteVisit={handleOpenSiteVisit}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenLegal={handleOpenLegal}
        onOpenEnquire={() => handleOpenEnquiry('2 BHK')}
      />

      {/* Sticky Bottom CTA for Mobile */}
      <StickyMobileCTA
        onOpenEnquire={() => handleOpenEnquiry('2 BHK')}
      />

      {/* Dialog Modals */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        defaultConfig={selectedConfig}
        isSiteVisit={isSiteVisitMode}
      />

      <BrochureModal
        isOpen={brochureModalOpen}
        onClose={() => setBrochureModalOpen(false)}
      />

      <LegalPageModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Pop Up Features */}
      <LaunchOfferPopup
        onOpenEnquire={handleOpenEnquiry}
        onOpenSiteVisit={handleOpenSiteVisit}
      />

      <QuickCallbackWidget
        onOpenEnquire={handleOpenEnquiry}
        onOpenSiteVisit={handleOpenSiteVisit}
      />
    </div>
  );
}

export default App;

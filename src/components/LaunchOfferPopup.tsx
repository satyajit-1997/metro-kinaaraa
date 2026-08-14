import React, { useState, useEffect } from 'react';
import { Sparkles, X, Gift, PhoneCall, ArrowRight, ShieldCheck } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface LaunchOfferPopupProps {
  onOpenEnquire: (config?: string) => void;
  onOpenSiteVisit: () => void;
}

export const LaunchOfferPopup: React.FC<LaunchOfferPopupProps> = ({
  onOpenEnquire,
  onOpenSiteVisit,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    // Show pop up automatically after 7 seconds
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem('metro_launch_offer_dismissed');
      if (!dismissed) {
        setIsVisible(true);
      }
    }, 7000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setIsMinimized(true);
    sessionStorage.setItem('metro_launch_offer_dismissed', 'true');
  };

  const handleClaim = () => {
    trackEvent('launch_offer_claim_click');
    setIsVisible(false);
    onOpenEnquire('3 BHK');
  };

  return (
    <>
      {/* Floating Trigger Pill when popup is closed/minimized */}
      {!isVisible && (
        <button
          onClick={() => {
            setIsVisible(true);
            setIsMinimized(false);
          }}
          className="fixed bottom-16 right-3 sm:bottom-24 sm:right-6 z-40 px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#263A2D] text-[#F5F3EE] border border-[#B89B63]/60 shadow-2xl flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest uppercase hover:bg-[#B89B63] hover:text-[#222321] transition-all duration-300 group rounded-none"
        >
          <Gift className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B89B63] group-hover:text-[#222321] animate-bounce" />
          <span className="font-semibold">LAUNCH BENEFIT</span>
          <span className="w-2 h-2 rounded-full bg-[#B89B63] animate-ping" />
        </button>
      )}

      {/* Main Pop Up Modal Card */}
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-3 pb-16 sm:p-6 lg:p-8 bg-[#222321]/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-full max-w-md bg-[#222321] text-[#F5F3EE] border-2 border-[#B89B63] shadow-2xl overflow-hidden group">
            {/* Top Decorative Gold Accent Line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#B89B63] via-[#F2DFB1] to-[#8C703B]" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-[#181917] hover:bg-[#B89B63] hover:text-[#222321] text-[#B7B3A8] transition-colors flex items-center justify-center border border-[#B89B63]/40"
              aria-label="Close offer pop up"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 space-y-4">
              {/* Header Badge */}
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-[#263A2D] text-[#D8C9A8] text-[9px] font-mono tracking-[0.25em] uppercase font-bold border border-[#B89B63]/40 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B89B63]" />
                  EXCLUSIVE LAUNCH OFFER
                </span>
              </div>

              {/* Title & Offer Value */}
              <div>
                <h3 className="text-2xl font-serif text-[#F5F3EE] font-light leading-tight">
                  Unlock Early Bird <br />
                  <span className="text-[#B89B63] italic font-normal">Pricing & Benefits</span>
                </h3>
                <p className="text-xs text-[#B7B3A8] mt-1.5 leading-relaxed">
                  Book your residence at <strong className="text-[#F5F3EE]">Metro Kinaaraa</strong> during the inaugural launch window and enjoy pre-launch price lock & customized payment schedules.
                </p>
              </div>

              {/* Offer Highlight Box */}
              <div className="p-3.5 bg-[#181917] border border-[#B89B63]/30 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#B7B3A8] text-[10px] tracking-wider uppercase">LAUNCH ADVANTAGE</span>
                  <span className="font-mono text-[#B89B63] font-bold text-xs">INCL. MODULAR KITCHEN*</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#E9E5DC]">Starting Price:</span>
                  <span className="text-lg font-serif font-bold text-[#B89B63]">₹96 Lakh*</span>
                </div>
                <div className="flex items-center gap-2 pt-1 text-[10px] font-mono text-[#D8C9A8]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B89B63]" />
                  <span>Agent RERA: ORA/0297/2025 (RealEstateWallah)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={handleClaim}
                  className="w-full py-3 bg-[#B89B63] hover:bg-[#a38752] text-[#222321] text-xs font-mono font-bold tracking-[0.25em] uppercase transition-all duration-300 shadow-xl flex items-center justify-center gap-2"
                >
                  <span>CLAIM LAUNCH OFFER</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onOpenSiteVisit}
                  className="w-full py-2.5 bg-transparent hover:bg-[#263A2D] border border-[#B7B3A8]/30 hover:border-[#B89B63] text-[#F5F3EE] text-xs font-mono tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#B89B63]" />
                  <span>SCHEDULE VIP SITE VISIT</span>
                </button>
              </div>

              <div className="text-center pt-1">
                <button
                  onClick={handleClose}
                  className="text-[10px] font-mono text-[#B7B3A8] hover:text-[#F5F3EE] underline tracking-widest uppercase"
                >
                  Remind me later
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

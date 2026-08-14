import React from 'react';
import { PhoneCall, MessageSquare, Send } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

import { projectData } from '../data/projectData';

interface StickyMobileCTAProps {
  onOpenEnquire: () => void;
}

export const StickyMobileCTA: React.FC<StickyMobileCTAProps> = ({ onOpenEnquire }) => {
  const handleWhatsApp = () => {
    trackEvent('whatsapp_click', { source: 'sticky_mobile' });
    window.open(
      `https://wa.me/${projectData.contact.whatsappPhone}?text=${encodeURIComponent(
        'Hi RealEstateWallah, I am interested in Metro Kinaaraa (Trisulia Square, Cuttack). Please send floor plans and price list.'
      )}`,
      '_blank'
    );
  };

  const handleCall = () => {
    trackEvent('phone_call', { source: 'sticky_mobile' });
    window.location.href = `tel:+${projectData.contact.whatsappPhone}`;
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-[#222321]/95 backdrop-blur-lg border-t border-[#B89B63]/40 p-2.5 flex items-center gap-2 shadow-2xl">
      <button
        onClick={handleCall}
        className="flex-1 py-3 bg-[#1e1f1d] border border-[#B7B3A8]/30 text-[#F5F3EE] text-[11px] font-mono tracking-wider uppercase font-bold flex items-center justify-center gap-2 active:bg-[#263A2D]"
      >
        <PhoneCall className="w-4 h-4 text-[#B89B63]" />
        <span>CALL SALES</span>
      </button>

      <button
        onClick={handleWhatsApp}
        className="flex-1 py-3 bg-[#25D366] text-white text-[11px] font-mono tracking-wider uppercase font-bold flex items-center justify-center gap-1.5 active:bg-[#1eb855]"
      >
        <MessageSquare className="w-4 h-4" />
        <span>WHATSAPP</span>
      </button>

      <button
        onClick={onOpenEnquire}
        className="flex-1 py-3 bg-[#B89B63] text-[#222321] text-[11px] font-mono tracking-wider uppercase font-bold flex items-center justify-center gap-1.5 active:bg-[#a38752]"
      >
        <Send className="w-4 h-4" />
        <span>ENQUIRE</span>
      </button>
    </div>
  );
};

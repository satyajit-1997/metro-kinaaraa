import React, { useState } from 'react';
import { Phone, MessageCircle, X, Send, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { projectData } from '../data/projectData';

interface QuickCallbackWidgetProps {
  onOpenEnquire: (config?: string) => void;
  onOpenSiteVisit: () => void;
}

export const QuickCallbackWidget: React.FC<QuickCallbackWidgetProps> = ({
  onOpenEnquire,
  onOpenSiteVisit,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) return;
    trackEvent('quick_callback_submit', { phone });

    const whatsappText = encodeURIComponent(
      `*QUICK CALLBACK REQUEST - METRO KINAARAA*\n` +
      `----------------------------------------\n` +
      `*Channel Partner:* RealEstateWallah\n` +
      `*Phone Number:* +91 ${phone}\n` +
      `*Request:* Instant Call & Price List on WhatsApp`
    );

    window.open(`https://wa.me/919348022525?text=${whatsappText}`, '_blank');

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setPhone('');
      setIsOpen(false);
    }, 4000);
  };

  const handleWhatsApp = () => {
    trackEvent('whatsapp_click');
    const msg = encodeURIComponent("Hello RealEstateWallah, I am interested in Metro Kinaaraa residences at Trisulia, Cuttack. Please share pricing and available units.");
    window.open(`https://wa.me/${projectData.contact.whatsappPhone}?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed bottom-16 left-3 sm:bottom-6 sm:left-6 z-40">
      {/* Floating Action Badge Button */}
      {!isOpen && (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-3 bg-[#222321] text-[#F5F3EE] border border-[#B89B63]/60 shadow-2xl flex items-center gap-2.5 text-xs font-mono tracking-widest uppercase hover:bg-[#B89B63] hover:text-[#222321] transition-all duration-300 group"
          >
            <Phone className="w-4 h-4 text-[#B89B63] group-hover:text-[#222321] animate-pulse" />
            <span className="font-semibold hidden sm:inline">QUICK CALLBACK</span>
            <span className="font-semibold sm:hidden">CALL</span>
          </button>

          <button
            onClick={handleWhatsApp}
            className="p-3 bg-[#25D366] text-white shadow-2xl hover:bg-[#1ebd59] transition-transform hover:scale-110 flex items-center justify-center"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
          </button>
        </div>
      )}

      {/* Quick Callback Pop Up Card */}
      {isOpen && (
        <div className="w-72 sm:w-80 bg-[#222321] border-2 border-[#B89B63] shadow-2xl p-5 text-[#F5F3EE] animate-in slide-in-from-bottom-5 duration-300 relative">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-3 right-3 text-[#B7B3A8] hover:text-[#F5F3EE] p-1"
          >
            <X className="w-4 h-4" />
          </button>

          {submitted ? (
            <div className="py-4 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#B89B63] mx-auto animate-bounce" />
              <h4 className="font-serif text-lg text-[#F5F3EE]">Request Received!</h4>
              <p className="text-xs text-[#B7B3A8]">
                Our sales executive will call you within 15 minutes.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              <div>
                <span className="text-[9px] font-mono tracking-[0.25em] text-[#B89B63] uppercase block font-bold">
                  INSTANT RESPONSE
                </span>
                <h4 className="text-lg font-serif text-[#F5F3EE]">Request Quick Callback</h4>
                <p className="text-[11px] text-[#B7B3A8]">
                  Enter your phone number to get instant floor plans & price list on WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-2.5">
                <input
                  type="tel"
                  required
                  placeholder="Enter 10-digit Mobile No."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-[#181917] border border-[#B7B3A8]/30 focus:border-[#B89B63] text-xs font-mono text-[#F5F3EE] outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#B89B63] hover:bg-[#a38752] text-[#222321] text-xs font-mono font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>GET INSTANT CALL</span>
                </button>
              </form>

              <div className="pt-2 border-t border-[#B7B3A8]/20 flex items-center justify-between">
                <button
                  onClick={handleWhatsApp}
                  className="text-[10px] font-mono text-[#25D366] hover:underline flex items-center gap-1 uppercase"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>WhatsApp Instead</span>
                </button>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenSiteVisit();
                  }}
                  className="text-[10px] font-mono text-[#D8C9A8] hover:underline uppercase"
                >
                  Book Site Visit
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

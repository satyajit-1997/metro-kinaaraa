import React, { useState } from 'react';
import { projectData } from '../data/projectData';
import { Send, PhoneCall, CheckCircle2, ShieldAlert, Sparkles, MapPin, Mail, Clock } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface EnquirySectionProps {
  onOpenSiteVisit: () => void;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({ onOpenSiteVisit }) => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [config, setConfig] = useState('2 BHK');
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (honeypot) return;

    const cleanMobile = mobile.replace(/\D/g, '');
    if (cleanMobile.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    setLoading(true);

    const whatsappText = encodeURIComponent(
      `*NEW ENQUIRY - METRO KINAARAA (REALESTATEWALLAH)*\n` +
      `----------------------------------------\n` +
      `*Name:* ${fullName.trim()}\n` +
      `*Phone:* +91 ${cleanMobile}\n` +
      `*Email:* ${email.trim() || 'N/A'}\n` +
      `*Preferred Config:* ${config}\n` +
      `*Source:* Homepage Form`
    );

    window.open(`https://wa.me/919348022525?text=${whatsappText}`, '_blank');

    setSubmitted(true);
    trackEvent('enquire_click', { configuration: config, source: 'homepage_section' });
    setLoading(false);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#222321] text-[#F5F3EE] relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#263A2D] blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Direct Sales Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
                <Sparkles className="w-3.5 h-3.5 text-[#B89B63]" />
                <span>DIRECT DEVELOPER SALES</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-serif text-[#F5F3EE] font-light leading-tight">
                Get Pre-Launch <br />
                <span className="italic font-normal text-[#D8C9A8]">Pricing & Offers</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#B7B3A8] leading-relaxed">
                Connect with our dedicated sales team for personalized unit selection, payment plans, and site visit arrangements. Zero brokerage fee.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4 pt-4 border-t border-[#B7B3A8]/20">
              <div className="flex items-start gap-4 p-4 bg-[#263A2D]/60 border border-[#B89B63]/30">
                <PhoneCall className="w-5 h-5 text-[#B89B63] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase block">
                    SALES HELPLINE
                  </span>
                  <a
                    href={`https://wa.me/${projectData.contact.whatsappPhone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-serif font-medium text-[#F5F3EE] hover:text-[#B89B63] transition-colors"
                  >
                    {projectData.contact.phone}
                  </a>
                  <span className="text-[10px] text-[#B7B3A8] block">Available 9 AM - 8 PM IST</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#1e1f1d] border border-[#B7B3A8]/20">
                <MapPin className="w-5 h-5 text-[#B89B63] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase block">
                    REGISTERED OFFICE
                  </span>
                  <p className="text-xs font-serif text-[#F5F3EE] leading-snug">
                    {projectData.address.corporate}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#1e1f1d] border border-[#B7B3A8]/20">
                <Mail className="w-5 h-5 text-[#B89B63] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase block">
                    OFFICIAL EMAIL
                  </span>
                  <p className="text-xs font-serif text-[#F5F3EE]">
                    {projectData.salesContact.email}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenSiteVisit}
              className="w-full py-3.5 bg-transparent border border-[#B89B63] text-[#B89B63] hover:bg-[#B89B63] hover:text-[#222321] transition-all text-xs font-mono tracking-widest uppercase font-bold"
            >
              📅 BOOK A FREE PRIVATE SITE VISIT CAR
            </button>
          </div>

          {/* Right Column: High-Conversion Form */}
          <div className="lg:col-span-7 bg-[#F5F3EE] text-[#222321] p-8 sm:p-12 border border-[#B7B3A8] shadow-2xl relative">
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#263A2D] font-bold block mb-1">
              OFFICIAL LEAD GENERATION
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#222321] mb-6">
              Request Exclusive Floor Plans & Cost Sheet
            </h3>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#263A2D] mx-auto" />
                <h4 className="text-2xl font-serif text-[#222321]">Thank You for Registering</h4>
                <p className="text-xs text-[#66645E] max-w-md mx-auto">
                  Our Metro Kinara Relationship Manager will call <strong>+91 {mobile}</strong> with the complete price breakdown and booking token options.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="honeypot_sec"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                />

                {errorMessage && (
                  <div className="p-3 bg-red-100 border border-red-300 text-red-800 text-xs flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Satyajit Rout"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#B7B3A8]/60 text-sm text-[#222321] focus:outline-none focus:border-[#B89B63]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                      PHONE NUMBER (+91) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="9348022525"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-[#B7B3A8]/60 text-sm text-[#222321] focus:outline-none focus:border-[#B89B63]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      placeholder="name@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-[#B7B3A8]/60 text-sm text-[#222321] focus:outline-none focus:border-[#B89B63]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                    INTENDED CONFIGURATION
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['2 BHK', '3 BHK', '3.5 BHK'].map((c) => (
                      <button
                        type="button"
                        key={c}
                        onClick={() => setConfig(c)}
                        className={`py-2.5 text-xs font-mono tracking-wider border transition-colors ${
                          config === c
                            ? 'bg-[#263A2D] text-[#F5F3EE] border-[#263A2D] font-bold'
                            : 'bg-white text-[#222321] border-[#B7B3A8]/60 hover:border-[#B89B63]'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-[#263A2D] hover:bg-[#1e2f24] text-[#F5F3EE] text-xs font-mono tracking-[0.25em] uppercase font-bold transition-all shadow-xl flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>TRANSMITTING...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#B89B63]" />
                      <span>SUBMIT ENQUIRY NOW</span>
                    </>
                  )}
                </button>

                <p className="text-[10px] text-center text-[#66645E]">
                  By submitting, you agree to receive official project updates via SMS, Call & WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

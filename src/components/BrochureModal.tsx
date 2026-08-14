import React, { useState, useMemo } from 'react';
import { X, Download, FileText, CheckCircle2, ShieldAlert, Check } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { Logo } from './Logo';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ isOpen, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');

  const [touched, setTouched] = useState<{
    fullName?: boolean;
    mobile?: boolean;
    email?: boolean;
  }>({});

  const [downloading, setDownloading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Validation rules
  const nameError = useMemo(() => {
    if (!fullName.trim()) return 'Full name is required.';
    if (fullName.trim().length < 2) return 'Name must be at least 2 characters long.';
    return '';
  }, [fullName]);

  const cleanMobile = useMemo(() => mobile.replace(/\D/g, ''), [mobile]);

  const mobileError = useMemo(() => {
    if (!cleanMobile) return 'Mobile number is required.';
    if (cleanMobile.length !== 10) return `Enter a 10-digit number (${cleanMobile.length}/10 digits).`;
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) return 'Indian mobile numbers should start with 6, 7, 8, or 9.';
    return '';
  }, [cleanMobile]);

  const emailError = useMemo(() => {
    if (!email.trim()) return ''; // Optional
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) return 'Please enter a valid email address.';
    return '';
  }, [email]);

  const isFormValid = useMemo(() => {
    return !nameError && !mobileError && !emailError;
  }, [nameError, mobileError, emailError]);

  if (!isOpen) return null;

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(digitsOnly);
    setTouched((prev) => ({ ...prev, mobile: true }));
  };

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    setTouched({
      fullName: true,
      mobile: true,
      email: true,
    });

    if (!isFormValid) {
      if (nameError) setErrorMessage(nameError);
      else if (mobileError) setErrorMessage(mobileError);
      else if (emailError) setErrorMessage(emailError);
      return;
    }

    setDownloading(true);

    trackEvent('brochure_download', { fullName: fullName.trim(), mobile: cleanMobile });

    const whatsappText = encodeURIComponent(
      `*BROCHURE REQUEST - METRO KINAARAA (REALESTATEWALLAH)*\n` +
      `----------------------------------------\n` +
      `*Name:* ${fullName.trim()}\n` +
      `*Phone:* +91 ${cleanMobile}\n` +
      `*Email:* ${email.trim() || 'N/A'}\n` +
      `*Interest:* E-Brochure & Floor Plan PDF Download`
    );

    window.open(`https://wa.me/919348022525?text=${whatsappText}`, '_blank');

    setTimeout(() => {
      setDownloading(false);
      setCompleted(true);

      // Trigger automatic PDF download simulation
      const element = document.createElement('a');
      const file = new Blob([
        `METRO KINAARAA OFFICIAL BROCHURE
Channel Partner: RealEstateWallah (RERA Agent: ORA/0297/2025)
Developer: Metro Group (House of Peeyush Mohanty)
Project RERA Registration No: MP/07/2026/01429
Location: Patapur, Near Trisulia Square, Cuttack - 754008, Odisha

2.16 Acres | 291 Units | B + 2S + 18 Floors | Possession: 25.02.2029

Configurations & Pricing:
- 2 BHK (Flat C & D): SBU Area 1,479 - 1,487 Sq. Ft. (Starting ₹96 Lakh*)
- 3 BHK (Flat B): SBU Area 1,810 Sq. Ft. (Starting ₹1.18 Cr*)
- 3.5 BHK (Flat A): SBU Area 2,374 Sq. Ft. with Servant Room (Starting ₹1.54 Cr*)

Key Amenities:
27+ Curated Amenities including Infinity Pool, Yoga Lawn, Maze Garden, Sauna, Gym, Creche & Senior Lounge.

Sales Contact: +91 93480 22525 | info@realestatewallah.com
Channel Partner Office: RealEstateWallah, Bhubaneswar, Odisha`
      ], { type: 'text/plain' });

      element.href = URL.createObjectURL(file);
      element.download = 'Metro_Kinaara_Official_Brochure.txt';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#222321]/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-[#F5F3EE] border border-[#B7B3A8] shadow-2xl text-[#222321] my-auto overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-[#222321] text-[#F5F3EE] hover:bg-[#B89B63] transition-colors flex items-center justify-center border border-[#B89B63]/40"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-[#263A2D] text-[#F5F3EE] p-6 sm:p-8 border-b border-[#B89B63]/30">
          <div className="space-y-3">
            <Logo variant="horizontal" isDarkTheme={true} />
            <div>
              <h2 className="text-xl sm:text-2xl font-serif text-[#F5F3EE] font-light mt-1">
                Download E-Brochure & Floor Plans
              </h2>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {completed ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#263A2D] mx-auto" />
              <h3 className="text-2xl font-serif text-[#222321]">Brochure Downloaded!</h3>
              <p className="text-xs font-sans text-[#66645E]">
                The official Metro Kinara e-brochure file has been saved to your device.
              </p>
              <button
                onClick={onClose}
                className="w-full py-3 bg-[#263A2D] text-[#F5F3EE] text-xs font-mono tracking-widest uppercase"
              >
                RETURN TO WEBSITE
              </button>
            </div>
          ) : (
            <form onSubmit={handleDownload} className="space-y-4">
              <p className="text-xs text-[#66645E] leading-relaxed">
                Enter your details below to instantly download the complete digital brochure with floor plans, technical specifications, and site master plan.
              </p>

              {errorMessage && (
                <div className="p-3 bg-red-100 border border-red-300 text-red-800 text-xs flex items-center gap-2 animate-in fade-in">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E]">
                    FULL NAME *
                  </label>
                  {fullName && !nameError && (
                    <span className="text-[10px] text-emerald-700 font-mono flex items-center gap-1">
                      <Check className="w-3 h-3" /> Valid
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. Peeyush Mohanty"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (touched.fullName) setTouched((prev) => ({ ...prev, fullName: true }));
                  }}
                  onBlur={() => handleBlur('fullName')}
                  className={`w-full px-4 py-2.5 bg-white border text-sm text-[#222321] focus:outline-none transition-colors ${
                    touched.fullName && nameError
                      ? 'border-red-500 bg-red-50/30'
                      : fullName && !nameError
                      ? 'border-emerald-600 focus:border-emerald-600'
                      : 'border-[#B7B3A8]/60 focus:border-[#B89B63]'
                  }`}
                />
                {touched.fullName && nameError && (
                  <p className="text-[11px] text-red-600 mt-1 font-sans flex items-center gap-1">
                    <span>⚠️</span> {nameError}
                  </p>
                )}
              </div>

              {/* Mobile (+91) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E]">
                    MOBILE NUMBER (+91) *
                  </label>
                  <span
                    className={`text-[10px] font-mono ${
                      cleanMobile.length === 10 && !mobileError
                        ? 'text-emerald-700 font-bold'
                        : 'text-[#66645E]'
                    }`}
                  >
                    {cleanMobile.length}/10 {cleanMobile.length === 10 && !mobileError ? '✓' : ''}
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs font-mono text-[#66645E] select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="9348022525"
                    value={mobile}
                    onChange={handleMobileChange}
                    onBlur={() => handleBlur('mobile')}
                    maxLength={10}
                    className={`w-full pl-12 pr-4 py-2.5 bg-white border text-sm text-[#222321] focus:outline-none transition-colors ${
                      touched.mobile && mobileError
                        ? 'border-red-500 bg-red-50/30'
                        : cleanMobile.length === 10 && !mobileError
                        ? 'border-emerald-600 focus:border-emerald-600'
                        : 'border-[#B7B3A8]/60 focus:border-[#B89B63]'
                    }`}
                  />
                </div>
                {touched.mobile && mobileError && (
                  <p className="text-[11px] text-red-600 mt-1 font-sans flex items-center gap-1">
                    <span>⚠️</span> {mobileError}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E]">
                    EMAIL ADDRESS
                  </label>
                  {email && !emailError && (
                    <span className="text-[10px] text-emerald-700 font-mono flex items-center gap-1">
                      <Check className="w-3 h-3" /> Valid
                    </span>
                  )}
                </div>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (e.target.value) setTouched((prev) => ({ ...prev, email: true }));
                  }}
                  onBlur={() => {
                    if (email) handleBlur('email');
                  }}
                  className={`w-full px-4 py-2.5 bg-white border text-sm text-[#222321] focus:outline-none transition-colors ${
                    touched.email && emailError
                      ? 'border-red-500 bg-red-50/30'
                      : email && !emailError
                      ? 'border-emerald-600 focus:border-emerald-600'
                      : 'border-[#B7B3A8]/60 focus:border-[#B89B63]'
                  }`}
                />
                {touched.email && emailError && (
                  <p className="text-[11px] text-red-600 mt-1 font-sans flex items-center gap-1">
                    <span>⚠️</span> {emailError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={downloading}
                className="w-full py-3.5 bg-[#B89B63] hover:bg-[#a38752] text-[#222321] text-xs font-mono tracking-[0.25em] uppercase font-bold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                {downloading ? (
                  <span>GENERATING BROCHURE FILE...</span>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD HIGH-RES BROCHURE</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};


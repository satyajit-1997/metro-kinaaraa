import React, { useState, useMemo } from 'react';
import { X, Send, Calendar, Clock, CheckCircle2, ShieldAlert, Check } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { Logo } from './Logo';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultConfig?: string;
  isSiteVisit?: boolean;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultConfig = '2 BHK',
  isSiteVisit = false,
}) => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [configuration, setConfiguration] = useState(defaultConfig);
  const [budget, setBudget] = useState('₹1 Cr - ₹1.5 Cr');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00 AM');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // Touched states for real-time error display on blur/type
  const [touched, setTouched] = useState<{
    fullName?: boolean;
    mobile?: boolean;
    email?: boolean;
    preferredDate?: boolean;
  }>({});

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Get today's YYYY-MM-DD for date min setting
  const todayStr = useMemo(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }, []);

  // Validation functions
  const nameError = useMemo(() => {
    if (!fullName.trim()) return 'Full name is required.';
    if (fullName.trim().length < 2) return 'Name must be at least 2 characters long.';
    if (!/^[a-zA-Z\s.'-]+$/.test(fullName.trim())) return 'Name should contain only letters and spaces.';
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
    if (!email.trim()) return ''; // Optional field
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) return 'Please enter a valid email address (e.g. name@domain.com).';
    return '';
  }, [email]);

  const dateError = useMemo(() => {
    if (!isSiteVisit) return '';
    if (!preferredDate) return 'Please select a preferred site visit date.';
    if (preferredDate < todayStr) return 'Visit date cannot be in the past.';
    return '';
  }, [isSiteVisit, preferredDate, todayStr]);

  const isFormValid = useMemo(() => {
    return !nameError && !mobileError && !emailError && !dateError;
  }, [nameError, mobileError, emailError, dateError]);

  if (!isOpen) return null;

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Restrict typing to digits only, max 10 chars
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(digitsOnly);
    setTouched((prev) => ({ ...prev, mobile: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Mark all fields as touched to trigger validation visuals if any
    setTouched({
      fullName: true,
      mobile: true,
      email: true,
      preferredDate: true,
    });

    // Honeypot anti-bot check
    if (honeypot) {
      console.warn('Bot detected via honeypot field');
      return;
    }

    if (!isFormValid) {
      if (nameError) setErrorMessage(nameError);
      else if (mobileError) setErrorMessage(mobileError);
      else if (emailError) setErrorMessage(emailError);
      else if (dateError) setErrorMessage(dateError);
      return;
    }

    setLoading(true);

    const whatsappText = encodeURIComponent(
      `*NEW ENQUIRY - METRO KINAARAA (REALESTATEWALLAH)*\n` +
      `----------------------------------------\n` +
      `*Name:* ${fullName.trim()}\n` +
      `*Phone:* +91 ${cleanMobile}\n` +
      `*Email:* ${email.trim() || 'N/A'}\n` +
      `*Configuration:* ${configuration}\n` +
      `*Budget:* ${budget}\n` +
      (isSiteVisit ? `*Site Visit Date:* ${preferredDate} (${preferredTime})\n` : '') +
      `*Notes:* ${message || 'Requesting project brochure & price list.'}`
    );

    // Automatically open WhatsApp with lead details
    window.open(`https://wa.me/919348022525?text=${whatsappText}`, '_blank');

    setSubmitted(true);
    trackEvent(isSiteVisit ? 'site_visit_submit' : 'enquire_click', {
      configuration,
      budget,
    });
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#222321]/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-xl bg-[#F5F3EE] border border-[#B7B3A8] shadow-2xl text-[#222321] my-auto overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-[#222321] text-[#F5F3EE] hover:bg-[#B89B63] transition-colors flex items-center justify-center border border-[#B89B63]/40"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Banner */}
        <div className="bg-[#263A2D] text-[#F5F3EE] p-6 sm:p-8 border-b border-[#B89B63]/30">
          <div className="mb-3">
            <Logo variant="horizontal" isDarkTheme={true} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif text-[#F5F3EE] font-light mt-1">
            {isSiteVisit ? 'Schedule a Private Site Visit' : 'Express Your Interest'}
          </h2>
          <p className="text-xs text-[#B7B3A8] mt-1 font-sans">
            Our luxury sales directors will contact you within 30 minutes with official pricing & floor plans.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-[#263A2D] text-[#B89B63] rounded-full flex items-center justify-center mx-auto border border-[#B89B63]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif text-[#222321]">Enquiry Received</h3>
              <p className="text-sm font-sans text-[#66645E] max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{fullName}</strong>. Your request for <strong>Metro Kinara ({configuration})</strong> has been logged. Our executive will reach out to <strong>+91 {cleanMobile}</strong> shortly.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/919348022525?text=${encodeURIComponent(
                    `Hi RealEstateWallah, I have submitted an enquiry for Metro Kinaaraa (${configuration}). Please share floor plans and price sheet.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#25D366] text-white text-xs font-mono tracking-widest uppercase font-bold flex items-center justify-center gap-2 shadow-md hover:bg-[#20bd5a] transition-all"
                >
                  CHAT ON WHATSAPP NOW
                </a>
                <button
                  onClick={onClose}
                  className="px-6 py-3 border border-[#222321] text-xs font-mono tracking-widest uppercase hover:bg-[#222321] hover:text-[#F5F3EE] transition-all"
                >
                  CLOSE WINDOW
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website_honeypot"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {errorMessage && (
                <div className="p-3 bg-red-100 border border-red-300 text-red-800 text-xs font-sans flex items-center gap-2 animate-in fade-in">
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
                  placeholder="e.g. Priyabrata Mohanty"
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

              {/* Mobile and Email Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              </div>

              {/* Configurations & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                    PREFERRED CONFIGURATION
                  </label>
                  <select
                    value={configuration}
                    onChange={(e) => setConfiguration(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-[#B7B3A8]/60 text-sm text-[#222321] focus:outline-none focus:border-[#B89B63]"
                  >
                    <option value="2 BHK">2 BHK (Starting ₹96 Lakh*)</option>
                    <option value="3 BHK">3 BHK (Starting ₹1.18 Cr*)</option>
                    <option value="3.5 BHK">3.5 BHK (Starting ₹1.54 Cr*)</option>
                    <option value="Commercial / Penthouse">Commercial / Penthouse Enquiry</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                    ESTIMATED BUDGET
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-[#B7B3A8]/60 text-sm text-[#222321] focus:outline-none focus:border-[#B89B63]"
                  >
                    <option value="Under ₹1 Cr">Under ₹1 Cr</option>
                    <option value="₹1 Cr - ₹1.5 Cr">₹1 Cr - ₹1.5 Cr</option>
                    <option value="₹1.5 Cr - ₹2 Cr">₹1.5 Cr - ₹2 Cr</option>
                    <option value="₹2 Cr+">₹2 Cr+</option>
                  </select>
                </div>
              </div>

              {/* Site Visit Picker */}
              {isSiteVisit && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3.5 bg-[#E9E5DC] border border-[#B7B3A8]/40">
                  <div>
                    <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                      PREFERRED SITE VISIT DATE *
                    </label>
                    <input
                      type="date"
                      min={todayStr}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        setTouched((prev) => ({ ...prev, preferredDate: true }));
                      }}
                      onBlur={() => handleBlur('preferredDate')}
                      className={`w-full px-3 py-2 bg-white border text-xs text-[#222321] ${
                        touched.preferredDate && dateError
                          ? 'border-red-500'
                          : preferredDate && !dateError
                          ? 'border-emerald-600'
                          : 'border-[#B7B3A8]/60'
                      }`}
                    />
                    {touched.preferredDate && dateError && (
                      <p className="text-[10px] text-red-600 mt-0.5">{dateError}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                      TIME SLOT
                    </label>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#B7B3A8]/60 text-xs text-[#222321]"
                    >
                      <option value="10:00 AM">10:00 AM (Morning)</option>
                      <option value="02:00 PM">02:00 PM (Afternoon)</option>
                      <option value="05:00 PM">05:00 PM (Sunset)</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="text-[10px] font-mono tracking-widest uppercase text-[#66645E] block mb-1">
                  ADDITIONAL MESSAGE / SPECIFIC QUESTIONS
                </label>
                <textarea
                  rows={2}
                  placeholder="Ask about payment plans, bank approvals, or floor preferences..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-[#B7B3A8]/60 text-sm text-[#222321] focus:outline-none focus:border-[#B89B63]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3.5 text-xs font-mono tracking-[0.25em] uppercase font-bold transition-all shadow-lg flex items-center justify-center gap-2 ${
                  isFormValid
                    ? 'bg-[#263A2D] hover:bg-[#1e2f24] text-[#F5F3EE]'
                    : 'bg-[#263A2D]/80 hover:bg-[#263A2D] text-[#F5F3EE]'
                }`}
              >
                {loading ? (
                  <span>PROCESSING ENQUIRY...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#B89B63]" />
                    <span>{isSiteVisit ? 'CONFIRM SITE VISIT REQUEST' : 'REQUEST OFFICIAL CALLBACK'}</span>
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-[#66645E] font-sans">
                🔒 Verified contact details ensure rapid response from official Metro Group Sales.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
;

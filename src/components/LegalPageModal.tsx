import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { projectData } from '../data/projectData';

interface LegalPageModalProps {
  type: 'privacy' | 'disclaimer' | 'terms' | null;
  onClose: () => void;
}

export const LegalPageModal: React.FC<LegalPageModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#222321]/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl bg-[#F5F3EE] border border-[#B7B3A8] shadow-2xl text-[#222321] my-auto overflow-hidden">
        {/* Header */}
        <div className="bg-[#263A2D] text-[#F5F3EE] p-6 sm:p-8 border-b border-[#B89B63]/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#D8C9A8]">
              OFFICIAL COMPLIANCE
            </span>
            <h2 className="text-2xl font-serif text-[#F5F3EE] font-light">
              {type === 'privacy' && 'Privacy Policy'}
              {type === 'disclaimer' && 'Project Disclaimer & RERA Disclosures'}
              {type === 'terms' && 'Terms of Service'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-[#222321] text-[#F5F3EE] hover:bg-[#B89B63] transition-colors flex items-center justify-center border border-[#B89B63]/40"
            aria-label="Close legal modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto space-y-4 text-xs font-sans text-[#222321]/90 leading-relaxed">
          {type === 'privacy' && (
            <>
              <p>
                <strong>Metro Group ("House of Peeyush Mohanty")</strong> respects the privacy of every individual who visits our digital platforms or submits enquiries for <strong>Metro Kinara</strong>.
              </p>
              <h4 className="font-serif text-sm font-bold text-[#263A2D] pt-2">1. Information Collection</h4>
              <p>
                We collect personally identifiable information such as full name, phone number, email address, and configuration preference only when submitted voluntarily via our enquiry forms, brochure download requests, or site visit bookings.
              </p>
              <h4 className="font-serif text-sm font-bold text-[#263A2D] pt-2">2. Use of Information</h4>
              <p>
                Information provided is strictly utilized by Metro Group’s authorized sales personnel to convey project floor plans, cost sheets, payment schedule updates, construction progress, and site visit coordinates. We do not sell, rent, or lease contact details to third-party telemarketers.
              </p>
              <h4 className="font-serif text-sm font-bold text-[#263A2D] pt-2">3. Data Security & Communication Consent</h4>
              <p>
                By providing your phone number, you consent to receive direct telephone calls, SMS messages, and WhatsApp notifications regarding Metro Kinara project updates, notwithstanding National Do Not Call (NDNC) registry preferences.
              </p>
            </>
          )}

          {type === 'disclaimer' && (
            <>
              <p>
                <strong>Project RERA Registration No: {projectData.reraNumber}</strong> | <strong>Agent RERA No: ORA/0297/2025</strong>
              </p>
              <p className="p-3 bg-[#E9E5DC] border border-[#B7B3A8]/40 text-[#222321] font-medium leading-relaxed">
                <strong>Disclaimer:</strong> The information provided on this website is for informational purposes only and does not constitute an offer or solicitation. RealEstateWallah is a RERA Registered Real Estate Agent (Registration No: ORA/0297/2025). Property prices, availability, specifications, and offers are subject to change without prior notice. Images are for representational purposes only. By submitting your details, you consent to being contacted by our team or associated RERA-registered developers for further assistance.
              </p>
              <h4 className="font-serif text-sm font-bold text-[#263A2D] pt-2">Channel Partner Relationship</h4>
              <p>
                RealEstateWallah is a RERA-registered real estate channel partner based in Bhubaneswar, Odisha (Odisha RERA Registration Number: ORA/0297/2025).
              </p>
              <h4 className="font-serif text-sm font-bold text-[#263A2D] pt-2">Visual & Architectural Renders</h4>
              <p>
                All images, architectural renders, 3D visual walkthroughs, elevation perspectives, and landscaping artistic representations are conceptual and subject to modification by the project architect or sanctioning government authorities during construction.
              </p>
              <h4 className="font-serif text-sm font-bold text-[#263A2D] pt-2">Pricing & Measurement Standards</h4>
              <p>
                Super Built-Up Area (SBU), Carpet Area, and price indications are approximate and subject to final verification in the official agreement for sale. Possession timeline estimates (Target: February 2029) are defined as per Odisha Real Estate Regulatory Authority guidelines.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p>
                Welcome to the official digital portal of <strong>Metro Kinara</strong>. By accessing or navigating this website, you accept and agree to comply with the terms set forth herein.
              </p>
              <h4 className="font-serif text-sm font-bold text-[#263A2D] pt-2">Intellectual Property</h4>
              <p>
                All trademarks, logos, brand names, floor plan illustrations, and architectural content displayed on this website are the property of Metro Group or its licensed partners.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#E9E5DC] border-t border-[#B7B3A8]/40 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#263A2D] text-[#F5F3EE] text-xs font-mono tracking-widest uppercase font-bold"
          >
            I UNDERSTAND & CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};

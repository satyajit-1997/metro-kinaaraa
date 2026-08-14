import React from 'react';
import { projectData } from '../data/projectData';
import { ShieldCheck, PhoneCall, Mail, MapPin, ExternalLink, Sparkles } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'disclaimer' | 'terms') => void;
  onOpenEnquire: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onOpenEnquire }) => {
  return (
    <footer className="bg-[#181917] text-[#B7B3A8] pt-20 pb-28 sm:pb-12 border-t border-[#B89B63]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Tier: RERA & Developer Credibility Badge */}
        <div className="p-6 sm:p-8 bg-[#222321] border border-[#B89B63]/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#263A2D] text-[#B89B63] border border-[#B89B63] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#B89B63] uppercase block font-bold">
                OFFICIALLY RERA APPROVED
              </span>
              <h3 className="text-xl font-serif text-[#F5F3EE] font-light">
                Project RERA No: <span className="font-mono text-[#D8C9A8] font-bold">{projectData.reraNumber}</span> | Agent RERA: <span className="font-mono text-[#D8C9A8] font-bold">ORA/0297/2025</span>
              </h3>
              <p className="text-xs text-[#B7B3A8]">
                Authorized RERA Channel Partner: <strong className="text-[#F5F3EE]">RealEstateWallah</strong> (Bhubaneswar, Odisha)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenLegal('disclaimer')}
              className="px-4 py-2 border border-[#B7B3A8]/30 text-xs font-mono tracking-widest text-[#F5F3EE] hover:border-[#B89B63] transition-colors uppercase"
            >
              VERIFY RERA DISCLOSURES
            </button>
            <button
              onClick={onOpenEnquire}
              className="px-5 py-2 bg-[#B89B63] text-[#222321] text-xs font-mono tracking-widest font-bold uppercase hover:bg-[#a38752] transition-colors"
            >
              REQUEST RERA CERTIFICATE
            </button>
          </div>
        </div>

        {/* Middle Tier: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-xs">
          {/* Col 1: Project Identity */}
          <div className="space-y-4">
            <div className="flex flex-col items-start space-y-2">
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#B89B63] block">
                PEEYUSH MOHANTY GROUP
              </span>
              <div className="py-1">
                <Logo variant="full" align="left" isDarkTheme={true} />
              </div>
            </div>
            <p className="text-[#B7B3A8] leading-relaxed">
              Odisha's iconic high-rise riverfront residential marvel situated at Trisulia Square. Featuring 2, 3 & 3.5 BHK luxury apartments surrounded by 27+ resort-class amenities.
            </p>
            <span className="text-[10px] font-mono text-[#D8C9A8] block">
              POSSESSION: FEBRUARY 2029
            </span>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono tracking-[0.25em] text-[#F5F3EE] uppercase font-bold border-b border-[#B7B3A8]/20 pb-2">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5 font-sans">
              <li>
                <a href="#overview" className="hover:text-[#B89B63] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B89B63]" />
                  <span>Overview & Highlights</span>
                </a>
              </li>
              <li>
                <a href="#configurations" className="hover:text-[#B89B63] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B89B63]" />
                  <span>2, 3 & 3.5 BHK Floor Plans</span>
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#B89B63] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B89B63]" />
                  <span>Price List & Payment Plans</span>
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-[#B89B63] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B89B63]" />
                  <span>27+ Luxury Amenities</span>
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#B89B63] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B89B63]" />
                  <span>Location & Connectivity</span>
                </a>
              </li>
              <li>
                <a href="#developer" className="hover:text-[#B89B63] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B89B63]" />
                  <span>Developer Track Record</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Address Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono tracking-[0.25em] text-[#F5F3EE] uppercase font-bold border-b border-[#B7B3A8]/20 pb-2">
              ADDRESSES
            </h3>
            <div className="space-y-3 font-sans">
              <div>
                <span className="text-[10px] font-mono text-[#B89B63] uppercase block font-semibold">SITE ADDRESS:</span>
                <p className="text-[#F5F3EE] leading-snug">{projectData.address.site}</p>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#B89B63] uppercase block font-semibold">CORPORATE OFFICE:</span>
                <p className="text-[#F5F3EE] leading-snug">{projectData.address.corporate}</p>
              </div>
            </div>
          </div>

          {/* Col 4: Sales Contacts */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono tracking-[0.25em] text-[#F5F3EE] uppercase font-bold border-b border-[#B7B3A8]/20 pb-2">
              DIRECT SALES DESK
            </h3>
            <div className="space-y-3 font-sans">
              <a
                href={`https://wa.me/${projectData.contact.whatsappPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#F5F3EE] hover:text-[#B89B63] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#B89B63]" />
                <span className="font-serif text-sm">{projectData.contact.phone}</span>
              </a>

              <a
                href={`mailto:${projectData.salesContact.email}`}
                className="flex items-center gap-2 text-[#F5F3EE] hover:text-[#B89B63] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B89B63]" />
                <span className="text-xs">{projectData.salesContact.email}</span>
              </a>

              <p className="text-[11px] text-[#B7B3A8] pt-2 border-t border-[#B7B3A8]/20">
                Official Developer Sales Desk. No third-party brokerage required.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 border-t border-[#B7B3A8]/20 text-[11px] font-sans leading-relaxed text-[#88857E] space-y-4">
          <p>
            <strong>Disclaimer:</strong> The information provided on this website is for informational purposes only and does not constitute an offer or solicitation. RealEstateWallah is a RERA Registered Real Estate Agent (Registration No: ORA/0297/2025). Property prices, availability, specifications, and offers are subject to change without prior notice. Images are for representational purposes only. By submitting your details, you consent to being contacted by our team or associated RERA-registered developers for further assistance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#B7B3A8]/10 text-[10px] font-mono tracking-widest uppercase">
            <span>© {new Date().getFullYear()} METRO GROUP (PEEYUSH MOHANTY). ALL RIGHTS RESERVED.</span>
            <div className="flex gap-4">
              <button
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#B89B63] transition-colors underline"
              >
                PRIVACY POLICY
              </button>
              <button
                onClick={() => onOpenLegal('disclaimer')}
                className="hover:text-[#B89B63] transition-colors underline"
              >
                DISCLAIMER & RERA
              </button>
              <button
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#B89B63] transition-colors underline"
              >
                TERMS
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

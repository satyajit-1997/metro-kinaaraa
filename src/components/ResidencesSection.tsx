import React, { useState } from 'react';
import { projectData } from '../data/projectData';
import { Residence } from '../types';
import { ResidenceModal } from './ResidenceModal';
import { trackEvent } from '../utils/analytics';
import { ArrowRight, Maximize2, Check } from 'lucide-react';

interface ResidencesSectionProps {
  onOpenEnquire: (config?: string) => void;
  onOpenBrochure: () => void;
}

export const ResidencesSection: React.FC<ResidencesSectionProps> = ({
  onOpenEnquire,
  onOpenBrochure,
}) => {
  const [selectedResidence, setSelectedResidence] = useState<Residence | null>(null);

  const handleViewDetails = (res: Residence) => {
    trackEvent('configuration_click', { type: res.type });
    setSelectedResidence(res);
  };

  return (
    <section id="residences" className="py-24 sm:py-32 bg-[#F5F3EE] text-[#222321] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
            <span className="w-2 h-2 rounded-full bg-[#B89B63]" />
            <span>EXQUISITE CONFIGURATIONS</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif text-[#222321] font-light">
            Designed around <br />
            <span className="italic font-normal text-[#263A2D]">the way you live.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#66645E] max-w-xl mx-auto">
            Three tailored residential floor configurations crafted with expansive glass balconies, utility spaces, and cross-ventilation.
          </p>
        </div>

        {/* 3 Residence Catalogue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectData.residences.map((res) => (
            <div
              key={res.id}
              className="bg-[#E9E5DC] border border-[#B7B3A8]/40 overflow-hidden flex flex-col justify-between group hover:border-[#B89B63] transition-all duration-500 shadow-md hover:shadow-2xl"
            >
              <div>
                {/* Image & Price Overlay */}
                <div className="relative overflow-hidden h-64 sm:h-72">
                  <img
                    src={res.image}
                    alt={res.type}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222321]/80 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 bg-[#263A2D] text-[#F5F3EE] px-3.5 py-1 text-xs font-mono tracking-widest uppercase border border-[#B89B63]/40">
                    {res.type}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-[#F5F3EE] flex items-end justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#D8C9A8] uppercase tracking-widest block">STARTING AT</span>
                      <span className="text-2xl font-serif font-bold text-[#B89B63]">{res.price}</span>
                    </div>
                    <button
                      onClick={() => handleViewDetails(res)}
                      className="p-2 bg-[#F5F3EE] text-[#222321] hover:bg-[#B89B63] transition-colors rounded-none"
                      title="Quick View Floor Plan"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-2xl font-serif text-[#222321] font-normal">{res.type} Residence</h3>
                    <p className="text-xs font-mono text-[#66645E] mt-0.5">SBU Area: {res.sbuArea}</p>
                  </div>

                  <p className="text-xs text-[#66645E] leading-relaxed line-clamp-2">
                    {res.tagline}
                  </p>

                  <ul className="space-y-1.5 pt-2 border-t border-[#B7B3A8]/30 text-xs text-[#222321]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B89B63]" />
                      <span>Carpet: {res.carpetArea}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B89B63]" />
                      <span>{res.bedrooms} Bedrooms • {res.bathrooms} Baths</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B89B63]" />
                      <span>{res.balconies} Private Balconies + Utility</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 pt-0 space-y-2">
                <button
                  onClick={() => handleViewDetails(res)}
                  data-cursor="PLAN"
                  className="w-full py-3 bg-[#222321] hover:bg-[#B89B63] text-[#F5F3EE] hover:text-[#222321] text-xs font-mono tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 group/btn"
                >
                  <span>VIEW DETAILS & PLAN</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => {
                    trackEvent('enquire_click', { card: res.type });
                    onOpenEnquire(res.type);
                  }}
                  className="w-full py-2 bg-transparent text-xs font-mono tracking-widest text-[#263A2D] hover:text-[#B89B63] uppercase border border-[#263A2D]/30 transition-colors"
                >
                  ENQUIRE NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Residence Detail Modal */}
      <ResidenceModal
        residence={selectedResidence}
        onClose={() => setSelectedResidence(null)}
        onOpenEnquire={onOpenEnquire}
        onOpenBrochure={onOpenBrochure}
      />
    </section>
  );
};

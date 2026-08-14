import React from 'react';
import { X, Download, Calendar, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Residence } from '../types';
import { trackEvent } from '../utils/analytics';

interface ResidenceModalProps {
  residence: Residence | null;
  onClose: () => void;
  onOpenEnquire: (config?: string) => void;
  onOpenBrochure: () => void;
}

export const ResidenceModal: React.FC<ResidenceModalProps> = ({
  residence,
  onClose,
  onOpenEnquire,
  onOpenBrochure,
}) => {
  if (!residence) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#222321]/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl bg-[#F5F3EE] border border-[#B7B3A8] shadow-2xl text-[#222321] my-auto overflow-hidden">
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#222321] text-[#F5F3EE] hover:bg-[#B89B63] transition-colors flex items-center justify-center border border-[#B89B63]/40"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Banner */}
        <div className="bg-[#263A2D] text-[#F5F3EE] p-6 sm:p-8 border-b border-[#B89B63]/30">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#D8C9A8]">
                METRO KINARA ARCHITECTURAL FLOOR PLAN
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F3EE] font-light mt-1">
                {residence.type} <span className="text-[#B89B63] text-2xl font-mono">({residence.flatNos})</span>
              </h2>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[10px] font-mono tracking-widest text-[#B7B3A8] uppercase">STARTING PRICE</span>
              <p className="text-2xl sm:text-3xl font-serif text-[#B89B63] font-bold">{residence.price}</p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[75vh] overflow-y-auto">
          {/* Key Area Statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-[#E9E5DC] border border-[#B7B3A8]/40">
            <div className="text-center p-2 border-r border-[#B7B3A8]/30">
              <span className="text-[10px] font-mono tracking-widest text-[#66645E] uppercase block">SUPER BUILT-UP</span>
              <span className="text-lg font-serif font-bold text-[#222321]">{residence.sbuArea}</span>
            </div>
            <div className="text-center p-2 md:border-r border-[#B7B3A8]/30">
              <span className="text-[10px] font-mono tracking-widest text-[#66645E] uppercase block">CARPET AREA</span>
              <span className="text-lg font-serif font-bold text-[#222321]">{residence.carpetArea}</span>
            </div>
            <div className="text-center p-2 border-r border-[#B7B3A8]/30">
              <span className="text-[10px] font-mono tracking-widest text-[#66645E] uppercase block">BUILT-UP AREA</span>
              <span className="text-lg font-serif font-bold text-[#222321]">{residence.builtUpArea}</span>
            </div>
            <div className="text-center p-2">
              <span className="text-[10px] font-mono tracking-widest text-[#66645E] uppercase block">BALCONY AREA</span>
              <span className="text-lg font-serif font-bold text-[#222321]">{residence.balconyArea}</span>
            </div>
          </div>

          {/* Isometric / Floor Plan Render & Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 bg-[#222321] p-4 border border-[#B7B3A8]/40 relative group">
              <img
                src={residence.isoImage}
                alt={`${residence.type} Isometric Floor Plan`}
                className="w-full h-[320px] sm:h-[400px] object-cover filter brightness-95 contrast-105"
              />
              <div className="absolute bottom-4 left-4 bg-[#222321]/90 backdrop-blur-md px-3 py-1.5 border border-[#B89B63]/40 text-xs font-mono text-[#D8C9A8]">
                3D ISOMETRIC VIEW
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <h3 className="text-xl font-serif text-[#222321]">Residence Overview</h3>
              <p className="text-xs sm:text-sm text-[#66645E] leading-relaxed">
                {residence.description}
              </p>

              <div className="space-y-2 pt-3 border-t border-[#B7B3A8]/30">
                <h4 className="text-xs font-mono tracking-widest text-[#263A2D] uppercase font-bold">KEY HIGHLIGHTS</h4>
                <ul className="space-y-2 text-xs text-[#222321]">
                  {residence.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#536653] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Detailed Room Dimensions Table */}
          <div className="space-y-4 pt-4 border-t border-[#B7B3A8]/40">
            <h3 className="text-lg font-serif text-[#222321]">Room Dimensions Breakdown</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {residence.floorPlanDetails.map((detail, idx) => (
                <div key={idx} className="p-3 bg-white border border-[#B7B3A8]/30">
                  <span className="text-[10px] font-mono tracking-wider text-[#66645E] uppercase block">{detail.room}</span>
                  <span className="text-sm font-semibold font-serif text-[#263A2D]">{detail.dimensions}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="bg-[#E9E5DC] p-6 border-t border-[#B7B3A8] flex flex-wrap items-center justify-between gap-4">
          <p className="text-[11px] font-mono text-[#66645E]">
            * Prices are indicative starting rates. Statutory charges, GST and registration extra.
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                trackEvent('floorplan_download', { config: residence.type });
                onOpenBrochure();
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 border border-[#222321] text-xs font-mono tracking-widest uppercase hover:bg-[#222321] hover:text-[#F5F3EE] transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD PLAN</span>
            </button>
            <button
              onClick={() => {
                trackEvent('enquire_click', { config: residence.type });
                onClose();
                onOpenEnquire(residence.type);
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-[#263A2D] text-[#F5F3EE] text-xs font-mono tracking-widest uppercase hover:bg-[#1e2f24] transition-colors font-semibold"
            >
              ENQUIRE FOR {residence.type}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { projectData } from '../data/projectData';
import { trackEvent } from '../utils/analytics';
import { SeasonInfo } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';

export const SeasonsSection: React.FC = () => {
  const [activeSeason, setActiveSeason] = useState<SeasonInfo>(projectData.seasons[0]);

  const handleSelectSeason = (season: SeasonInfo) => {
    setActiveSeason(season);
    trackEvent('season_change', { season: season.id });
  };

  return (
    <section id="seasons" className="py-24 sm:py-32 bg-[#222321] text-[#F5F3EE] relative overflow-hidden">
      {/* Subtle Background Accent Color Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] opacity-20 transition-all duration-700 pointer-events-none"
        style={{ backgroundColor: activeSeason.accentColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
            <Sparkles className="w-3.5 h-3.5 text-[#B89B63]" />
            <span>EDITORIAL STORYTELLING</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif text-[#F5F3EE] font-light">
            The <span className="italic font-normal text-[#D8C9A8]">4 Seasons</span> Experience
          </h2>
          <p className="text-xs sm:text-sm font-sans text-[#B7B3A8]">
            A living environment engineered to evolve gracefully through every climate of the year.
          </p>
        </div>

        {/* Season Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 border-b border-[#B7B3A8]/20 pb-6">
          {projectData.seasons.map((season) => {
            const isActive = activeSeason.id === season.id;
            return (
              <button
                key={season.id}
                onClick={() => handleSelectSeason(season)}
                className={`px-6 py-3 text-xs sm:text-sm font-mono tracking-[0.25em] uppercase transition-all duration-300 border ${
                  isActive
                    ? 'bg-[#B89B63] border-[#B89B63] text-[#222321] font-bold shadow-lg'
                    : 'bg-transparent border-[#B7B3A8]/30 text-[#B7B3A8] hover:border-[#B89B63] hover:text-[#F5F3EE]'
                }`}
              >
                {season.name}
              </button>
            );
          })}
        </div>

        {/* Main Season Editorial Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#263A2D]/40 border border-[#B89B63]/30 p-6 sm:p-10 backdrop-blur-md">
          {/* Left Text & Brochure Quotes */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#222321] text-[#D8C9A8] text-[10px] font-mono tracking-widest border border-[#B89B63]/30 uppercase">
                {activeSeason.badge}
              </span>
              <span className="text-xs font-mono tracking-widest text-[#B7B3A8] uppercase">
                {activeSeason.subquote}
              </span>
            </div>

            <h3 className="text-3xl sm:text-5xl font-serif text-[#F5F3EE] font-light italic leading-tight">
              "{activeSeason.headline}"
            </h3>

            <p className="text-sm font-light text-[#E9E5DC] leading-relaxed pt-2 border-t border-[#B7B3A8]/20">
              {activeSeason.description}
            </p>

            <div className="pt-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-[#B89B63] flex items-center justify-center text-[#B89B63] font-serif font-bold text-sm">
                4S
              </div>
              <div>
                <p className="text-xs font-mono text-[#D8C9A8] tracking-widest uppercase">
                  METRO KINARA CULTIVATED LIFESTYLE
                </p>
                <p className="text-[11px] text-[#B7B3A8]">
                  Designed for light, natural thermal regulation & riverside tranquility
                </p>
              </div>
            </div>
          </div>

          {/* Right Season Imagery */}
          <div className="lg:col-span-6 relative overflow-hidden border border-[#B89B63]/30 group">
            <img
              src={activeSeason.image}
              alt={activeSeason.name}
              className="w-full h-[380px] sm:h-[480px] object-cover transition-all duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#222321] via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-4 right-4 bg-[#222321]/90 backdrop-blur-md px-4 py-2 border border-[#B89B63]/30 text-right">
              <span className="text-[10px] font-mono text-[#B89B63] uppercase tracking-widest block">
                SEASONAL EXPERIENCE
              </span>
              <span className="text-xs font-serif text-[#F5F3EE] font-semibold uppercase">
                {activeSeason.name} AT METRO KINARA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

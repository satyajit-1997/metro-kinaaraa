import React, { useState } from 'react';
import { projectData } from '../data/projectData';
import { Amenity } from '../types';
import { trackEvent } from '../utils/analytics';
import { Sparkles, ArrowRight, Shield, HeartHandshake } from 'lucide-react';

export const AmenitiesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'outdoor' | 'indoor'>('outdoor');

  const filteredAmenities = projectData.amenities.filter(
    (item) => item.category === activeCategory
  );

  const featuredAmenities = filteredAmenities.filter((item) => item.isFeatured || item.image);

  const handleCategorySwitch = (cat: 'outdoor' | 'indoor') => {
    setActiveCategory(cat);
    trackEvent('amenity_category_change', { category: cat });
  };

  return (
    <section id="amenities" className="py-24 sm:py-32 bg-[#222321] text-[#F5F3EE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
            <Sparkles className="w-3.5 h-3.5 text-[#B89B63]" />
            <span>CULTIVATED LIVING</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif text-[#F5F3EE] font-light">
            27+ Curated <span className="italic font-normal text-[#D8C9A8]">Amenities</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#B7B3A8] max-w-xl mx-auto">
            From the elevated riverview infinity deck to serene cedarwood saunas and dedicated children's creche sanctuaries.
          </p>

          {/* Indoor / Outdoor Toggle Buttons */}
          <div className="flex justify-center items-center gap-3 pt-6">
            <button
              onClick={() => handleCategorySwitch('outdoor')}
              className={`px-8 py-3 text-xs font-mono tracking-[0.25em] uppercase border transition-all duration-300 ${
                activeCategory === 'outdoor'
                  ? 'bg-[#B89B63] border-[#B89B63] text-[#222321] font-bold shadow-lg'
                  : 'bg-transparent border-[#B7B3A8]/30 text-[#B7B3A8] hover:border-[#B89B63]'
              }`}
            >
              OUTDOOR HAVENS (17)
            </button>
            <button
              onClick={() => handleCategorySwitch('indoor')}
              className={`px-8 py-3 text-xs font-mono tracking-[0.25em] uppercase border transition-all duration-300 ${
                activeCategory === 'indoor'
                  ? 'bg-[#B89B63] border-[#B89B63] text-[#222321] font-bold shadow-lg'
                  : 'bg-transparent border-[#B7B3A8]/30 text-[#B7B3A8] hover:border-[#B89B63]'
              }`}
            >
              INDOOR CLUB (10)
            </button>
          </div>
        </div>

        {/* Featured Editorial Amenity Cards */}
        {featuredAmenities.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {featuredAmenities.map((item) => (
              <div
                key={item.id}
                className="relative overflow-hidden border border-[#B89B63]/30 bg-[#263A2D]/40 group"
              >
                <div className="h-72 sm:h-80 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222321] via-[#222321]/40 to-transparent" />
                </div>
                <div className="p-6 space-y-2 border-t border-[#B89B63]/20">
                  <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase">
                    FEATURED {activeCategory.toUpperCase()} AMENITY
                  </span>
                  <h3 className="text-2xl font-serif text-[#F5F3EE]">{item.name}</h3>
                  <p className="text-xs text-[#B7B3A8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Complete Category List Grid */}
        <div className="bg-[#1e1f1d] border border-[#B7B3A8]/20 p-8 sm:p-10">
          <h3 className="text-sm font-mono tracking-[0.25em] uppercase text-[#D8C9A8] mb-6 pb-4 border-b border-[#B7B3A8]/20 flex items-center justify-between">
            <span>ALL {activeCategory.toUpperCase()} AMENITIES</span>
            <span className="text-xs text-[#B7B3A8]">{filteredAmenities.length} TOTAL LOCATIONS</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAmenities.map((amenity, idx) => (
              <div
                key={amenity.id}
                className="p-4 bg-[#222321] border border-[#B7B3A8]/20 hover:border-[#B89B63]/60 transition-colors space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[#B89B63] font-mono text-xs">{(idx + 1).toString().padStart(2, '0')}</span>
                  <h4 className="text-base font-serif text-[#F5F3EE] font-semibold">{amenity.name}</h4>
                </div>
                <p className="text-xs text-[#B7B3A8] leading-relaxed pl-6">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

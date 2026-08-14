import React, { useState } from 'react';
import { projectData } from '../data/projectData';
import { GalleryItem } from '../types';
import { Lightbox } from './Lightbox';
import { trackEvent } from '../utils/analytics';
import { Eye, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'ALL VISUALS' },
    { id: 'exterior', label: 'EXTERIOR & TOWERS' },
    { id: 'podium', label: 'PODIUM & GARDENS' },
    { id: 'amenities', label: 'AMENITIES' },
    { id: 'interiors', label: 'INTERIORS & BALCONIES' },
  ];

  const filteredGallery = projectData.gallery.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const handleOpenLightbox = (item: GalleryItem) => {
    const index = filteredGallery.findIndex((g) => g.id === item.id);
    if (index !== -1) {
      setLightboxIndex(index);
      trackEvent('gallery_open', { image: item.title });
    }
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#222321] text-[#F5F3EE] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
            <Sparkles className="w-3.5 h-3.5 text-[#B89B63]" />
            <span>ARCHITECTURAL PORTFOLIO</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif text-[#F5F3EE] font-light">
            Project <span className="italic font-normal text-[#D8C9A8]">Gallery</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#B7B3A8]">
            Discover the visual elegance of Metro Kinara through high-definition architectural renders.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2.5 text-xs font-mono tracking-widest uppercase transition-all duration-300 border ${
                activeFilter === cat.id
                  ? 'bg-[#B89B63] border-[#B89B63] text-[#222321] font-bold'
                  : 'bg-transparent border-[#B7B3A8]/30 text-[#B7B3A8] hover:border-[#B89B63] hover:text-[#F5F3EE]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item)}
              data-cursor="VIEW"
              className="relative overflow-hidden border border-[#B7B3A8]/20 bg-[#1e1f1d] cursor-pointer group hover:border-[#B89B63] transition-all duration-500"
            >
              <div className="h-64 sm:h-72 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222321]/90 via-[#222321]/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-4 right-4 p-2 bg-[#222321]/80 text-[#B89B63] border border-[#B89B63]/40 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>
              </div>

              <div className="p-4 space-y-1 bg-[#222321] border-t border-[#B7B3A8]/20">
                <span className="text-[9px] font-mono tracking-widest text-[#B89B63] uppercase">
                  {item.category.toUpperCase()}
                </span>
                <h3 className="text-base font-serif text-[#F5F3EE] font-normal">{item.title}</h3>
                <p className="text-xs text-[#B7B3A8] line-clamp-1">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        items={filteredGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};

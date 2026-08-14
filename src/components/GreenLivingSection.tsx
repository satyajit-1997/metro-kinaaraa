import React from 'react';
import { Trees, Sun, Wind, Droplets } from 'lucide-react';

export const GreenLivingSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#F5F3EE] text-[#222321] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#536653]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#536653]">
                LANDSCAPE & ENVIRONMENT
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif text-[#222321] font-light">
              Where the city <br />
              <span className="italic font-normal text-[#263A2D]">slows down.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-[#66645E] leading-relaxed">
            Designed around lush podium courtyards, tropical gardens, and gentle river breezes. Every pathway and shaded corner is curated to restore serenity to daily routines.
          </p>
        </div>

        {/* Layered Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Main Large Image */}
          <div className="md:col-span-7 relative group">
            <div className="relative overflow-hidden border border-[#B7B3A8]/40 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop"
                alt="Courtyard Garden & Meditation Plaza"
                className="w-full h-[400px] sm:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222321]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#F5F3EE]">
                <span className="text-[10px] font-mono tracking-widest text-[#D8C9A8] uppercase">PODIUM COURTYARD</span>
                <h3 className="text-xl font-serif">Meditation Zone & Water Mirror</h3>
                <p className="text-xs font-light text-[#B7B3A8] mt-1">"A calm retreat designed for balance, mindfulness and renewal."</p>
              </div>
            </div>
          </div>

          {/* Secondary Stacked Images */}
          <div className="md:col-span-5 space-y-8">
            <div className="relative overflow-hidden border border-[#B7B3A8]/40 shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop"
                alt="Tropical Walk & Living Woods"
                className="w-full h-[240px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222321]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-[#F5F3EE]">
                <span className="text-[10px] font-mono tracking-widest text-[#D8C9A8] uppercase">GARDEN WALKWAY</span>
                <h4 className="text-base font-serif">Lush Botanical Pathways</h4>
              </div>
            </div>

            <div className="p-6 bg-[#E9E5DC] border border-[#B7B3A8]/40 space-y-4">
              <h4 className="text-sm font-mono tracking-widest uppercase text-[#263A2D] font-bold">
                NATURAL ECOSYSTEM FEATURES
              </h4>
              <ul className="space-y-3 text-xs text-[#222321]">
                <li className="flex items-center gap-3">
                  <Trees className="w-4 h-4 text-[#536653] shrink-0" />
                  <span><strong>Hammock Garden & Living Woods</strong> with indigenous shade trees.</span>
                </li>
                <li className="flex items-center gap-3">
                  <Wind className="w-4 h-4 text-[#536653] shrink-0" />
                  <span><strong>River Air Corridors</strong> optimizing natural cross-ventilation.</span>
                </li>
                <li className="flex items-center gap-3">
                  <Sun className="w-4 h-4 text-[#536653] shrink-0" />
                  <span><strong>Butterfly Alley & Color Garden</strong> for seasonal flora.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Compass, Sparkles, Feather } from 'lucide-react';

export const Introduction: React.FC = () => {
  return (
    <section id="overview" className="py-24 sm:py-32 bg-[#F5F3EE] text-[#222321] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-[1px] bg-[#B89B63]" />
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
            OVERVIEW & CONCEPT
          </span>
        </div>

        {/* Split Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Large Display Title */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif leading-[1.08] text-[#222321] font-light">
              More than an address. <br />
              <span className="italic text-[#263A2D] font-normal">A way of living.</span>
            </h2>

            <div className="pt-6 border-t border-[#B7B3A8]/40 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase">LOCATION HIGHLIGHT</span>
                <p className="text-sm font-medium text-[#222321]">
                  Trisulia Square Corridor, Patapur — Cuttack & Bhubaneswar Connection
                </p>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase">SIGNATURE ELEMENT</span>
                <p className="text-sm font-medium text-[#222321]">
                  4-Seasons Architectural Storytelling & Elevated Riverview Podium
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Story */}
          <div className="lg:col-span-5 space-y-8 bg-[#E9E5DC]/60 p-8 border border-[#B7B3A8]/30 relative">
            <div className="absolute top-4 right-4 text-[#B89B63]">
              <Sparkles className="w-5 h-5 opacity-40" />
            </div>

            <p className="text-base sm:text-lg font-light text-[#222321] leading-relaxed">
              Metro Kinara brings together contemporary architecture, thoughtful landscape design and everyday comfort in a residence created for modern urban living.
            </p>

            <blockquote className="text-sm italic font-serif text-[#66645E] border-l-2 border-[#B89B63] pl-4 py-1">
              "The concept seamlessly blends views, vibes, and comfort, perfect for every season. It's not just a space, it's a feeling that evolves with the weather and stays with you all year round."
            </blockquote>

            <div className="pt-4 space-y-3 border-t border-[#B7B3A8]/30 text-xs font-sans text-[#66645E] leading-relaxed">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#536653] mt-1.5 shrink-0" />
                <p>2.16 Acres of prime land parcel thoughtfully configured to maximize natural wind currents from the river.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#536653] mt-1.5 shrink-0" />
                <p>291 private residences in a low-density arrangement with B + 2 Stilt + 18 floor stature.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#536653] mt-1.5 shrink-0" />
                <p>Crafted by Principal Architect Aasim Ali and Developed by House of Peeyush Mohanty (Metro Group).</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

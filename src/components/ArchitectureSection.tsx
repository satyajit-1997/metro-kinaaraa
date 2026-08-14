import React from 'react';

export const ArchitectureSection: React.FC = () => {
  return (
    <section id="architecture" className="relative w-full bg-[#222321] text-[#F5F3EE] py-16 sm:py-24 lg:py-36 overflow-hidden">
      {/* Side Label (Rotated Vertical Text - placed safely in outer margin for 2XL viewports to prevent content overlap) */}
      <div className="hidden 2xl:block absolute left-4 top-1/2 -translate-y-1/2 z-20 origin-center -rotate-90 pointer-events-none">
        <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-[#B89B63]/70 whitespace-nowrap">
          METRO KINARA / ARCHITECTURE
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            {/* Header Badge */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#263A2D]/80 border border-[#B89B63]/40 text-[#D8C9A8]">
                <span className="w-2 h-2 rounded-full bg-[#B89B63] animate-pulse" />
                <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase font-semibold">
                  METRO KINARA / ARCHITECTURE
                </span>
              </div>
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#B89B63] pt-1">
                ARCHITECTURAL FORM & FACADE
              </p>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif leading-[1.15] text-[#F5F3EE] font-light">
              Designed <br />
              <span className="italic font-normal text-[#D8C9A8]">to belong.</span>
            </h2>

            <p className="text-sm sm:text-base font-light text-[#B7B3A8] leading-relaxed">
              The architectural stature of Metro Kinara rises gracefully as an H-shaped symmetrical sanctuary. Engineered with dual stilt levels and 18 residential floors, the facade articulates clean geometric lines softened by vertical garden planters and warm wooden slatted balconies.
            </p>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-[#B7B3A8]/20 text-xs font-sans text-[#E9E5DC]">
              <div className="flex items-start gap-3 p-3.5 sm:p-4 bg-[#1b1c1a]/80 border border-[#B7B3A8]/15 hover:border-[#B89B63]/40 transition-colors">
                <span className="text-[#B89B63] font-mono text-sm font-bold shrink-0">01</span>
                <div>
                  <h4 className="font-semibold text-[#F5F3EE] font-mono text-xs sm:text-sm uppercase tracking-wider">H-SHAPED SYMMETRY</h4>
                  <p className="text-[#B7B3A8] text-xs mt-0.5 leading-normal">Maximizes light penetration and dual-direction wind cross-ventilation across all residence tiers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 sm:p-4 bg-[#1b1c1a]/80 border border-[#B7B3A8]/15 hover:border-[#B89B63]/40 transition-colors">
                <span className="text-[#B89B63] font-mono text-sm font-bold shrink-0">02</span>
                <div>
                  <h4 className="font-semibold text-[#F5F3EE] font-mono text-xs sm:text-sm uppercase tracking-wider">ELEVATED PODIUM</h4>
                  <p className="text-[#B7B3A8] text-xs mt-0.5 leading-normal">Vehicular movement is maintained at stilt level, creating an entirely pedestrianized, serene garden podium above.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 sm:p-4 bg-[#1b1c1a]/80 border border-[#B7B3A8]/15 hover:border-[#B89B63]/40 transition-colors">
                <span className="text-[#B89B63] font-mono text-sm font-bold shrink-0">03</span>
                <div>
                  <h4 className="font-semibold text-[#F5F3EE] font-mono text-xs sm:text-sm uppercase tracking-wider">ROOFTOP TERRACES</h4>
                  <p className="text-[#B7B3A8] text-xs mt-0.5 leading-normal">Skylit leisure spaces and green solar-optimized roof gardens overlooking the river landscape.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Large Visual Render Display (Responsive Height) */}
          <div className="lg:col-span-7 relative group mt-4 lg:mt-0">
            <div className="relative overflow-hidden border border-[#B89B63]/30 shadow-2xl">
              <img
                src="/images/entrance-arch.jpg"
                alt="Metro Kinara Architectural Facade & Entrance Arch"
                className="w-full h-[320px] sm:h-[450px] lg:h-[580px] xl:h-[640px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222321] via-transparent to-transparent opacity-85" />

              {/* Bottom Info Overlay */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-4 sm:p-6 bg-[#222321]/90 backdrop-blur-md border border-[#B89B63]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase block">
                    PRINCIPAL ARCHITECT
                  </span>
                  <h3 className="text-base sm:text-lg font-serif text-[#F5F3EE] font-normal">
                    Aasim Ali Architects
                  </h3>
                </div>
                <div className="sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-[#B7B3A8]/20 w-full sm:w-auto">
                  <span className="text-[10px] font-mono tracking-widest text-[#B7B3A8] uppercase block">
                    HEIGHT PROFILE
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#D8C9A8]">
                    Basement + 2 Stilt + 18 Floors
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

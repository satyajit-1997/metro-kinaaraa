import React from 'react';

export const ArrivalExperience: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#F5F3EE] text-[#222321] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Images Layout */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative overflow-hidden border border-[#B7B3A8]/40 shadow-xl group">
              <img
                src="/images/entrance-arch.jpg"
                alt="Metro Kinara Sculptural Entrance Arch"
                className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 bg-[#222321]/90 text-[#F5F3EE] px-3.5 py-1 text-[10px] font-mono tracking-widest uppercase">
                SCULPTURAL ENTRANCE ARCH & TOWER
              </div>
            </div>

            <div className="relative overflow-hidden border border-[#B7B3A8]/40 shadow-lg group">
              <img
                src="/images/retail-boulevard.jpg"
                alt="High-Street Retail Promenade Render"
                className="w-full h-[220px] sm:h-[260px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 bg-[#222321]/90 text-[#F5F3EE] px-3.5 py-1 text-[10px] font-mono tracking-widest uppercase">
                HIGH STREET RETAIL & BASEMENT DRIVE
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#B89B63]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
                ARRIVAL EXPERIENCE
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-serif text-[#222321] font-light">
              Arrive <br />
              <span className="italic font-normal text-[#263A2D]">differently.</span>
            </h2>

            <p className="text-base font-light text-[#66645E] leading-relaxed">
              Smooth, spacious and thoughtfully planned, the driveway ensures a seamless flow for residents and guests alike. With clean lines and an uncluttered layout, it makes every arrival feel effortless.
            </p>

            <blockquote className="p-4 bg-[#E9E5DC] border-l-2 border-[#263A2D] text-xs font-serif text-[#222321] italic">
              "A grand welcome begins from here. The entrance sets the tone with its inviting charm, blending sophistication with warmth. Every detail is crafted to make you feel at home from the very first step."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

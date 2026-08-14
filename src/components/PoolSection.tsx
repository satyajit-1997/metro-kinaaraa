import React from 'react';

export const PoolSection: React.FC = () => {
  return (
    <section className="relative w-full h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-[#222321] text-[#F5F3EE]">
      {/* Swimming Pool Background Render */}
      <img
        src="/images/infinity-pool-sunset.jpg"
        alt="Metro Kinara Infinity Edge Sunset Pool"
        className="absolute inset-0 w-full h-full object-cover object-center filter brightness-90 contrast-105 scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#222321]/90 via-[#222321]/40 to-[#222321]/60" />

      {/* Overlay Text */}
      <div className="relative z-10 text-center max-w-4xl px-4 space-y-6">
        <span className="text-[10px] sm:text-xs font-mono tracking-[0.4em] uppercase text-[#D8C9A8] px-4 py-1.5 border border-[#B89B63]/50 bg-[#222321]/80 backdrop-blur-md">
          PODIUM RIVERSIDE SWIMMING POOL
        </span>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif leading-tight font-light tracking-wide uppercase text-[#F5F3EE]">
          "EVERY DAY <br />
          CAN FEEL <br />
          <span className="italic font-normal text-[#B89B63]">LIKE A GETAWAY."</span>
        </h2>

        <p className="text-xs sm:text-sm font-sans text-[#E9E5DC] max-w-lg mx-auto leading-relaxed">
          Sparkling blue waters invite you to unwind, recharge or simply float away against the evening sunset sky.
        </p>
      </div>
    </section>
  );
};

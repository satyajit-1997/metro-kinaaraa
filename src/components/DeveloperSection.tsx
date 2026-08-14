import React from 'react';
import { projectData } from '../data/projectData';
import { Building2, Award, Users, ShieldCheck } from 'lucide-react';

export const DeveloperSection: React.FC = () => {
  return (
    <section id="developer" className="py-24 sm:py-32 bg-[#222321] text-[#F5F3EE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
            <span className="w-2 h-2 rounded-full bg-[#B89B63]" />
            <span>DEVELOPER CREDIBILITY</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif text-[#F5F3EE] font-light leading-tight uppercase">
            Built on Experience. <br />
            <span className="italic font-normal text-[#D8C9A8]">Designed for Tomorrow.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#B7B3A8] max-w-xl mx-auto">
            Metro Group — House of Peeyush Mohanty. Three decades of transforming Odisha's real estate skyline.
          </p>
        </div>

        {/* 4 Credibility Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="p-6 bg-[#263A2D]/50 border border-[#B89B63]/30 text-center space-y-2">
            <span className="text-3xl sm:text-5xl font-serif font-light text-[#B89B63]">33+</span>
            <span className="text-[10px] font-mono tracking-widest text-[#F5F3EE] uppercase block">YEARS OF EXCELLENCE</span>
            <p className="text-[11px] text-[#B7B3A8]">In Real Estate & Infrastructure</p>
          </div>

          <div className="p-6 bg-[#263A2D]/50 border border-[#B89B63]/30 text-center space-y-2">
            <span className="text-3xl sm:text-5xl font-serif font-light text-[#B89B63]">10M+</span>
            <span className="text-[10px] font-mono tracking-widest text-[#F5F3EE] uppercase block">SQ. FT. CONSTRUCTED</span>
            <p className="text-[11px] text-[#B7B3A8]">Residential & Commercial</p>
          </div>

          <div className="p-6 bg-[#263A2D]/50 border border-[#B89B63]/30 text-center space-y-2">
            <span className="text-3xl sm:text-5xl font-serif font-light text-[#B89B63]">100+</span>
            <span className="text-[10px] font-mono tracking-widest text-[#F5F3EE] uppercase block">COMPLETED PROJECTS</span>
            <p className="text-[11px] text-[#B7B3A8]">Across Bhubaneswar & Cuttack</p>
          </div>

          <div className="p-6 bg-[#263A2D]/50 border border-[#B89B63]/30 text-center space-y-2">
            <span className="text-3xl sm:text-5xl font-serif font-light text-[#B89B63]">10,000+</span>
            <span className="text-[10px] font-mono tracking-widest text-[#F5F3EE] uppercase block">HAPPY FAMILIES</span>
            <p className="text-[11px] text-[#B7B3A8]">A Household Name for Odias</p>
          </div>
        </div>

        {/* Developer Architectural Timeline */}
        <div className="bg-[#1e1f1d] p-8 border border-[#B7B3A8]/20 space-y-8">
          <h3 className="text-xs font-mono tracking-[0.3em] uppercase text-[#D8C9A8] pb-4 border-b border-[#B7B3A8]/20">
            METRO GROUP ARCHITECTURAL EVOLUTION
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projectData.developerTimeline.map((item, idx) => (
              <div key={idx} className="p-4 bg-[#222321] border border-[#B7B3A8]/20 space-y-2 relative">
                <span className="text-2xl font-serif font-bold text-[#B89B63]">{item.year}</span>
                <h4 className="text-base font-serif text-[#F5F3EE]">{item.title}</h4>
                <p className="text-xs text-[#B7B3A8] leading-relaxed">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

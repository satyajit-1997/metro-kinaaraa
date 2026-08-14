import React from 'react';
import { projectData } from '../data/projectData';

export const HeroStatsStrip: React.FC = () => {
  return (
    <div className="w-full bg-[#E9E5DC] border-y border-[#B7B3A8]/40 py-8 text-[#222321]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#B7B3A8]/50">
          {projectData.stats.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center p-4 text-center ${
                idx % 2 === 0 ? 'pr-4' : 'pl-4'
              }`}
            >
              <span className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#263A2D] font-normal tracking-wide">
                {stat.value}
              </span>
              <span className="text-[11px] font-mono tracking-[0.25em] text-[#222321] uppercase font-bold mt-1">
                {stat.label}
              </span>
              <span className="text-xs font-sans text-[#66645E] mt-0.5">
                {stat.subtext}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

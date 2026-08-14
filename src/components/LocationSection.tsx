import React, { useState } from 'react';
import { projectData } from '../data/projectData';
import { trackEvent } from '../utils/analytics';
import { MapPin, Navigation, Compass, GraduationCap, Stethoscope, Building, Train } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const filteredPoints = projectData.locationPoints.filter(
    (p) => filter === 'all' || p.type === filter
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'education': return <GraduationCap className="w-4 h-4 text-[#B89B63]" />;
      case 'hospital': return <Stethoscope className="w-4 h-4 text-[#B89B63]" />;
      case 'transport': return <Train className="w-4 h-4 text-[#B89B63]" />;
      default: return <Building className="w-4 h-4 text-[#B89B63]" />;
    }
  };

  const handleDirections = () => {
    trackEvent('location_click', { action: 'get_directions' });
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Metro Kinara Patapur Trisulia Square Cuttack Odisha'
    )}`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <section id="location" className="py-24 sm:py-32 bg-[#F5F3EE] text-[#222321] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#B89B63]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#B89B63]">
                STRATEGIC LOCATION
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif text-[#222321] font-light">
              Connected to <br />
              <span className="italic font-normal text-[#263A2D]">both twin cities.</span>
            </h2>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono text-[#66645E] uppercase tracking-wider">
              SITE ADDRESS: {projectData.address.site}
            </p>
            <button
              onClick={handleDirections}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#263A2D] text-[#F5F3EE] text-xs font-mono tracking-widest uppercase hover:bg-[#1e2f24] transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#B89B63]" />
              <span>GET DIRECTIONS ON GOOGLE MAPS</span>
            </button>
          </div>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map Visual Stage */}
          <div className="lg:col-span-7 bg-[#222321] text-[#F5F3EE] p-8 border border-[#B7B3A8]/40 relative space-y-6">
            <div className="flex items-center justify-between border-b border-[#B7B3A8]/20 pb-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase">
                  EPICENTER OF TRISULIA SQUARE
                </span>
                <h3 className="text-xl font-serif text-[#F5F3EE]">Puri Main Canal Road & Banki Athagarh Highway</h3>
              </div>
              <Compass className="w-6 h-6 text-[#B89B63] animate-pulse" />
            </div>

            {/* Stylized Connectivity Map Graphic */}
            <div className="relative h-80 bg-[#1e1f1d] border border-[#B89B63]/30 p-6 flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#B89B63_1px,transparent_1px)] [background-size:16px_16px]" />

              <div className="relative z-10 flex justify-between items-start">
                <div className="p-3 bg-[#263A2D] border border-[#B89B63] text-left">
                  <span className="text-[9px] font-mono tracking-widest text-[#D8C9A8] uppercase block">HUB 01</span>
                  <span className="text-xs font-serif font-bold text-[#F5F3EE]">Cuttack High Court & SCB (10-15 Mins)</span>
                </div>
                <div className="p-3 bg-[#263A2D] border border-[#B89B63] text-right">
                  <span className="text-[9px] font-mono tracking-widest text-[#D8C9A8] uppercase block">HUB 02</span>
                  <span className="text-xs font-serif font-bold text-[#F5F3EE]">KIIT & Infocity Bhubaneswar (15 Mins)</span>
                </div>
              </div>

              {/* Central Pin */}
              <div className="relative z-10 my-auto text-center py-4 bg-[#B89B63] text-[#222321] border border-[#F5F3EE] shadow-2xl">
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase font-bold block">
                  YOU ARE HERE
                </span>
                <span className="text-lg font-serif font-bold tracking-wider uppercase">
                  METRO KINAARAA
                </span>
                <span className="text-[10px] font-sans block text-[#222321]/80">
                  Near Trisulia Square, Patapur, Cuttack
                </span>
              </div>

              <div className="relative z-10 flex justify-between items-end">
                <div className="p-2 bg-[#222321] text-[10px] font-mono text-[#B7B3A8] border border-[#B7B3A8]/30">
                  UPCOMING METRO RAIL STATION: NEARBY
                </div>
                <div className="p-2 bg-[#222321] text-[10px] font-mono text-[#B7B3A8] border border-[#B7B3A8]/30">
                  RIVERFRONT CORRIDOR
                </div>
              </div>
            </div>

            <p className="text-xs text-[#B7B3A8] leading-relaxed italic">
              * Trisulia Square is the premier junction connecting Cuttack & Bhubaneswar, providing immediate access to top educational institutes, medical colleges, and upcoming metro rail transit.
            </p>
          </div>

          {/* Location Points List */}
          <div className="lg:col-span-5 bg-[#E9E5DC] p-6 border border-[#B7B3A8]/40 space-y-4">
            <h3 className="text-xs font-mono tracking-[0.2em] text-[#263A2D] uppercase font-bold pb-2 border-b border-[#B7B3A8]/30">
              KEY LANDMARKS & DRIVE TIMES
            </h3>

            <div className="space-y-3">
              {filteredPoints.map((pt, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-[#F5F3EE] border border-[#B7B3A8]/30 hover:border-[#B89B63] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {getTypeIcon(pt.type)}
                    <div>
                      <h4 className="text-sm font-serif font-medium text-[#222321]">{pt.name}</h4>
                      {pt.distance && <span className="text-[10px] font-mono text-[#66645E]">{pt.distance}</span>}
                    </div>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#263A2D] bg-[#D8C9A8]/40 px-2.5 py-1">
                    {pt.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

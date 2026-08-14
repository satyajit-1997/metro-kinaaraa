import React, { useState, useEffect } from 'react';
import { ArrowDown, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { projectData } from '../data/projectData';
import { trackEvent } from '../utils/analytics';
import { Logo } from './Logo';

interface HeroProps {
  onOpenEnquire: (config?: string) => void;
  onOpenSiteVisit: () => void;
}

const heroSlides = [
  {
    image: '/images/tower-elevation-hero.jpg',
    title: 'METRO KINAARAA ARCHITECTURAL TOWER',
    subtitle: 'B + 2S + 18 Storey Riverside High-Rise Marvel at Trisulia'
  },
  {
    image: '/images/entrance-arch.jpg',
    title: 'GRAND SCULPTURAL ENTRANCE ARCHWAY',
    subtitle: 'Palm-fringed avenue & gated security entrance'
  },
  {
    image: '/images/infinity-pool-sunset.jpg',
    title: 'RIVERFRONT SUNSET INFINITY POOL',
    subtitle: 'Elevated podium swimming pool overlooking the river'
  },
  {
    image: '/images/retail-boulevard.jpg',
    title: 'LUXURY HIGH STREET RETAIL PROMENADE',
    subtitle: 'Boutique shopping boulevard and convenient basement entry'
  },
  {
    image: '/images/bedroom-suite.jpg',
    title: 'PRESIDENTIAL MASTER RESIDENCE SUITE',
    subtitle: 'Luxurious bedroom interiors with private balcony views'
  }
];

export const Hero: React.FC<HeroProps> = ({ onOpenEnquire, onOpenSiteVisit }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#222321] text-[#F5F3EE]">
      {/* Background Architectural Banner Slideshow */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100 pointer-events-none'
            } transition-transform duration-[7000ms]`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
            />
          </div>
        ))}

        {/* Cinematic Gradients for readable text */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#222321] via-[#222321]/40 to-[#222321]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#222321]/85 via-[#222321]/40 to-[#222321]/50" />
      </div>

      {/* Slide Caption Badge & Navigation Controls */}
      <div className="absolute right-6 bottom-28 z-20 hidden md:flex flex-col items-end space-y-3">
        <div className="bg-[#222321]/80 backdrop-blur-md border border-[#B89B63]/40 px-4 py-2 text-right max-w-xs">
          <span className="text-[9px] font-mono text-[#B89B63] tracking-[0.25em] block uppercase font-bold">
            ARCHITECTURE RENDER {currentSlide + 1} / {heroSlides.length}
          </span>
          <h4 className="text-xs font-serif text-[#F5F3EE] tracking-wider uppercase font-medium">
            {heroSlides[currentSlide].title}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="w-10 h-10 bg-[#222321]/80 hover:bg-[#B89B63] hover:text-[#222321] text-[#F5F3EE] border border-[#B89B63]/40 flex items-center justify-center transition-colors backdrop-blur-md"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="w-10 h-10 bg-[#222321]/80 hover:bg-[#B89B63] hover:text-[#222321] text-[#F5F3EE] border border-[#B89B63]/40 flex items-center justify-center transition-colors backdrop-blur-md"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Indicator Dots */}
        <div className="flex items-center gap-1.5 pt-1">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-6 bg-[#B89B63]' : 'w-1.5 bg-[#F5F3EE]/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-24 sm:pb-20 w-full flex flex-col justify-between min-h-screen">
        <div className="my-auto max-w-3xl space-y-5 sm:space-y-6">
          {/* Eyebrow & Brand Badge */}
          <div className="flex flex-col items-start gap-2.5 sm:gap-3">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-[#263A2D]/80 border border-[#B89B63]/40 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B89B63] animate-ping" />
              <span className="text-[9px] sm:text-xs font-mono uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#D8C9A8]">
                METRO GROUP PRESENTS
              </span>
            </div>
            
            {/* Logo Emblem Accent */}
            <div className="pt-1">
              <Logo variant="emblem" className="w-10 h-10 sm:w-12 sm:h-12 text-[#B89B63]" />
            </div>
          </div>

          {/* Main Title */}
          <div className="space-y-1">
            <h1 className="text-4xl sm:text-7xl lg:text-8xl font-serif tracking-[0.08em] sm:tracking-[0.1em] text-[#F5F3EE] uppercase font-light leading-tight sm:leading-none">
              METRO <br />
              <span className="text-[#B89B63] font-normal italic">KINAARAA</span>
            </h1>
            <p className="text-[11px] sm:text-sm font-mono tracking-[0.2em] sm:tracking-[0.25em] text-[#B7B3A8] uppercase pt-1">
              Patapur, Near Trisulia Square, Cuttack
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-sm sm:text-xl font-light text-[#E9E5DC] leading-relaxed max-w-2xl pt-1 sm:pt-2">
            A refined address where architecture, nature and everyday living come together in an elevated 4-seasons riverside sanctuary.
          </p>

          {/* Meta Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-4 border-t border-[#B7B3A8]/20 max-w-2xl">
            <div className="flex flex-col">
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#B7B3A8] uppercase">LAND AREA</span>
              <span className="text-xs sm:text-sm font-semibold text-[#F5F3EE] font-serif tracking-wider">{projectData.landArea}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#B7B3A8] uppercase">RESIDENCES</span>
              <span className="text-xs sm:text-sm font-semibold text-[#F5F3EE] font-serif tracking-wider">{projectData.totalUnits} Units</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#B7B3A8] uppercase">STRUCTURE</span>
              <span className="text-xs sm:text-sm font-semibold text-[#F5F3EE] font-serif tracking-wider">{projectData.structure}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#B7B3A8] uppercase">POSSESSION</span>
              <span className="text-xs sm:text-sm font-semibold text-[#B89B63] font-serif tracking-wider">25 FEB 2029</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 sm:pt-4">
            <button
              onClick={() => {
                trackEvent('hero_cta_click', { button: 'explore' });
                const el = document.querySelector('#residences');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              data-cursor="EXPLORE"
              className="w-full sm:w-auto px-7 py-3.5 sm:py-4 bg-[#B89B63] hover:bg-[#a38752] text-[#222321] text-xs font-mono font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase transition-all duration-300 shadow-xl text-center"
            >
              EXPLORE METRO KINARA
            </button>
            <button
              onClick={() => {
                trackEvent('hero_cta_click', { button: 'book_site_visit' });
                onOpenSiteVisit();
              }}
              className="w-full sm:w-auto px-7 py-3.5 sm:py-4 bg-transparent border border-[#F5F3EE]/40 hover:border-[#B89B63] text-[#F5F3EE] hover:text-[#B89B63] text-xs font-mono tracking-[0.2em] sm:tracking-[0.25em] uppercase transition-all duration-300 backdrop-blur-sm text-center"
            >
              BOOK A SITE VISIT
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-6 sm:pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-[#F5F3EE]/10 text-[10px] sm:text-xs font-mono text-[#B7B3A8] gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#B89B63] shrink-0" />
            <span>RERA REGISTRATION NO: {projectData.reraNo}</span>
          </div>
          <a
            href="#overview"
            className="hidden sm:flex items-center gap-2 hover:text-[#B89B63] transition-colors"
          >
            <span className="tracking-[0.2em]">SCROLL TO DISCOVER</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#B89B63]" />
          </a>
        </div>
      </div>
    </section>
  );
};


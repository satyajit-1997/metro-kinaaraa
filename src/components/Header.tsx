import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { Logo } from './Logo';
import { projectData } from '../data/projectData';

interface HeaderProps {
  onOpenEnquire: (config?: string) => void;
  onOpenBrochure: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenEnquire, onOpenBrochure }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'OVERVIEW', href: '#overview' },
    { name: 'RESIDENCES', href: '#residences' },
    { name: '4 SEASONS', href: '#seasons' },
    { name: 'AMENITIES', href: '#amenities' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'LOCATION', href: '#location' },
    { name: 'FAQ', href: '#faq' },
    { name: 'DEVELOPER', href: '#developer' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#F5F3EE]/95 backdrop-blur-md shadow-sm border-b border-[#B7B3A8]/30 py-3 text-[#222321]'
          : 'bg-gradient-to-b from-[#222321]/80 via-[#222321]/40 to-transparent py-5 text-[#F5F3EE]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center group">
          <Logo variant="horizontal" isDarkTheme={!isScrolled} />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-7 text-xs font-medium tracking-[0.18em]">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className={`transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#B89B63] after:scale-x-0 hover:after:scale-x-100 after:transition-transform ${
                isScrolled ? 'text-[#222321] hover:text-[#B89B63]' : 'text-[#F5F3EE] hover:text-[#B89B63]'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Desktop Header Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => {
              trackEvent('enquire_click', { source: 'header_brochure_btn' });
              onOpenBrochure();
            }}
            className={`text-[11px] tracking-widest font-mono uppercase border px-4 py-2 transition-all duration-300 ${
              isScrolled
                ? 'border-[#222321]/30 hover:border-[#B89B63] text-[#222321] hover:text-[#B89B63]'
                : 'border-[#F5F3EE]/40 hover:border-[#B89B63] text-[#F5F3EE] hover:text-[#B89B63]'
            }`}
          >
            BROCHURE
          </button>
          <button
            onClick={() => {
              trackEvent('enquire_click', { source: 'header_main_cta' });
              onOpenEnquire();
            }}
            data-cursor="ENQUIRE"
            className="text-[11px] tracking-[0.2em] font-mono uppercase bg-[#263A2D] hover:bg-[#1f3024] text-[#F5F3EE] px-5 py-2.5 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 group"
          >
            <span>ENQUIRE NOW</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B89B63] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => {
              trackEvent('enquire_click', { source: 'mobile_header_cta' });
              onOpenEnquire();
            }}
            className="text-[10px] tracking-widest font-mono bg-[#263A2D] text-[#F5F3EE] px-3 py-1.5 uppercase"
          >
            ENQUIRE
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className={`p-2 transition-colors ${
              isScrolled ? 'text-[#222321]' : 'text-[#F5F3EE]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[57px] bg-[#222321]/98 backdrop-blur-xl z-50 text-[#F5F3EE] flex flex-col justify-between p-6 pb-20 overflow-y-auto max-h-[calc(100vh-57px)] animate-in fade-in duration-300 border-t border-[#B89B63]/20">
          <div className="space-y-5 pt-4">
            <p className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase border-b border-[#B7B3A8]/20 pb-2">
              NAVIGATION
            </p>
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="block text-left text-lg font-serif tracking-widest text-[#F5F3EE] hover:text-[#B89B63] transition-colors py-1 w-full"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-6 border-t border-[#B7B3A8]/20">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBrochure();
              }}
              className="w-full text-center text-xs font-mono tracking-widest uppercase border border-[#B89B63] text-[#F5F3EE] py-3"
            >
              DOWNLOAD BROCHURE
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquire();
              }}
              className="w-full text-center text-xs font-mono tracking-widest uppercase bg-[#263A2D] text-[#F5F3EE] py-3 font-semibold"
            >
              BOOK A SITE VISIT
            </button>
            <a
              href={`https://wa.me/${projectData.contact.whatsappPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-xs font-mono text-[#B7B3A8] hover:text-[#B89B63] pt-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#B89B63]" />
              <span>{projectData.contact.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

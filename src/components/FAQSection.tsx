import React, { useState, useMemo } from 'react';
import { ChevronDown, Search, HelpCircle, MapPin, Sparkles, Clock, Home, PhoneCall, ArrowUpRight } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { projectData } from '../data/projectData';

interface FAQItem {
  id: string;
  category: 'location' | 'amenities' | 'timelines' | 'configurations';
  question: string;
  answer: string;
  icon?: React.ReactNode;
}

interface FAQSectionProps {
  onOpenEnquire?: (config?: string) => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenEnquire }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const faqData: FAQItem[] = [
    {
      id: 'faq-1',
      category: 'location',
      question: 'Where is Metro Kinara located and how is the connectivity?',
      answer: 'Metro Kinara is strategically situated at Plot No. 107/1049, Patapur, near Trisulia Square, Cuttack (754008), Odisha. Positioned right along the riverfront corridor, it connects Cuttack and Bhubaneswar seamlessly via Netaji Subhas Chandra Bose Setu. It is just 2 minutes from Trisulia Square, 10 minutes from SCB Medical College, 8 minutes from National Law University Odisha, and approximately 15–20 minutes from the heart of Bhubaneswar.',
      icon: <MapPin className="w-4 h-4 text-[#B89B63]" />
    },
    {
      id: 'faq-2',
      category: 'timelines',
      question: 'What is the RERA registration number and target possession timeline?',
      answer: 'Metro Kinara is fully RERA approved under Registration No. MP/07/2026/01429. The project construction is structured systematically across Basement, 2 Stilt levels, and 18 residential floors, with a target handover date of 25th February 2029.',
      icon: <Clock className="w-4 h-4 text-[#B89B63]" />
    },
    {
      id: 'faq-3',
      category: 'configurations',
      question: 'What apartment configurations and sizes are available at Metro Kinara?',
      answer: 'Metro Kinara offers three meticulously engineered luxury layout tiers: 2 BHK (Super Built-Up Area: 1,479 – 1,487 sq. ft., starting at ₹96 Lakh*), 3 BHK (Super Built-Up Area: 1,811 – 1,820 sq. ft., starting at ₹1.17 Cr*), and 3.5 BHK featuring 3 bedrooms plus a dedicated servant/study room (Super Built-Up Area: 2,058 – 2,075 sq. ft., starting at ₹1.33 Cr*).',
      icon: <Home className="w-4 h-4 text-[#B89B63]" />
    },
    {
      id: 'faq-4',
      category: 'amenities',
      question: 'What key resort-class lifestyle amenities are included?',
      answer: 'The property features 27+ curated amenities, including an Infinity Sky Swimming Pool overlooking the river horizon, a 2-level elevated pedestrian podium garden, Four Seasons themed courtyards, a state-of-the-art air-conditioned fitness center, indoor games arcade, badminton court, banquet hall, children’s play park, rooftop wellness decks, and 24/7 multi-tier security with EV charging infrastructure.',
      icon: <Sparkles className="w-4 h-4 text-[#B89B63]" />
    },
    {
      id: 'faq-5',
      category: 'location',
      question: 'Is the property affected by river flooding or elevated water levels?',
      answer: 'No. Metro Kinara is built on an elevated site topography with a heavy-duty reinforced basement and dual stilt podium design high above historical flood line contours. Advanced storm-water drainage networks and hydro-engineered foundations ensure complete safety and peace of mind year-round.',
      icon: <MapPin className="w-4 h-4 text-[#B89B63]" />
    },
    {
      id: 'faq-6',
      category: 'configurations',
      question: 'Does the architectural design support cross-ventilation and natural lighting?',
      answer: 'Yes. The building is engineered with an H-shaped symmetrical floor plan. This architectural form eliminates dark central corridors, ensuring every single residence receives dual-direction cross-ventilation, abundant natural daylighting, and unhindered panoramic views of either the riverfront or lush green podial gardens.',
      icon: <Home className="w-4 h-4 text-[#B89B63]" />
    },
    {
      id: 'faq-7',
      category: 'timelines',
      question: 'What is the construction status and payment plan structure?',
      answer: 'Metro Kinara offers construction-linked payment plans aligned with key RERA milestones, allowing buyers to pay progressively as structural milestones (foundation, stilt slabs, floor castings, brickwork, and interior finishing) are achieved. Customized home loan options are also available through major nationalized and private banks.',
      icon: <Clock className="w-4 h-4 text-[#B89B63]" />
    },
    {
      id: 'faq-8',
      category: 'amenities',
      question: 'Is parking available and are vehicles allowed on the podium levels?',
      answer: 'Ample vehicular parking is provided across the basement and dual stilt levels. The main podium garden above is 100% pedestrianized and vehicular-free, ensuring a safe, quiet, and pollution-free environment for children, elderly residents, and morning walkers.',
      icon: <Sparkles className="w-4 h-4 text-[#B89B63]" />
    }
  ];

  const filteredFaqs = useMemo(() => {
    return faqData.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        searchQuery.trim() === '' ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const toggleAccordion = (id: string) => {
    setOpenFaqId((prev) => {
      const nextId = prev === id ? null : id;
      if (nextId) {
        trackEvent('faq_expand', { faqId: id });
      }
      return nextId;
    });
  };

  const categories = [
    { id: 'all', label: 'ALL INQUIRIES' },
    { id: 'location', label: 'LOCATION & CONNECTIVITY' },
    { id: 'amenities', label: 'AMENITIES & LIFESTYLE' },
    { id: 'timelines', label: 'RERA & TIMELINES' },
    { id: 'configurations', label: 'HOMES & PRICING' },
  ];

  return (
    <section id="faq" className="py-20 sm:py-28 lg:py-36 bg-[#1b1c1a] text-[#F5F3EE] relative overflow-hidden">
      {/* Background Decorative Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#B89B63_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.04] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 bg-[#263A2D]/80 border border-[#B89B63]/40 text-[#D8C9A8]">
            <HelpCircle className="w-3.5 h-3.5 text-[#B89B63]" />
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase font-semibold">
              INFORMATIONAL GUIDE
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F3EE] font-light leading-tight">
            Frequently Asked <span className="italic font-normal text-[#D8C9A8]">Questions</span>
          </h2>

          <p className="text-xs sm:text-sm font-light text-[#B7B3A8] leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about Metro Kinara’s riverfront location, architectural design, possession timelines, and luxury amenities.
          </p>

          {/* Search Bar */}
          <div className="pt-4 max-w-md mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B89B63]" />
              <input
                type="text"
                placeholder="Search location, amenities, RERA, prices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#222321] border border-[#B7B3A8]/30 focus:border-[#B89B63] text-xs font-sans text-[#F5F3EE] placeholder-[#B7B3A8]/60 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#B7B3A8] hover:text-[#F5F3EE]"
                >
                  CLEAR
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10 pb-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                trackEvent('faq_category_filter', { category: cat.id });
              }}
              className={`px-4 py-2 text-[10px] sm:text-xs font-mono tracking-widest uppercase transition-all duration-300 border ${
                activeCategory === cat.id
                  ? 'bg-[#B89B63] text-[#1b1c1a] border-[#B89B63] font-bold shadow-md'
                  : 'bg-[#222321]/80 text-[#B7B3A8] border-[#B7B3A8]/20 hover:border-[#B89B63]/50 hover:text-[#F5F3EE]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 px-4 bg-[#222321] border border-[#B7B3A8]/20 space-y-3">
              <HelpCircle className="w-8 h-8 text-[#B89B63] mx-auto opacity-60" />
              <p className="text-sm text-[#F5F3EE] font-serif">No matching answers found</p>
              <p className="text-xs text-[#B7B3A8]">
                Try adjusting your search keywords or reach out directly to our sales representatives.
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-2 px-4 py-2 bg-[#263A2D] text-[#D8C9A8] text-xs font-mono tracking-wider uppercase border border-[#B89B63]/30 hover:bg-[#1e2f24]"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`border transition-all duration-300 ${
                    isOpen
                      ? 'bg-[#222321] border-[#B89B63]/60 shadow-xl'
                      : 'bg-[#222321]/60 border-[#B7B3A8]/15 hover:border-[#B89B63]/30'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 focus:outline-none group"
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <span className="text-[#B89B63] font-mono text-xs font-bold shrink-0 mt-0.5">
                        0{index + 1}
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-base sm:text-lg font-serif text-[#F5F3EE] group-hover:text-[#D8C9A8] transition-colors leading-snug">
                          {faq.question}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-wider uppercase text-[#B89B63]/70">
                          {faq.icon}
                          {faq.category.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`p-1.5 rounded-full border border-[#B89B63]/30 text-[#B89B63] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#B89B63]/10' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Expandable Answer Content */}
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#B7B3A8] leading-relaxed border-t border-[#B7B3A8]/10 space-y-3 font-light animate-in fade-in duration-300">
                      <p className="pt-2">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Help Banner */}
        <div className="mt-16 p-6 sm:p-8 bg-gradient-to-r from-[#263A2D] to-[#1e2f24] border border-[#B89B63]/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#D8C9A8] uppercase">
              HAVE ADDITIONAL QUESTIONS?
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-[#F5F3EE]">
              Speak Directly with our Official Sales Advisory Team
            </h3>
            <p className="text-xs text-[#B7B3A8] font-light max-w-xl">
              Get personalized clarification regarding pricing breakdowns, floor plan customizations, bank loans, and private site visit arrangements.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href={`https://wa.me/${projectData.contact.whatsappPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 border border-[#B89B63]/60 text-[#D8C9A8] text-xs font-mono tracking-widest uppercase hover:bg-[#B89B63] hover:text-[#1b1c1a] transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{projectData.contact.phone}</span>
            </a>
            {onOpenEnquire && (
              <button
                onClick={() => {
                  trackEvent('faq_enquire_click', { source: 'faq_bottom_banner' });
                  onOpenEnquire('2 BHK');
                }}
                className="w-full sm:w-auto px-6 py-3 bg-[#B89B63] hover:bg-[#c9aa70] text-[#1b1c1a] text-xs font-mono tracking-widest uppercase font-bold transition-all flex items-center justify-center gap-2 group"
              >
                <span>REQUEST CALL BACK</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

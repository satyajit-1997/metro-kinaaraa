import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  if (currentIndex === null || !items[currentIndex]) return null;

  const currentItem = items[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, items, onClose, onNavigate]);

  return (
    <div className="fixed inset-0 z-50 bg-[#222321]/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-300">
      {/* Top Header Controls */}
      <div className="flex items-center justify-between text-[#F5F3EE] pb-4 border-b border-[#B7B3A8]/20">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase">
            GALLERY LIGHTBOX ({currentIndex + 1} / {items.length})
          </span>
          <h3 className="text-lg font-serif text-[#F5F3EE]">{currentItem.title}</h3>
        </div>
        <button
          onClick={onClose}
          className="p-2 bg-[#263A2D] hover:bg-[#B89B63] text-[#F5F3EE] transition-colors border border-[#B89B63]/40"
          aria-label="Close gallery lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center py-4">
        <button
          onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
          className="absolute left-2 sm:left-6 z-20 p-3 bg-[#222321]/80 hover:bg-[#B89B63] text-[#F5F3EE] transition-colors border border-[#B89B63]/40"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <img
          src={currentItem.image}
          alt={currentItem.title}
          className="max-h-[72vh] max-w-full object-contain border border-[#B7B3A8]/30 shadow-2xl"
        />

        <button
          onClick={() => onNavigate((currentIndex + 1) % items.length)}
          className="absolute right-2 sm:right-6 z-20 p-3 bg-[#222321]/80 hover:bg-[#B89B63] text-[#F5F3EE] transition-colors border border-[#B89B63]/40"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Caption Footer */}
      <div className="text-center max-w-2xl mx-auto pt-4 border-t border-[#B7B3A8]/20 text-[#E9E5DC] text-xs sm:text-sm font-sans">
        <p>{currentItem.caption}</p>
        <p className="text-[10px] font-mono tracking-widest text-[#B89B63] uppercase mt-2">
          METRO KINARA ARCHITECTURAL PHOTOGRAPHY & RENDERS
        </p>
      </div>
    </div>
  );
};

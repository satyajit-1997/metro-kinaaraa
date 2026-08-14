import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if device supports fine pointer
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        setIsHovering(true);
        setCursorText(cursorTarget.getAttribute('data-cursor') || '');
      } else if (target.closest('button, a, input, select, textarea, [role="button"]')) {
        setIsHovering(true);
        setCursorText('');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-50 transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    >
      {/* Small central dot */}
      <div className={`absolute -top-1 -left-1 w-2 h-2 rounded-full bg-[#B89B63] transition-opacity duration-200 ${isHovering ? 'opacity-0' : 'opacity-100'}`} />

      {/* Hovering Ring or Label */}
      <div
        className={`absolute -top-6 -left-6 flex items-center justify-center rounded-full border border-[#B89B63] bg-[#222321]/80 text-[#F5F3EE] backdrop-blur-md text-[10px] tracking-widest font-mono uppercase transition-all duration-300 ${
          isHovering ? 'w-20 h-20 opacity-100 scale-100' : 'w-12 h-12 opacity-30 scale-50 border-white/40 bg-transparent'
        }`}
      >
        {cursorText && <span className="font-semibold">{cursorText}</span>}
      </div>
    </div>
  );
};

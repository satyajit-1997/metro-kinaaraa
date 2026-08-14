import React from 'react';

interface LogoProps {
  variant?: 'full' | 'horizontal' | 'emblem';
  className?: string;
  isDarkTheme?: boolean;
  align?: 'left' | 'center';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  className = '',
  isDarkTheme = true,
  align = 'center',
}) => {
  const logoImgSrc = '/metro-kinaaraa-logo.png';
  const emblemImgSrc = '/metro-kinaaraa-emblem.png';

  if (variant === 'emblem') {
    return (
      <div className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        <img
          src={emblemImgSrc}
          alt="Metro Kinaaraa Emblem"
          className="w-full h-full object-contain filter drop-shadow-md transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`flex flex-col ${align === 'left' ? 'items-start text-left' : 'items-center text-center'} ${className}`}>
        <img
          src={logoImgSrc}
          alt="Metro Kinaaraa"
          className="h-16 sm:h-20 md:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-sm"
        />
      </div>
    );
  }

  // Horizontal variant (Ideal for header navigation bar and dialogs)
  return (
    <div className={`flex items-center group ${className}`}>
      <img
        src={logoImgSrc}
        alt="Metro Kinaaraa"
        className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
};


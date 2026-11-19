import React from 'react';

interface SonAgniLogoProps {
  className?: string;
  showSubtitle?: boolean;
  lightMode?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const SonAgniLogo: React.FC<SonAgniLogoProps> = ({
  className = '',
  showSubtitle = true,
  lightMode = false,
  size = 'md',
}) => {
  const iconDimensions = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  }[size];

  const brandTextSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  }[size];

  const subTextSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-xs',
    xl: 'text-sm',
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      {/* Official Medallion Logo Emblem from /logo.png */}
      <div className={`relative ${iconDimensions} flex-shrink-0 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center`}>
        <img
          src="/logo.png"
          alt="SON AGNI SECURITY SERVICES PVT. LTD."
          className="w-full h-full object-contain drop-shadow-[0_2px_10px_rgba(215,25,32,0.5)]"
        />
        {/* Subtle Ambient Red Glow */}
        <div className="absolute inset-0 rounded-full bg-[#D71920]/25 blur-md -z-10 group-hover:bg-[#D71920]/45 transition-colors" />
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-heading font-extrabold tracking-tight ${brandTextSizes} ${lightMode ? 'text-[#08090B]' : 'text-white'}`}>
            SON AGNI
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D71920] animate-pulse" />
        </div>
        {showSubtitle && (
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={`tracking-[0.22em] uppercase font-bold ${subTextSizes} ${lightMode ? 'text-[#9F1018]' : 'text-[#D71920]'}`}>
              SECURITY SERVICES
            </span>
            <span className={`text-[8px] uppercase tracking-wider font-semibold opacity-60 ${lightMode ? 'text-zinc-600' : 'text-zinc-400'}`}>
              PVT. LTD.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

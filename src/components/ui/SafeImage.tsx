import React, { useState } from 'react';
import { Shield, EyeOff } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackGradient?: string;
  categoryLabel?: string;
  overlayOpacity?: 'light' | 'medium' | 'heavy' | 'none';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = 'SON AGNI Security Asset',
  className = '',
  fallbackGradient = 'from-zinc-950 via-zinc-900 to-black',
  categoryLabel,
  overlayOpacity = 'medium',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const overlayClasses = {
    none: '',
    light: 'bg-gradient-to-t from-black/60 via-black/20 to-transparent',
    medium: 'bg-gradient-to-t from-[#08090B] via-[#08090B]/40 to-transparent',
    heavy: 'bg-gradient-to-t from-[#08090B] via-[#08090B]/70 to-[#08090B]/30',
  }[overlayOpacity];

  const hasPositionClass = /\b(absolute|fixed|sticky|relative)\b/.test(className);
  const positionClass = hasPositionClass ? '' : 'relative';

  if (hasError || !src) {
    return (
      <div
        className={`${positionClass} w-full h-full min-h-[160px] bg-gradient-to-br ${fallbackGradient} flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden ${className}`}
      >
        <div className="absolute inset-0 tactical-dots opacity-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-xl bg-[#111317] border border-[#D71920]/40 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(215,25,32,0.2)]">
            <Shield className="w-6 h-6 text-[#D71920]" />
          </div>
          <span className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
            {categoryLabel || 'SON AGNI VERIFIED ASSET'}
          </span>
          <p className="text-xs text-zinc-500 max-w-[200px] mt-1 font-medium line-clamp-2">
            {alt}
          </p>
        </div>
        <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[9px] text-zinc-600 font-mono">
          <EyeOff className="w-2.5 h-2.5" /> SECURED ASSET
        </div>
      </div>
    );
  }

  return (
    <div className={`${positionClass} overflow-hidden ${className}`}>
      {/* Loading Skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 animate-pulse z-0" />
      )}

      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-all duration-700 ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
        {...props}
      />

      {/* Controlled gradient overlay */}
      {overlayOpacity !== 'none' && (
        <div className={`absolute inset-0 pointer-events-none ${overlayClasses}`} />
      )}
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ShieldCheck, ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { FloatingSocialBar } from '../ui/FloatingSocialBar';

interface HeroSectionProps {
  onOpenAssessment: () => void;
  onExploreServices: () => void;
}

const HEADLINE_ITEMS = [
  { prefix: 'YOUR', target: 'PEOPLE' },
  { prefix: 'YOUR', target: 'FUTURE' },
  { prefix: 'WHAT', target: 'MATTERS' },
  { prefix: 'YOUR', target: 'ASSETS' },
] as const;

// 4 Curated High-Definition Hero Background Images (Indian Security Guards, Bouncers, Bodyguards, Malls, Hospitals, Events)
const HERO_BG_IMAGES = [
  {
    url: 'https://images.pexels.com/photos/34954627/pexels-photo-34954627.jpeg?auto=compress&cs=tinysrgb&w=2000',
    alt: 'Disciplined Indian security guard personnel in uniform formation on perimeter security duty',
    category: 'Manned Guard Force',
  },
  {
    url: 'https://images.pexels.com/photos/35562107/pexels-photo-35562107.png?auto=compress&cs=tinysrgb&w=2000',
    alt: 'Professional Indian security guard stationed at modern commercial entrance and mall gates',
    category: 'Commercial & Mall Security',
  },
  {
    url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=2000&q=85',
    alt: 'Executive protection bodyguards and bouncers in black suits protecting VIPs and public party events',
    category: 'VIP Protection & Bouncers',
  },
  {
    url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=2000&q=85',
    alt: 'Vigilant night patrol security officer securing hospital, gated apartment, and industrial perimeter',
    category: '24/7 Hospital & Residential Patrols',
  },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAssessment,
  onExploreServices,
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [bgImageIndex, setBgImageIndex] = useState(0);

  // 3-second continuous rotating phrase animation with guaranteed interval cleanup
  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HEADLINE_ITEMS.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // 3-second non-stop continuous background cross-fading animation
  useEffect(() => {
    const bgTimer = setInterval(() => {
      setBgImageIndex((prev) => (prev + 1) % HERO_BG_IMAGES.length);
    }, 3000);

    return () => clearInterval(bgTimer);
  }, []);

  const scrollToSecondSection = () => {
    const el = document.getElementById('trust') || document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="dark relative h-auto lg:min-h-screen flex flex-col justify-start lg:justify-between overflow-hidden pt-20 pb-4 lg:pb-6 bg-[#08090B] text-[#F4F4F2]">
      {/* Background Visual Carousel Covering Entire Hero & Navbar Top (Permanently Dark Theme) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* 4 Continuous Cross-Fading Hero Background Images - High Visibility & Vibrant */}
        {HERO_BG_IMAGES.map((img, index) => {
          const isActive = index === bgImageIndex;
          return (
            <motion.div
              key={img.url}
              initial={{ opacity: 0 }}
              animate={{
                opacity: isActive ? 0.88 : 0,
                scale: isActive ? 1.03 : 1.0,
              }}
              transition={{
                opacity: { duration: 1.2, ease: 'easeInOut' },
                scale: { duration: 6, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={img.url}
                alt={img.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          );
        })}

        {/* Reduced Opacity Gradients - High Image Visibility with Crisp Legibility */}
        {/* Top-to-Bottom: Light 50% feather at top for Navbar, 100% transparent in middle for clear image visibility, gentle 60% ground at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B]/50 via-transparent to-[#08090B]/60" />

        {/* Left-to-Right: Light feather directly behind headline, transparent across center & right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B]/65 via-[#08090B]/20 to-transparent" />

        {/* Atmospheric Red Ambient Flare */}
        <div className="absolute top-1/4 right-10 w-[400px] h-[400px] rounded-full bg-[#D71920]/10 blur-[130px]" />
      </div>

      {/* Main Hero Content - 100px Margin Left & Right (Desktop), Compact on Mobile */}
      <div className="relative z-10 w-full px-5 sm:px-12 lg:px-[100px] mt-2 sm:mt-6 lg:mt-[50px] pt-1 pb-1 lg:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (Eyebrow, Oswald Condensed Headline, Copy, 3 Metrics, Buttons) - 40px Left Margin Only */}
          <div className="lg:col-span-7 xl:col-span-7 lg:ml-[40px] sm:ml-6 ml-0">
            {/* Eyebrow Badge - Hidden on mobile, visible on desktop/tablet */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="hidden sm:flex items-center gap-2 mb-3 text-[#F59E0B] font-mono tracking-[0.2em] text-xs font-bold uppercase"
            >
              <span className="w-5 h-[2px] bg-[#F59E0B]" />
              <span>INDIA'S MOST TRUSTED SECURITY PARTNER</span>
              <span className="w-5 h-[2px] bg-[#F59E0B]" />
            </motion.div>

            {/* Main Headline in Bebas Neue / Oswald Condensed Tall Typography */}
            <div
              className="font-display font-condensed text-5xl sm:text-7xl lg:text-8xl xl:text-[96px] tracking-wide leading-[0.88] uppercase text-white select-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "'Bebas Neue', 'Oswald', sans-serif" }}
            >
              {/* Line 1 (PERMANENT / STATIC - Condensed Display Font) */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="block text-white font-display font-condensed tracking-wide"
                style={{ fontFamily: "'Bebas Neue', 'Oswald', sans-serif" }}
              >
                PROTECTING
              </motion.h1>

              {/* Line 2 (Word 1 outside outline + Word 2 with dynamic red outline & mouse arrow) */}
              <div className="mt-2 sm:mt-2.5 flex items-center flex-wrap gap-x-2.5 sm:gap-x-4 min-h-[1.18em]">
                {/* Word 1 (Outside outline: YOUR / WHAT) */}
                <div className="relative inline-block overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={HEADLINE_ITEMS[phraseIndex].prefix}
                      initial={{ y: 22, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -22, opacity: 0 }}
                      transition={{ duration: 0.38, ease: 'easeOut' }}
                      className="text-white inline-block select-none"
                    >
                      {HEADLINE_ITEMS[phraseIndex].prefix}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Word 2 (Thin grey outline around word, red full stop, and mouse arrow at bottom right) */}
                <motion.div
                  layout
                  transition={{
                    layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="inline-flex items-center relative px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl border border-zinc-400/50 dark:border-zinc-500/40 dark:bg-white/[0.03] bg-black/[0.03] shadow-sm"
                >
                  {/* Phantom element establishing exact width of word 2 for smooth layout animation */}
                  <span
                    className="invisible whitespace-nowrap flex items-center select-none"
                    aria-hidden="true"
                  >
                    <span>{HEADLINE_ITEMS[phraseIndex].target}</span>
                    <span className="text-[#D71920]">.</span>
                  </span>

                  {/* Animated changing second word with red full stop */}
                  <AnimatePresence initial={false} mode="wait">
                    <motion.div
                      key={HEADLINE_ITEMS[phraseIndex].target}
                      initial={{ y: 26, opacity: 0, filter: 'blur(4px)' }}
                      animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                      exit={{ y: -26, opacity: 0, filter: 'blur(4px)' }}
                      transition={{
                        duration: 0.48,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 flex items-center px-2.5 sm:px-4 whitespace-nowrap text-white select-none"
                    >
                      <span>{HEADLINE_ITEMS[phraseIndex].target}</span>
                      <span className="text-[#D71920] font-display font-extrabold ml-0.5">.</span>
                    </motion.div>
                  </AnimatePresence>

                  {/* Mouse Arrow in Bottom Right of the Outline */}
                  <div
                    className="absolute -bottom-3 -right-3 sm:-bottom-3.5 sm:-right-3.5 z-20 pointer-events-none"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 sm:w-6 sm:h-6 text-[#D71920] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                      fill="currentColor"
                    >
                      <path
                        d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Paragraph Copy - Matching reference structure */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 text-sm sm:text-base text-zinc-200 font-normal leading-relaxed max-w-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
            >
              100% police verified personnel. 2,700+ secured deployments. <br className="hidden sm:inline" />
              One disciplined security force that responds in under 15 minutes.
            </motion.p>

            {/* 3 Metrics Row - Matching reference style */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 flex items-center gap-6 sm:gap-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
            >
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#D71920] tracking-tight leading-none">
                  100%
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase text-zinc-400 tracking-wider mt-1">
                  POLICE VERIFIED
                </div>
              </div>

              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#D71920] tracking-tight leading-none">
                  24/7
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase text-zinc-400 tracking-wider mt-1">
                  COMMAND PATROL
                </div>
              </div>

              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#D71920] tracking-tight leading-none">
                  PSARA
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase text-zinc-400 tracking-wider mt-1">
                  GOVT LICENSED
                </div>
              </div>
            </motion.div>

            {/* CTA Group - Matching reference style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <button
                onClick={onOpenAssessment}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-heading font-semibold text-xs tracking-wider uppercase text-white bg-[#D71920] hover:bg-[#B5141A] shadow-md shadow-red-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <span className="flex items-center gap-2">
                  <span>Get a Security Assessment</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>

              <button
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-heading font-semibold text-xs tracking-wider uppercase text-white bg-black/40 hover:bg-white/10 border border-white/20 backdrop-blur-sm transition-colors"
              >
                View Our Services
              </button>
            </motion.div>

            {/* Mobile Scroll More Indicator - Exactly 50px below View Our Services */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex lg:hidden flex-col items-center justify-center gap-1.5 cursor-pointer z-20 group select-none mt-[50px] mb-2"
              onClick={scrollToSecondSection}
              role="button"
              tabIndex={0}
              aria-label="Scroll to next section"
            >
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-400 group-hover:text-white transition-colors">
                SCROLL MORE
              </span>
              <div className="w-[1.5px] h-6 bg-zinc-500/80 group-hover:bg-zinc-300 transition-colors relative overflow-hidden rounded-full">
                <motion.div
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  className="w-full h-1/2 bg-gradient-to-b from-transparent via-zinc-100 to-transparent"
                />
              </div>
            </motion.div>
          </div>

          {/* Right Column - Matching the two iconic feature badges from reference - 50px Right Margin */}
          <div className="lg:col-span-5 hidden lg:flex items-center justify-end gap-6 lg:mr-[50px]">
            {/* Box 1: White Bordered Excellence Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border-2 border-white/90 p-5 sm:p-6 text-center flex flex-col items-center justify-center min-w-[140px] sm:min-w-[160px] bg-black/30 backdrop-blur-xs shadow-xl"
            >
              <div className="font-display font-extrabold text-5xl sm:text-6xl text-white leading-none tracking-tight">
                24/7
              </div>
              <div className="font-display font-bold text-lg sm:text-xl text-white uppercase tracking-wider mt-1">
                COMMAND
              </div>
              <div className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest my-1">
                — OF —
              </div>
              <div className="font-display font-semibold text-xs text-white uppercase tracking-widest">
                EXCELLENCE
              </div>
            </motion.div>

            {/* Box 2: Vision 2030 Display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col text-left"
            >
              <div className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[0.88] uppercase">
                VISION <br />
                20 <br />
                30
              </div>
              <div className="text-xs text-zinc-300 font-medium tracking-tight mt-2 max-w-[130px] leading-tight">
                Securing India, Together
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator (Desktop - Centered Bottom of Hero) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="hidden lg:flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-1 cursor-pointer z-20 group select-none"
        onClick={scrollToSecondSection}
        role="button"
        tabIndex={0}
        aria-label="Scroll to next section"
      >
        <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-400 group-hover:text-white transition-colors">
          SCROLL MORE
        </span>
        <div className="w-[1.5px] h-6 sm:h-7 bg-zinc-500/80 group-hover:bg-zinc-300 transition-colors relative overflow-hidden rounded-full">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-full h-1/2 bg-gradient-to-b from-transparent via-zinc-100 to-transparent"
          />
        </div>
      </motion.div>

      {/* Social Icons Bar & WhatsApp (Hero Only - Non-Fixed, Doesn't Move On Scroll) */}
      <FloatingSocialBar />
    </section>
  );
};

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldAlert, Check, X } from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/industries';
import { IndustryItem } from '../../types';
import { SafeImage } from '../ui/SafeImage';

interface IndustriesSectionProps {
  onSelectIndustryForQuote: (industryName: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  onSelectIndustryForQuote,
}) => {
  const [activeModalIndustry, setActiveModalIndustry] = useState<IndustryItem | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    const maxScroll = scrollWidth - clientWidth;
    setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      window.addEventListener('resize', checkScroll);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  const handlePrev = () => {
    if (scrollContainerRef.current) {
      const card = scrollContainerRef.current.querySelector<HTMLElement>('[data-industry-card]');
      const scrollAmount = card ? card.offsetWidth + 24 : 380;
      scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (scrollContainerRef.current) {
      const card = scrollContainerRef.current.querySelector<HTMLElement>('[data-industry-card]');
      const scrollAmount = card ? card.offsetWidth + 24 : 380;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="industries" className="relative py-20 lg:py-28 dark:bg-[#08090B] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              TARGET SECTORS
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
            PROTECTION FOR EVERY <br />
            <span className="text-[#D71920]">PLACE THAT MATTERS.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
            Engineered defense architectures customized for industrial gates, hospital wards, residential towers, and corporate campuses.
          </p>
        </div>

        {/* Carousel Slider with 3 Visible Cards & Left/Right Navigation Arrows */}
        <div className="relative group/carousel">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            disabled={!canScrollLeft}
            aria-label="Previous sectors"
            className={`absolute -left-3 sm:-left-5 lg:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-2xl flex items-center justify-center transition-all duration-200 ${
              canScrollLeft
                ? 'hover:border-[#D71920] hover:text-[#D71920] hover:scale-110 active:scale-95 text-zinc-900 dark:text-zinc-200 cursor-pointer shadow-black/40'
                : 'opacity-20 cursor-not-allowed text-zinc-400 dark:text-zinc-600 pointer-events-none'
            }`}
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            disabled={!canScrollRight}
            aria-label="Next sectors"
            className={`absolute -right-3 sm:-right-5 lg:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-2xl flex items-center justify-center transition-all duration-200 ${
              canScrollRight
                ? 'hover:border-[#D71920] hover:text-[#D71920] hover:scale-110 active:scale-95 text-zinc-900 dark:text-zinc-200 cursor-pointer shadow-black/40'
                : 'opacity-20 cursor-not-allowed text-zinc-400 dark:text-zinc-600 pointer-events-none'
            }`}
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Cards Scroll Track - Exactly 3 Cards Visible on Desktop, 2 on Tablet, 1 on Mobile */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory py-4 px-1 no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {INDUSTRIES_DATA.map((ind) => (
              <div
                key={ind.id}
                data-industry-card
                onClick={() => setActiveModalIndustry(ind)}
                className="min-w-full sm:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333%-16px)] max-w-full sm:max-w-[calc(50%-12px)] lg:max-w-[calc(33.333%-16px)] flex-shrink-0 snap-start"
              >
                <div className="relative rounded-3xl overflow-hidden bg-[#08090B] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-300 group cursor-pointer shadow-md min-h-[360px] h-full flex flex-col justify-end">
                  <SafeImage
                    src={ind.image}
                    alt={ind.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    overlayOpacity="heavy"
                  />

                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-2.5 py-1 rounded text-[9px] font-mono uppercase tracking-wider font-bold bg-[#08090B]/90 text-white border border-white/10 backdrop-blur-md">
                      SECTOR
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 border border-white/20 group-hover:bg-[#D71920] text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>

                  {/* Bottom Content Card */}
                  <div className="relative p-6 z-20 flex flex-col justify-end bg-gradient-to-t from-black via-black/85 to-transparent pt-16">
                    <h3 className="font-heading font-extrabold text-xl text-white group-hover:text-[#D71920] transition-colors leading-snug">
                      {ind.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                      {ind.headline}
                    </p>

                    <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-zinc-400">View threat & countermeasure blueprint</span>
                      <span className="font-semibold text-[#D71920] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Details <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Action: View All Sectors Button & Slide Browse Track */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
            <Link
              to="/sectors"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-[#D71920] hover:bg-[#B5141A] shadow-md shadow-red-950/30 hover:scale-[1.02] active:scale-[0.98] transition-all group"
            >
              <span>View All Sectors ({INDUSTRIES_DATA.length})</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* Visual Progress Track */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-zinc-400">Slide / Browse</span>
              <div className="w-32 sm:w-44 h-1.5 rounded-full dark:bg-[#20232A] bg-[#DCDCD6] overflow-hidden">
                <div
                  className="h-full bg-[#D71920] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(18, (scrollProgress || 0) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeModalIndustry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalIndustry(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl dark:bg-[#08090B] bg-white border dark:border-[#292B31] border-[#DCDCD6] rounded-3xl overflow-hidden shadow-2xl z-10 my-auto"
            >
              <div className="relative aspect-[16/8] w-full dark:bg-[#111317] bg-zinc-100">
                <SafeImage
                  src={activeModalIndustry.image}
                  alt={activeModalIndustry.name}
                  className="w-full h-full object-cover"
                  overlayOpacity="heavy"
                />
                <button
                  onClick={() => setActiveModalIndustry(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-[#D71920] transition-colors z-20"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-3 left-5 z-10">
                  <h3 className="font-heading font-extrabold text-2xl text-white">
                    {activeModalIndustry.name}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-xs sm:text-sm dark:text-zinc-300 text-zinc-700 leading-relaxed">
                  {activeModalIndustry.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl dark:bg-[#111317] bg-[#E5E5DF] border dark:border-[#292B31] border-[#DCDCD6]">
                    <div className="flex items-center gap-1.5 text-xs font-heading font-bold text-red-500 uppercase mb-2">
                      <ShieldAlert className="w-3.5 h-3.5 text-[#D71920]" />
                      <span>Key Risks</span>
                    </div>
                    <ul className="space-y-1.5">
                      {activeModalIndustry.keyRisks.map((risk, idx) => (
                        <li key={idx} className="text-xs dark:text-zinc-300 text-zinc-600 flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1 flex-shrink-0" />
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl dark:bg-[#111317] bg-[#E5E5DF] border dark:border-[#292B31] border-[#DCDCD6]">
                    <div className="flex items-center gap-1.5 text-xs font-heading font-bold text-emerald-500 uppercase mb-2">
                      <Check className="w-3.5 h-3.5" />
                      <span>Countermeasures</span>
                    </div>
                    <ul className="space-y-1.5">
                      {activeModalIndustry.solutions.map((sol, idx) => (
                        <li key={idx} className="text-xs dark:text-zinc-300 text-zinc-600 flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1 flex-shrink-0" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-4 dark:bg-[#111317] bg-[#E5E5DF] border-t dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-between">
                <span className="text-xs dark:text-zinc-400 text-zinc-600">Protect your facility</span>
                <button
                  onClick={() => {
                    const name = activeModalIndustry.name;
                    setActiveModalIndustry(null);
                    onSelectIndustryForQuote(name);
                  }}
                  className="px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md flex items-center gap-1.5"
                >
                  <span>REQUEST PROPOSAL</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

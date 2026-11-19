import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Crosshair,
  Building2,
  Factory,
  Home,
  Users,
  UserCheck,
  Activity,
  ShoppingBag,
  Hotel,
  Truck,
  GraduationCap,
  Megaphone,
  Camera,
  KeyRound,
  Flame,
  FileCheck,
  Car,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/services';
import { ServiceItem, ServiceCategory } from '../../types';
import { SafeImage } from '../ui/SafeImage';
import { Tilt3DCard } from '../cards/Tilt3DCard';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForQuote,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const enabledServices = SERVICES_DATA.filter((s) => s.enabled);
  const filteredServices = activeTab === 'all'
    ? enabledServices
    : enabledServices.filter((s) => s.category === activeTab);

  // Check scroll position to dynamically update arrow button states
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
  }, [checkScroll, filteredServices]);

  // Reset scroll to start whenever activeTab changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    const timer = setTimeout(checkScroll, 120);
    return () => clearTimeout(timer);
  }, [activeTab, checkScroll]);

  // Smooth slide left by 1 card
  const handlePrev = () => {
    if (scrollContainerRef.current) {
      const card = scrollContainerRef.current.querySelector<HTMLElement>('[data-service-card]');
      const scrollAmount = card ? card.offsetWidth + 24 : 380;
      scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  // Smooth slide right by 1 card
  const handleNext = () => {
    if (scrollContainerRef.current) {
      const card = scrollContainerRef.current.querySelector<HTMLElement>('[data-service-card]');
      const scrollAmount = card ? card.offsetWidth + 24 : 380;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return ShieldCheck;
      case 'Crosshair': return Crosshair;
      case 'Building2': return Building2;
      case 'Factory': return Factory;
      case 'Home': return Home;
      case 'Users': return Users;
      case 'UserCheck': return UserCheck;
      case 'Activity': return Activity;
      case 'ShoppingBag': return ShoppingBag;
      case 'Hotel': return Hotel;
      case 'Truck': return Truck;
      case 'GraduationCap': return GraduationCap;
      case 'Megaphone': return Megaphone;
      case 'Camera': return Camera;
      case 'KeyRound': return KeyRound;
      case 'Flame': return Flame;
      case 'FileCheck': return FileCheck;
      case 'Car': return Car;
      default: return ShieldCheck;
    }
  };

  return (
    <section id="services" className="relative py-20 lg:py-28 dark:bg-[#111317] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-[#D71920]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
                OPERATIONAL SERVICES
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
              EVERY THREAT IS DIFFERENT. <br />
              <span className="text-[#D71920]">SO IS OUR APPROACH.</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
              Manned guarding, specialized facility defense, and electronic surveillance tailored for operational accountability.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 lg:mt-0 flex flex-wrap gap-1.5 p-1 rounded-xl dark:bg-[#08090B] bg-[#E2E2DC] border dark:border-[#292B31] border-[#DCDCD6]">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'all'
                  ? 'bg-[#D71920] text-white shadow-sm'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920]'
              }`}
            >
              All ({enabledServices.length})
            </button>
            <button
              onClick={() => setActiveTab('core')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'core'
                  ? 'bg-[#D71920] text-white shadow-sm'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920]'
              }`}
            >
              Core
            </button>
            <button
              onClick={() => setActiveTab('specialized')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'specialized'
                  ? 'bg-[#D71920] text-white shadow-sm'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920]'
              }`}
            >
              Specialized
            </button>
            <button
              onClick={() => setActiveTab('tech')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'tech'
                  ? 'bg-[#D71920] text-white shadow-sm'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920]'
              }`}
            >
              Tech & Audit
            </button>
          </div>
        </div>

        {/* Carousel Slider with 3 Visible Cards & Left/Right Navigation Arrows */}
        <div className="relative group/carousel">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            disabled={!canScrollLeft}
            aria-label="Previous service cards"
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
            aria-label="Next service cards"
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
            {filteredServices.map((service) => {
              const Icon = getIcon(service.iconName);

              return (
                <div
                  key={service.id}
                  data-service-card
                  className="min-w-full sm:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333%-16px)] max-w-full sm:max-w-[calc(50%-12px)] lg:max-w-[calc(33.333%-16px)] flex-shrink-0 snap-start"
                >
                  <Tilt3DCard
                    maxTilt={5}
                    className="h-full cursor-pointer"
                    onClick={() => setSelectedService(service)}
                  >
                    <div className="h-full flex flex-col justify-between rounded-2xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-200 overflow-hidden group shadow-sm hover:shadow-lg">
                      {/* Card Image */}
                      <div className="relative aspect-[16/10] overflow-hidden w-full dark:bg-[#191C22] bg-[#E2E2DC]">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          overlayOpacity="medium"
                        />

                        {/* Badge */}
                        <div className="absolute top-3 left-3 z-10">
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider font-bold dark:bg-[#08090B]/90 bg-[#FAF9F5]/95 dark:text-[#D71920] text-[#D71920] border dark:border-[#292B31] border-[#DCDCD6] shadow-sm">
                            {service.category === 'core' ? 'CORE' : service.category === 'specialized' ? 'SECTOR' : 'TECH'}
                          </span>
                        </div>

                        {/* Icon Floater */}
                        <div className="absolute bottom-3 left-3 z-10 w-9 h-9 rounded-xl dark:bg-[#111317]/95 bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-center text-[#D71920] shadow-md">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-heading font-bold text-base dark:text-white text-zinc-900 group-hover:text-[#D71920] transition-colors leading-snug">
                            {service.title}
                          </h3>
                          <p className="mt-1.5 text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed line-clamp-2">
                            {service.shortDescription}
                          </p>
                        </div>

                        {/* Bottom Features */}
                        <div className="mt-4 pt-3 border-t dark:border-[#292B31] border-zinc-100 flex items-center justify-between text-xs">
                          <span className="text-[11px] font-mono dark:text-zinc-500 text-zinc-400">
                            {service.deploymentTime || 'Available'}
                          </span>
                          <span className="font-semibold text-[#D71920] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                            Details <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>

          {/* Bottom Action: View All Services Button & Slide Browse Track */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
            <Link
              to="/services"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-[#D71920] hover:bg-[#B5141A] shadow-md shadow-red-950/30 hover:scale-[1.02] active:scale-[0.98] transition-all group"
            >
              <span>View All Services ({enabledServices.length})</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* Visual Progress Track */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-zinc-400">Slide / Browse</span>
              <div className="w-32 sm:w-44 h-1.5 rounded-full dark:bg-[#20232A] bg-[#DCDCD6] overflow-hidden">
                <div
                  className="h-full bg-[#D71920] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(16, (scrollProgress || 0) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] rounded-3xl overflow-hidden shadow-2xl z-10 my-auto"
            >
              <div className="relative aspect-[16/8] w-full dark:bg-[#111317] bg-zinc-100">
                <SafeImage
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                  overlayOpacity="heavy"
                />
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-[#D71920] transition-colors z-20"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-3 left-5 z-10">
                  <h3 className="font-heading font-extrabold text-2xl text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-xs sm:text-sm dark:text-zinc-300 text-zinc-700 leading-relaxed">
                  {selectedService.fullDescription}
                </p>

                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D71920] mb-2 font-bold">
                    Key Standards
                  </h4>
                  <div className="space-y-1.5">
                    {selectedService.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs dark:text-zinc-300 text-zinc-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D71920] flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedService.deploymentTime && (
                  <div className="flex items-center gap-2 p-2.5 rounded-xl dark:bg-[#111317] bg-[#ECECE8] border dark:border-[#292B31] border-[#DCDCD6] text-xs dark:text-zinc-400 text-zinc-600">
                    <Clock className="w-3.5 h-3.5 text-[#D71920]" />
                    <span>Deployment Mobilization: </span>
                    <strong className="dark:text-white text-zinc-900 font-mono">{selectedService.deploymentTime}</strong>
                  </div>
                )}
              </div>

              <div className="p-4 dark:bg-[#111317] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-between">
                <span className="text-xs dark:text-zinc-400 text-zinc-600">Ready to deploy?</span>
                <button
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onSelectServiceForQuote(title);
                  }}
                  className="px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md flex items-center gap-1.5"
                >
                  <span>REQUEST QUOTE</span>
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

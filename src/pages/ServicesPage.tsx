import React, { useState, useMemo } from 'react';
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
  ArrowLeft,
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
  Shield,
  X,
  PhoneCall
} from 'lucide-react';
import { SERVICES_DATA } from '../data/services';
import { ServiceItem, ServiceCategory } from '../types';
import { SafeImage } from '../components/ui/SafeImage';
import { Tilt3DCard } from '../components/cards/Tilt3DCard';

interface ServicesPageProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onSelectServiceForQuote,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const enabledServices = SERVICES_DATA.filter((s) => s.enabled);

  // Filter by category and search query
  const filteredServices = useMemo(() => {
    return enabledServices.filter((service) => {
      const matchesCategory =
        activeTab === 'all' ? true : service.category === activeTab;
      const matchesSearch =
        searchQuery.trim() === '' ||
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.fullDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [enabledServices, activeTab, searchQuery]);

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

  const getCategoryCount = (category: 'all' | ServiceCategory) => {
    if (category === 'all') return enabledServices.length;
    return enabledServices.filter((s) => s.category === category).length;
  };

  return (
    <div className="pt-24 pb-20 dark:bg-[#08090B] bg-[#F4F4F2] text-zinc-900 dark:text-[#F4F4F2] min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-[#D71920] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </a>
          <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
            SON AGNI DEFENSE BLUEPRINT
          </span>
        </div>

        {/* Hero Header */}
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              ALL OPERATIONAL CAPABILITIES
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl dark:text-white text-zinc-950 tracking-tight uppercase leading-[0.95]">
            EVERY THREAT IS DIFFERENT. <br />
            <span className="text-[#D71920]">SO IS OUR APPROACH.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base dark:text-zinc-400 text-zinc-600 leading-relaxed">
            From manned static guarding and licensed armed escorts to AI command-center surveillance and forensic fire audits. Explore all 18 regulated operational capabilities deployed by SON AGNI Security Services across Uttar Pradesh and India.
          </p>

          {/* Quick Metrics Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono">
            <div className="flex items-center gap-2 dark:text-zinc-300 text-zinc-700">
              <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
              <span>100% PSARA Licensed</span>
            </div>
            <div className="flex items-center gap-2 dark:text-zinc-300 text-zinc-700">
              <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
              <span>2,700+ Secured Deployments</span>
            </div>
            <div className="flex items-center gap-2 dark:text-zinc-300 text-zinc-700">
              <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
              <span>Under 15-Minute Rapid Response</span>
            </div>
          </div>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-2 rounded-2xl dark:bg-[#111317] bg-[#E8E8E2] border dark:border-[#292B31] border-[#DCDCD6]">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'all'
                  ? 'bg-[#D71920] text-white shadow-md'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              All ({getCategoryCount('all')})
            </button>
            <button
              onClick={() => setActiveTab('core')}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'core'
                  ? 'bg-[#D71920] text-white shadow-md'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Core ({getCategoryCount('core')})
            </button>
            <button
              onClick={() => setActiveTab('specialized')}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'specialized'
                  ? 'bg-[#D71920] text-white shadow-md'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Specialized ({getCategoryCount('specialized')})
            </button>
            <button
              onClick={() => setActiveTab('tech')}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'tech'
                  ? 'bg-[#D71920] text-white shadow-md'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Tech & Audit ({getCategoryCount('tech')})
            </button>
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px] sm:min-w-[300px]">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search security capabilities..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] dark:text-white text-zinc-900 placeholder-zinc-500 focus:outline-none focus:border-[#D71920] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="mb-6 flex items-center justify-between text-xs font-mono text-zinc-400">
          <span>
            Showing <strong className="text-[#D71920]">{filteredServices.length}</strong> of {enabledServices.length} security services
          </span>
          {searchQuery && (
            <span>Filtered by "{searchQuery}"</span>
          )}
        </div>

        {/* All Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-20 rounded-3xl dark:bg-[#111317] bg-[#E8E8E2] border dark:border-[#292B31] border-[#DCDCD6]">
            <Shield className="w-12 h-12 text-[#D71920] mx-auto mb-3 opacity-60" />
            <h3 className="font-heading font-bold text-lg dark:text-white text-zinc-900 uppercase">
              No Matching Services Found
            </h3>
            <p className="mt-1 text-xs dark:text-zinc-400 text-zinc-600 max-w-sm mx-auto">
              No capabilities matched "{searchQuery}". Try selecting another category or clear your search query.
            </p>
            <button
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider text-white bg-[#D71920] hover:bg-[#B5141A] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredServices.map((service) => {
              const Icon = getIcon(service.iconName);

              return (
                <Tilt3DCard
                  key={service.id}
                  maxTilt={4}
                  className="h-full cursor-pointer"
                  onClick={() => setSelectedService(service)}
                >
                  <div className="h-full flex flex-col justify-between rounded-2xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-200 overflow-hidden group shadow-md hover:shadow-xl">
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
                          {service.category === 'core'
                            ? 'CORE GUARDING'
                            : service.category === 'specialized'
                            ? 'SECTOR DEFENSE'
                            : 'TECH & AUDIT'}
                        </span>
                      </div>

                      {/* Icon Floater */}
                      <div className="absolute bottom-3 left-3 z-10 w-10 h-10 rounded-xl dark:bg-[#111317]/95 bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-center text-[#D71920] shadow-md">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-heading font-bold text-lg dark:text-white text-zinc-950 group-hover:text-[#D71920] transition-colors leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed line-clamp-3">
                          {service.shortDescription}
                        </p>
                      </div>

                      {/* Bottom Features */}
                      <div className="mt-5 pt-4 border-t dark:border-[#292B31] border-zinc-200 flex items-center justify-between text-xs">
                        <span className="text-[11px] font-mono dark:text-zinc-400 text-zinc-500 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#D71920]" />
                          <span>{service.deploymentTime || '24/7 Available'}</span>
                        </span>
                        <span className="font-semibold text-[#D71920] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          <span>View Blueprint</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        )}

        {/* Bottom Consultation Banner */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl dark:bg-[#111317] bg-[#E8E8E2] border dark:border-[#292B31] border-[#DCDCD6] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              BESPOKE COMBINATIONS
            </span>
            <h3 className="mt-2 font-heading font-extrabold text-2xl sm:text-3xl dark:text-white text-zinc-950 uppercase">
              Need a Combined Multi-Tier Security Deployment?
            </h3>
            <p className="mt-2 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed">
              Our Varanasi operations command conducts an on-site vulnerability audit to customize manned guards, armed escorts, and electronic surveillance into a single unified service contract.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={() => onSelectServiceForQuote('Custom Multi-Tier Security Deployment')}
              className="px-6 py-3.5 rounded-xl text-xs font-heading font-bold uppercase tracking-wider text-white bg-[#D71920] hover:bg-[#B5141A] shadow-lg shadow-red-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>Schedule Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="tel:+919839000000"
              className="px-6 py-3.5 rounded-xl text-xs font-heading font-bold uppercase tracking-wider dark:text-white text-zinc-900 dark:bg-white/5 bg-black/5 hover:bg-black/10 dark:hover:bg-white/10 border dark:border-[#292B31] border-[#DCDCD6] transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#D71920]" />
              <span>Call Operations Desk</span>
            </a>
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
              className="relative w-full max-w-2xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] rounded-3xl overflow-hidden shadow-2xl z-10 my-auto"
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
                <div className="absolute bottom-4 left-6 z-10">
                  <span className="px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider font-bold bg-[#D71920] text-white">
                    {selectedService.category.toUpperCase()} CAPABILITY
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white uppercase mt-1">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold mb-2">
                    OPERATIONAL SCOPE
                  </h4>
                  <p className="text-sm dark:text-zinc-300 text-zinc-700 leading-relaxed">
                    {selectedService.fullDescription}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t dark:border-[#292B31] border-zinc-200">
                  <div className="p-3.5 rounded-xl dark:bg-[#111317] bg-[#E8E8E2]">
                    <div className="text-[10px] font-mono uppercase text-zinc-400">
                      DEPLOYMENT SPEED
                    </div>
                    <div className="text-sm font-heading font-bold dark:text-white text-zinc-900 mt-0.5">
                      {selectedService.deploymentTime || 'Immediate (24-48 hrs)'}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl dark:bg-[#111317] bg-[#E8E8E2]">
                    <div className="text-[10px] font-mono uppercase text-zinc-400">
                      VERIFICATION LEVEL
                    </div>
                    <div className="text-sm font-heading font-bold dark:text-white text-zinc-900 mt-0.5">
                      100% Police Verified & PSARA Licensed
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => {
                      const title = selectedService.title;
                      setSelectedService(null);
                      onSelectServiceForQuote(title);
                    }}
                    className="flex-1 px-6 py-3.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-[#D71920] hover:bg-[#B5141A] shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Request Service Deployment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-6 py-3.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider dark:text-zinc-300 text-zinc-700 dark:bg-white/5 bg-black/5 hover:bg-black/10 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

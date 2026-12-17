import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  Search,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  Building2,
  Factory,
  Home,
  Users,
  Hotel,
  Truck,
  GraduationCap,
  Sparkles,
  Shield,
  X,
  PhoneCall
} from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/industries';
import { IndustryItem } from '../types';
import { SafeImage } from '../components/ui/SafeImage';
import { Tilt3DCard } from '../components/cards/Tilt3DCard';

interface SectorsPageProps {
  onSelectIndustryForQuote: (industryName: string) => void;
}

type SectorCategory = 'all' | 'industrial' | 'commercial' | 'residential';

export const SectorsPage: React.FC<SectorsPageProps> = ({
  onSelectIndustryForQuote,
}) => {
  const [activeTab, setActiveTab] = useState<SectorCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<IndustryItem | null>(null);

  // Categorize industries
  const getCategory = (id: string): SectorCategory => {
    if (['industrial', 'logistics', 'retail'].includes(id)) return 'industrial';
    if (['corporate', 'healthcare', 'education'].includes(id)) return 'commercial';
    return 'residential'; // residential, hospitality, events, political
  };

  const filteredSectors = useMemo(() => {
    return INDUSTRIES_DATA.filter((sector) => {
      const matchesCategory =
        activeTab === 'all' ? true : getCategory(sector.id) === activeTab;
      const matchesSearch =
        searchQuery.trim() === '' ||
        sector.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sector.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sector.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sector.keyRisks.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase())) ||
        sector.solutions.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const getCategoryCount = (category: SectorCategory) => {
    if (category === 'all') return INDUSTRIES_DATA.length;
    return INDUSTRIES_DATA.filter((s) => getCategory(s.id) === category).length;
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
            SECTOR DEFENSE ARCHITECTURE
          </span>
        </div>

        {/* Hero Header */}
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              TARGET SECTORS & ENVIRONMENTS
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl dark:text-white text-zinc-950 tracking-tight uppercase leading-[0.95]">
            PROTECTION FOR EVERY <br />
            <span className="text-[#D71920]">PLACE THAT MATTERS.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base dark:text-zinc-400 text-zinc-600 leading-relaxed">
            Every operating environment has unique perimeter vulnerabilities, access friction, and risk profiles. Explore customized countermeasure architectures engineered by SON AGNI Security Services for all 10 specialized industry sectors.
          </p>

          {/* Quick Metrics Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono">
            <div className="flex items-center gap-2 dark:text-zinc-300 text-zinc-700">
              <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
              <span>10 Specialized Sectors</span>
            </div>
            <div className="flex items-center gap-2 dark:text-zinc-300 text-zinc-700">
              <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
              <span>Zero-Tolerance Incident SOP</span>
            </div>
            <div className="flex items-center gap-2 dark:text-zinc-300 text-zinc-700">
              <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
              <span>24/7 Field Supervisory Audits</span>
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
              All Sectors ({getCategoryCount('all')})
            </button>
            <button
              onClick={() => setActiveTab('industrial')}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'industrial'
                  ? 'bg-[#D71920] text-white shadow-md'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Industrial & Logistics ({getCategoryCount('industrial')})
            </button>
            <button
              onClick={() => setActiveTab('commercial')}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'commercial'
                  ? 'bg-[#D71920] text-white shadow-md'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Commercial & Healthcare ({getCategoryCount('commercial')})
            </button>
            <button
              onClick={() => setActiveTab('residential')}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                activeTab === 'residential'
                  ? 'bg-[#D71920] text-white shadow-md'
                  : 'dark:text-zinc-400 text-zinc-600 hover:text-[#D71920] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Residential & Events ({getCategoryCount('residential')})
            </button>
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px] sm:min-w-[300px]">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sectors, threats, risks..."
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
            Showing <strong className="text-[#D71920]">{filteredSectors.length}</strong> of {INDUSTRIES_DATA.length} specialized sectors
          </span>
          {searchQuery && (
            <span>Filtered by "{searchQuery}"</span>
          )}
        </div>

        {/* Sector Cards Grid */}
        {filteredSectors.length === 0 ? (
          <div className="text-center py-20 rounded-3xl dark:bg-[#111317] bg-[#E8E8E2] border dark:border-[#292B31] border-[#DCDCD6]">
            <Shield className="w-12 h-12 text-[#D71920] mx-auto mb-3 opacity-60" />
            <h3 className="font-heading font-bold text-lg dark:text-white text-zinc-900 uppercase">
              No Matching Sectors Found
            </h3>
            <p className="mt-1 text-xs dark:text-zinc-400 text-zinc-600 max-w-sm mx-auto">
              No sector matched "{searchQuery}". Try selecting another category or clear your search query.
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
            {filteredSectors.map((ind) => (
              <Tilt3DCard
                key={ind.id}
                maxTilt={4}
                className="h-full cursor-pointer"
                onClick={() => setSelectedSector(ind)}
              >
                <div className="relative rounded-3xl overflow-hidden bg-[#08090B] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-300 group cursor-pointer shadow-md min-h-[380px] h-full flex flex-col justify-end">
                  <SafeImage
                    src={ind.image}
                    alt={ind.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    overlayOpacity="heavy"
                  />

                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-2.5 py-1 rounded text-[9px] font-mono uppercase tracking-wider font-bold bg-[#08090B]/90 text-white border border-white/10 backdrop-blur-md">
                      SECTOR BLUEPRINT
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

                    {/* Threat tags preview */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {ind.keyRisks.slice(0, 2).map((risk, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-950/60 text-red-200 border border-red-500/20"
                        >
                          {risk}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-zinc-400">View threats & countermeasures</span>
                      <span className="font-semibold text-[#D71920] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        )}

        {/* Bottom Consultation Banner */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl dark:bg-[#111317] bg-[#E8E8E2] border dark:border-[#292B31] border-[#DCDCD6] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              MULTI-FACILITY DEPLOYMENTS
            </span>
            <h3 className="mt-2 font-heading font-extrabold text-2xl sm:text-3xl dark:text-white text-zinc-950 uppercase">
              Operating Across Multiple Facilities or Campuses?
            </h3>
            <p className="mt-2 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed">
              Our Varanasi operations command conducts comprehensive risk assessments for enterprise campuses, factory gates, hospital triage, and multi-deck malls with unified SLA governance.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={() => onSelectIndustryForQuote('Multi-Facility Risk Assessment')}
              className="px-6 py-3.5 rounded-xl text-xs font-heading font-bold uppercase tracking-wider text-white bg-[#D71920] hover:bg-[#B5141A] shadow-lg shadow-red-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>Schedule Site Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="tel:+919839000000"
              className="px-6 py-3.5 rounded-xl text-xs font-heading font-bold uppercase tracking-wider dark:text-white text-zinc-900 dark:bg-white/5 bg-black/5 hover:bg-black/10 dark:hover:bg-white/10 border dark:border-[#292B31] border-[#DCDCD6] transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#D71920]" />
              <span>Contact Operations Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sector Blueprint Detail Modal */}
      <AnimatePresence>
        {selectedSector && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSector(null)}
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
                  src={selectedSector.image}
                  alt={selectedSector.name}
                  className="w-full h-full object-cover"
                  overlayOpacity="heavy"
                />
                <button
                  onClick={() => setSelectedSector(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-[#D71920] transition-colors z-20"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6 z-10">
                  <span className="px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider font-bold bg-[#D71920] text-white">
                    SECTOR DEFENSE BLUEPRINT
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white uppercase mt-1">
                    {selectedSector.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold mb-2">
                    OPERATIONAL CONTEXT
                  </h4>
                  <p className="text-sm dark:text-zinc-300 text-zinc-700 leading-relaxed">
                    {selectedSector.description}
                  </p>
                </div>

                {/* Key Risks & Solutions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t dark:border-[#292B31] border-zinc-200">
                  <div className="p-4 rounded-xl dark:bg-[#111317] bg-[#E8E8E2]">
                    <div className="text-[10px] font-mono uppercase text-[#D71920] font-bold flex items-center gap-1.5 mb-2">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>IDENTIFIED SECTOR RISKS</span>
                    </div>
                    <ul className="space-y-1.5 text-xs dark:text-zinc-300 text-zinc-700">
                      {selectedSector.keyRisks.map((risk, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-[#D71920] mt-0.5">•</span>
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl dark:bg-[#111317] bg-[#E8E8E2]">
                    <div className="text-[10px] font-mono uppercase text-green-500 font-bold flex items-center gap-1.5 mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>ENGINEERED COUNTERMEASURES</span>
                    </div>
                    <ul className="space-y-1.5 text-xs dark:text-zinc-300 text-zinc-700">
                      {selectedSector.solutions.map((sol, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => {
                      const name = selectedSector.name;
                      setSelectedSector(null);
                      onSelectIndustryForQuote(name);
                    }}
                    className="flex-1 px-6 py-3.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-[#D71920] hover:bg-[#B5141A] shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Deploy Security for This Sector</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedSector(null)}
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

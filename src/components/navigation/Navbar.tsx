import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  PhoneCall,
  ShieldCheck,
  ArrowRight,
  Shield,
  Crosshair,
  Factory,
  Building2,
  Home,
  Users,
  Camera,
  Activity,
  ShoppingBag,
  Truck,
  GraduationCap,
  Hotel,
  Target
} from 'lucide-react';
import { SonAgniLogo } from '../ui/SonAgniLogo';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useTheme } from '../../hooks/useTheme';
import { COMPANY_INFO } from '../../data/company';

interface NavbarProps {
  onOpenQuoteModal?: (preselectedService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isSubPage = location.pathname !== '/';

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'services' | 'about' | 'industries' | null>(null);

  // Mobile collapsibles
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [mobileAboutExpanded, setMobileAboutExpanded] = useState(false);
  const [mobileIndustriesExpanded, setMobileIndustriesExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const serviceDropdownItems = [
    { name: "Manned Guarding", href: "#services", icon: ShieldCheck, desc: "Static security & access logging" },
    { name: "Armed Security", href: "#services", icon: Crosshair, desc: "Licensed firearm officers" },
    { name: "Industrial Security", href: "#services", icon: Factory, desc: "Plant gates & weighbridge control" },
    { name: "Corporate Security", href: "#services", icon: Building2, desc: "Lobby reception & turnstiles" },
    { name: "Residential Security", href: "#services", icon: Home, desc: "Boom barriers & night patrols" },
    { name: "Event Security", href: "#services", icon: Users, desc: "Crowd cordons & baggage screening" },
    { name: "VIP Protection", href: "#services", icon: Shield, desc: "Close executive protection" },
    { name: "Electronic CCTV", href: "#services", icon: Camera, desc: "Command center surveillance" },
  ];

  const aboutDropdownItems = [
    {
      name: "About SON AGNI",
      href: "#about",
      icon: Shield,
      desc: "Our heritage, Varanasi headquarters & Agni philosophy",
    },
    {
      name: "Mission & Vision",
      href: "#about",
      icon: Target,
      desc: "Strategic goals, core values & ethical security standards",
    },
    {
      name: "Why SON AGNI",
      href: "#why-son-agni",
      icon: ShieldCheck,
      desc: "Vetted guards, 24/7 field patrols & structured deployment",
    },
  ];

  const industryDropdownItems = [
    { name: "Healthcare", href: "#industries", icon: Activity, desc: "Emergency casualty triage" },
    { name: "Residential", href: "#industries", icon: Home, desc: "Apartments & gated townships" },
    { name: "Industrial", href: "#industries", icon: Factory, desc: "Plants & manufacturing" },
    { name: "Corporate", href: "#industries", icon: Building2, desc: "IT parks & corporate towers" },
    { name: "Retail & Malls", href: "#industries", icon: ShoppingBag, desc: "Loss prevention & crowd safety" },
    { name: "Education", href: "#industries", icon: GraduationCap, desc: "Campuses & safe school gates" },
    { name: "Hospitality", href: "#industries", icon: Hotel, desc: "Hotels & banquet spaces" },
    { name: "Logistics", href: "#industries", icon: Truck, desc: "Warehouses & container yards" },
  ];

  const scrollToSection = (id: string) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${id}`);
      return;
    }
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuoteClick = () => {
    setMobileMenuOpen(false);
    if (onOpenQuoteModal) {
      onOpenQuoteModal();
    } else {
      scrollToSection('#quote');
    }
  };

  const getNavLinkClass = (isActive: boolean) => {
    if (isActive) {
      return 'text-[#D71920] bg-red-500/15';
    }
    if (!isScrolled && !isSubPage) {
      return 'text-zinc-200 hover:text-white hover:bg-[#FAF9F5]/10';
    }
    return isDark
      ? 'dark:text-zinc-300 text-zinc-600 hover:text-white hover:bg-[#FAF9F5]/5'
      : 'text-zinc-700 hover:text-zinc-950 hover:bg-[#E5E5DF]';
  };

  return (
    <>
      {/* Main Transparent Seamless Header (Fixed over Hero, Blurs on Scroll or Subpages) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || isSubPage
            ? 'dark:bg-[#08090B]/90 bg-[#F4F4F2]/90 backdrop-blur-md border-b dark:border-[#292B31] border-[#DCDCD6]/80 shadow-md py-3'
            : 'bg-transparent border-b border-transparent shadow-none py-4 lg:py-5'
        }`}
      >
        <div className="w-full px-6 sm:px-12 lg:px-[100px]">
          <div className="flex items-center justify-between">
            {/* Logo - White over hero when unscrolled, theme-adaptive on scroll / subpages */}
            <Link to="/" className="focus:outline-none">
              <SonAgniLogo size="md" lightMode={isScrolled || isSubPage ? !isDark : false} />
            </Link>

            {/* Desktop Navigation Links (Services, About, Industries, Branches, Blog, Contact) */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
              {/* 1. Services */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('services')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => scrollToSection('#services')}
                  className={`flex items-center gap-1 px-3 py-1 text-xs font-medium tracking-normal rounded-full transition-all duration-200 ${getNavLinkClass(
                    activeDropdown === 'services'
                  )}`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      activeDropdown === 'services'
                        ? 'rotate-180 text-[#D71920]'
                        : !isScrolled
                        ? 'text-zinc-300'
                        : 'opacity-60'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 w-[520px] pt-2.5 z-50"
                    >
                      <div className="dark:bg-[#111317]/95 bg-[#FAF9F5]/95 border dark:border-[#292B31] border-[#DCDCD6]/90 rounded-2xl p-4 shadow-2xl backdrop-blur-2xl">
                        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b dark:border-[#292B31] border-[#DCDCD6] px-2">
                          <span className="text-xs font-semibold text-[#D71920] tracking-tight">
                            Operational modules
                          </span>
                          <span className="text-[11px] dark:text-zinc-400 text-zinc-500 font-medium">18 Guarding services</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {serviceDropdownItems.map((item) => {
                            const IconComponent = item.icon;
                            return (
                              <button
                                key={item.name}
                                onClick={() => scrollToSection(item.href)}
                                className="flex items-start gap-2.5 p-2 rounded-xl text-left dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF] transition-colors group/item"
                              >
                                <div className="w-7 h-7 rounded-lg dark:bg-[#191C22] bg-zinc-100 border dark:border-[#292B31] border-zinc-300 flex items-center justify-center text-[#D71920] group-hover/item:bg-[#D71920] group-hover/item:text-white transition-colors flex-shrink-0">
                                  <IconComponent className="w-3.5 h-3.5" />
                                </div>
                                <div>
                                  <div className="text-xs font-semibold dark:text-white text-zinc-900 group-hover/item:text-[#D71920] transition-colors leading-tight">
                                    {item.name}
                                  </div>
                                  <div className="text-[10px] dark:text-zinc-400 text-zinc-500 line-clamp-1 mt-0.5">
                                    {item.desc}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 2. About */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('about')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => scrollToSection('#about')}
                  className={`flex items-center gap-1 px-3 py-1 text-xs font-medium tracking-normal rounded-full transition-all duration-200 ${getNavLinkClass(
                    activeDropdown === 'about'
                  )}`}
                >
                  <span>About</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      activeDropdown === 'about'
                        ? 'rotate-180 text-[#D71920]'
                        : !isScrolled
                        ? 'text-zinc-300'
                        : 'opacity-60'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === 'about' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 w-[350px] pt-2.5 z-50"
                    >
                      <div className="dark:bg-[#111317]/95 bg-[#FAF9F5]/95 border dark:border-[#292B31] border-[#DCDCD6]/90 rounded-2xl p-3 shadow-2xl backdrop-blur-2xl">
                        <div className="flex items-center justify-between pb-2 mb-2 border-b dark:border-[#292B31] border-[#DCDCD6] px-2">
                          <span className="text-xs font-semibold text-[#D71920] tracking-tight">
                            Company overview
                          </span>
                          <span className="text-[11px] dark:text-zinc-400 text-zinc-500 font-medium">Varanasi, UP</span>
                        </div>
                        <div className="space-y-1">
                          {aboutDropdownItems.map((item) => {
                            const IconComponent = item.icon;
                            return (
                              <button
                                key={item.name}
                                onClick={() => scrollToSection(item.href)}
                                className="w-full flex items-start gap-3 p-2.5 rounded-xl text-left dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF] transition-colors group/item"
                              >
                                <div className="w-8 h-8 rounded-lg dark:bg-[#191C22] bg-zinc-100 border dark:border-[#292B31] border-zinc-300 flex items-center justify-center text-[#D71920] group-hover/item:bg-[#D71920] group-hover/item:text-white transition-colors flex-shrink-0">
                                  <IconComponent className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="text-xs font-semibold dark:text-white text-zinc-900 group-hover/item:text-[#D71920] transition-colors leading-tight">
                                    {item.name}
                                  </div>
                                  <div className="text-[10px] dark:text-zinc-400 text-zinc-500 line-clamp-1 mt-0.5">
                                    {item.desc}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3. Industries */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('industries')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => scrollToSection('#industries')}
                  className={`flex items-center gap-1 px-3 py-1 text-xs font-medium tracking-normal rounded-full transition-all duration-200 ${getNavLinkClass(
                    activeDropdown === 'industries'
                  )}`}
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      activeDropdown === 'industries'
                        ? 'rotate-180 text-[#D71920]'
                        : !isScrolled
                        ? 'text-zinc-300'
                        : 'opacity-60'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === 'industries' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 w-[520px] pt-2.5 z-50"
                    >
                      <div className="dark:bg-[#111317]/95 bg-[#FAF9F5]/95 border dark:border-[#292B31] border-[#DCDCD6]/90 rounded-2xl p-4 shadow-2xl backdrop-blur-2xl">
                        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b dark:border-[#292B31] border-[#DCDCD6] px-2">
                          <span className="text-xs font-semibold text-[#D71920] tracking-tight">
                            Protected sectors
                          </span>
                          <span className="text-[11px] dark:text-zinc-400 text-zinc-500 font-medium">Industry SOPs</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {industryDropdownItems.map((item) => {
                            const IconComponent = item.icon;
                            return (
                              <button
                                key={item.name}
                                onClick={() => scrollToSection(item.href)}
                                className="flex items-start gap-2.5 p-2 rounded-xl text-left dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF] transition-colors group/item"
                              >
                                <div className="w-7 h-7 rounded-lg dark:bg-[#191C22] bg-zinc-100 border dark:border-[#292B31] border-zinc-300 flex items-center justify-center text-[#D71920] group-hover/item:bg-[#D71920] group-hover/item:text-white transition-colors flex-shrink-0">
                                  <IconComponent className="w-3.5 h-3.5" />
                                </div>
                                <div>
                                  <div className="text-xs font-semibold dark:text-white text-zinc-900 group-hover/item:text-[#D71920] transition-colors leading-tight">
                                    {item.name}
                                  </div>
                                  <div className="text-[10px] dark:text-zinc-400 text-zinc-500 line-clamp-1 mt-0.5">
                                    {item.desc}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 4. Branches */}
              <button
                onClick={() => scrollToSection('#branches')}
                className={`px-3 py-1 text-xs font-medium tracking-normal rounded-full transition-all duration-200 ${getNavLinkClass(
                  false
                )}`}
              >
                Branches
              </button>

              {/* 5. Blog */}
              <button
                onClick={() => scrollToSection('#blog')}
                className={`px-3 py-1 text-xs font-medium tracking-normal rounded-full transition-all duration-200 ${getNavLinkClass(
                  false
                )}`}
              >
                Blog
              </button>

              {/* 6. Contact */}
              <button
                onClick={() => scrollToSection('#contact')}
                className={`px-3 py-1 text-xs font-medium tracking-normal rounded-full transition-all duration-200 ${getNavLinkClass(
                  false
                )}`}
              >
                Contact
              </button>
            </nav>

            {/* Actions: Theme Toggle & Primary CTA (iOS Style Clean Running Letters) */}
            <div className="hidden lg:flex items-center gap-2.5">
              <ThemeToggle isScrolled={isScrolled || isSubPage} />

              <button
                onClick={handleQuoteClick}
                className="relative inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-normal text-white bg-gradient-to-r from-[#D71920] to-[#B5141A] shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>Get a Quote</span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
                <div className="absolute inset-0 bg-[#FAF9F5]/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle isScrolled={isScrolled || isSubPage} />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-xl focus:outline-none transition-colors ${
                  !isScrolled && !isSubPage
                    ? 'bg-[#FAF9F5]/10 border border-white/20 text-white'
                    : 'dark:bg-[#111317] bg-zinc-100 border dark:border-[#292B31] border-[#DCDCD6] dark:text-white text-zinc-900'
                }`}
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm dark:bg-[#08090B] bg-[#FAF9F5] border-l dark:border-[#292B31] border-[#DCDCD6] z-50 flex flex-col p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between pb-5 border-b dark:border-[#292B31] border-[#DCDCD6]">
                <SonAgniLogo size="sm" lightMode={!isDark} />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl dark:bg-[#111317] bg-zinc-100 border dark:border-[#292B31] border-[#DCDCD6] dark:text-zinc-400 text-zinc-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col space-y-1 py-4 flex-1">
                {/* 1. Services Collapsible */}
                <div>
                  <button
                    onClick={() => setMobileServicesExpanded(!mobileServicesExpanded)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold dark:text-zinc-300 text-zinc-700 dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF]"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileServicesExpanded ? 'rotate-180 text-[#D71920]' : ''
                      }`}
                    />
                  </button>
                  {mobileServicesExpanded && (
                    <div className="pl-4 pr-2 py-1 space-y-1 dark:bg-[#111317]/50 bg-[#EBEBE6] rounded-xl my-1 border dark:border-[#292B31] border-[#DCDCD6]">
                      {serviceDropdownItems.map((item) => (
                        <button
                          key={item.name}
                          onClick={() => scrollToSection(item.href)}
                          className="w-full text-left py-1.5 text-xs dark:text-zinc-400 text-zinc-600 hover:text-[#D71920]"
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2. About Collapsible */}
                <div>
                  <button
                    onClick={() => setMobileAboutExpanded(!mobileAboutExpanded)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold dark:text-zinc-300 text-zinc-700 dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF]"
                  >
                    <span>About</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileAboutExpanded ? 'rotate-180 text-[#D71920]' : ''
                      }`}
                    />
                  </button>
                  {mobileAboutExpanded && (
                    <div className="pl-4 pr-2 py-1 space-y-1 dark:bg-[#111317]/50 bg-[#EBEBE6] rounded-xl my-1 border dark:border-[#292B31] border-[#DCDCD6]">
                      {aboutDropdownItems.map((item) => (
                        <button
                          key={item.name}
                          onClick={() => scrollToSection(item.href)}
                          className="w-full text-left py-1.5 text-xs dark:text-zinc-400 text-zinc-600 hover:text-[#D71920]"
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Industries Collapsible */}
                <div>
                  <button
                    onClick={() => setMobileIndustriesExpanded(!mobileIndustriesExpanded)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold dark:text-zinc-300 text-zinc-700 dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF]"
                  >
                    <span>Industries</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileIndustriesExpanded ? 'rotate-180 text-[#D71920]' : ''
                      }`}
                    />
                  </button>
                  {mobileIndustriesExpanded && (
                    <div className="pl-4 pr-2 py-1 space-y-1 dark:bg-[#111317]/50 bg-[#EBEBE6] rounded-xl my-1 border dark:border-[#292B31] border-[#DCDCD6]">
                      {industryDropdownItems.map((item) => (
                        <button
                          key={item.name}
                          onClick={() => scrollToSection(item.href)}
                          className="w-full text-left py-1.5 text-xs dark:text-zinc-400 text-zinc-600 hover:text-[#D71920]"
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* 4. Branches */}
                <button
                  onClick={() => scrollToSection('#branches')}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-semibold dark:text-zinc-300 text-zinc-700 dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF]"
                >
                  Branches
                </button>

                {/* 5. Blog */}
                <button
                  onClick={() => scrollToSection('#blog')}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-semibold dark:text-zinc-300 text-zinc-700 dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF]"
                >
                  Blog
                </button>

                {/* 6. Contact */}
                <button
                  onClick={() => scrollToSection('#contact')}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-semibold dark:text-zinc-300 text-zinc-700 dark:hover:bg-[#FAF9F5]/5 hover:bg-[#E5E5DF]"
                >
                  Contact
                </button>
              </div>

              {/* Mobile Drawer Bottom Action (iOS Style) */}
              <div className="pt-4 border-t dark:border-[#292B31] border-[#DCDCD6] space-y-2.5">
                <button
                  onClick={handleQuoteClick}
                  className="w-full py-3 rounded-xl font-semibold text-[13.5px] tracking-tight text-white bg-gradient-to-r from-[#D71920] to-[#B5141A] shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                  className="w-full py-2.5 rounded-xl font-medium text-[13px] tracking-tight dark:text-zinc-200 text-zinc-700 dark:bg-[#111317] bg-zinc-100 border dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#D71920]" />
                  <span>Call 24/7 Helpline</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

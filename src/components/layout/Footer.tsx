import React, { useState } from 'react';
import { ArrowUp, Phone, Mail, MapPin, X } from 'lucide-react';
import { SonAgniLogo } from '../ui/SonAgniLogo';
import { useTheme } from '../../hooks/useTheme';
import { COMPANY_INFO } from '../../data/company';

export const Footer: React.FC = () => {
  const { isDark } = useTheme();
  const [legalModalContent, setLegalModalContent] = useState<'privacy' | 'terms' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const servicesList = [
    "Manned Guarding",
    "Armed Security",
    "Industrial Defense",
    "Corporate Security",
    "Hospital Triage",
    "Retail & Mall Patrol",
    "Event Crowd Control",
    "CCTV Video Command",
  ];

  const industriesList = [
    "Industrial Plants",
    "Hospitals & Healthcare",
    "Corporate IT Parks",
    "Residential Societies",
    "Malls & Retail Hubs",
    "Hotels & Hospitality",
    "Educational Campuses",
    "Logistics Warehouses",
  ];

  return (
    <>
      <footer className="relative dark:bg-[#08090B] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
        {/* Statement Banner */}
        <div className="border-b dark:border-[#292B31] border-[#DCDCD6] py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#D71920] font-bold block mb-1">
                  THE VIGILANCE STANDARD
                </span>
                <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl dark:text-white text-zinc-900 tracking-tight uppercase">
                  SON AGNI.<br />
                  <span className="text-[#D71920]">SECURITY</span> WITH PURPOSE.
                </h2>
              </div>

              <button
                onClick={scrollToTop}
                className="self-start md:self-auto flex items-center gap-2 px-4 py-2.5 rounded-full dark:bg-[#111317] bg-[#DCDCD6] border dark:border-[#292B31] border-zinc-300 text-xs font-heading font-bold dark:text-white text-zinc-900 hover:text-[#D71920] transition-colors group"
              >
                <span>TOP</span>
                <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {/* Brand */}
              <div className="lg:col-span-2 space-y-3">
                <SonAgniLogo size="md" lightMode={!isDark} />
                <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed max-w-sm">
                  {COMPANY_INFO.name} is a licensed private security company in Varanasi, Uttar Pradesh. Providing disciplined manned guarding, armed personnel, and tailored facility defense.
                </p>

                <div className="pt-2 space-y-1.5 text-xs font-mono dark:text-zinc-300 text-zinc-700">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#D71920] shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.headquarters.shortAddress}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#D71920]" />
                    <a href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`} className="hover:text-[#D71920]">
                      {COMPANY_INFO.contact.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#D71920]" />
                    <a href={`mailto:${COMPANY_INFO.contact.email}`} className="hover:text-[#D71920]">
                      {COMPANY_INFO.contact.email}
                    </a>
                  </div>
                  <div className="pt-1 text-[10px] dark:text-zinc-400 text-zinc-600 space-y-0.5">
                    <div>CIN: {COMPANY_INFO.legal.cin}</div>
                    <div>GSTIN: {COMPANY_INFO.legal.gstin}</div>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div>
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider dark:text-white text-zinc-900 mb-3">
                  Services
                </h4>
                <ul className="space-y-1.5 text-xs dark:text-zinc-400 text-zinc-600">
                  {servicesList.map((item) => (
                    <li key={item}>
                      <a href="#services" className="hover:text-[#D71920] transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Industries */}
              <div>
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider dark:text-white text-zinc-900 mb-3">
                  Sectors
                </h4>
                <ul className="space-y-1.5 text-xs dark:text-zinc-400 text-zinc-600">
                  {industriesList.map((item) => (
                    <li key={item}>
                      <a href="#industries" className="hover:text-[#D71920] transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick links */}
              <div>
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider dark:text-white text-zinc-900 mb-3">
                  Governance
                </h4>
                <ul className="space-y-1.5 text-xs dark:text-zinc-400 text-zinc-600">
                  <li><a href="#about" className="hover:text-[#D71920]">About</a></li>
                  <li><a href="#compliance" className="hover:text-[#D71920]">PSARA Compliance</a></li>
                  <li><a href="#careers" className="hover:text-[#D71920]">Careers</a></li>
                  <li><a href="#contact" className="hover:text-[#D71920]">Contact</a></li>
                  <li>
                    <button
                      onClick={() => setLegalModalContent('privacy')}
                      className="hover:text-[#D71920] text-left"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setLegalModalContent('terms')}
                      className="hover:text-[#D71920] text-left"
                    >
                      Statutory Terms
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t dark:border-[#292B31] border-[#DCDCD6] py-6 pb-24 sm:pb-6 dark:bg-[#040506] bg-[#E2E2DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs dark:text-zinc-500 text-zinc-500">
            <div>
              © {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.
            </div>
            <div className="flex items-center gap-4 text-[10px] font-mono">
              <span>PSARA ALIGNED</span>
              <span>•</span>
              <span>MINIMUM WAGES COMPLIANT</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      {legalModalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setLegalModalContent(null)}
          />
          <div className="relative w-full max-w-lg dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#DCDCD6] rounded-3xl p-6 z-10 shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b dark:border-[#292B31] border-[#DCDCD6] mb-4">
              <h3 className="font-heading font-bold text-lg dark:text-white text-zinc-900">
                {legalModalContent === 'privacy' ? 'Privacy Policy' : 'Statutory Terms'}
              </h3>
              <button
                onClick={() => setLegalModalContent(null)}
                className="p-1.5 rounded-lg dark:bg-[#111317] bg-[#DCDCD6] border dark:border-[#292B31] border-[#DCDCD6] dark:text-zinc-400 text-zinc-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs dark:text-zinc-300 text-zinc-600 leading-relaxed space-y-3 font-normal">
              {legalModalContent === 'privacy' ? (
                <>
                  <p><strong>1. Confidentiality:</strong> Facility specifications and security survey blueprints are treated as corporate trade secrets under non-disclosure protocols.</p>
                  <p><strong>2. Candidate Data:</strong> Personnel recruitment dossiers undergo verification strictly under Section 10 of PSARA 2005.</p>
                </>
              ) : (
                <>
                  <p><strong>1. Corporate Incorporation:</strong> {COMPANY_INFO.name} is incorporated under the {COMPANY_INFO.legal.incorporationAct} on {COMPANY_INFO.legal.incorporationDate} (CIN: {COMPANY_INFO.legal.cin} | PAN: {COMPANY_INFO.legal.pan} | TAN: {COMPANY_INFO.legal.tan}).</p>
                  <p><strong>2. GST Registration:</strong> Registered Regular Taxpayer under Uttar Pradesh GST Act, 2017 (GSTIN: {COMPANY_INFO.legal.gstin}, Jurisdiction: {COMPANY_INFO.legal.gstJurisdiction}, Valid from {COMPANY_INFO.legal.gstValidityFrom}).</p>
                  <p><strong>3. Registered Office:</strong> {COMPANY_INFO.headquarters.address}</p>
                  <p><strong>4. PSARA & Labour Standards:</strong> Deployments are governed by licenses under the Private Security Agencies (Regulation) Act, 2005 and incorporate statutory EPF, ESIC, and state minimum wage mandates.</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

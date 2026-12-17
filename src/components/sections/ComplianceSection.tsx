import React from 'react';
import { FileCheck2, Scale, AlertCircle, ArrowRight, Building2, Users } from 'lucide-react';
import { COMPLIANCE_FRAMEWORK } from '../../data/compliance';
import { COMPANY_INFO } from '../../data/company';

interface ComplianceSectionProps {
  onRequestCompliance: () => void;
}

export const ComplianceSection: React.FC<ComplianceSectionProps> = ({
  onRequestCompliance,
}) => {
  return (
    <section id="compliance" className="relative py-20 lg:py-28 dark:bg-[#08090B] bg-[#F4F4F2] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-[#D71920]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
                LEGAL & STATUTORY INTEGRITY
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
              RESPONSIBILITY IS <br />
              <span className="text-[#D71920]">NON-NEGOTIABLE.</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
              Operating strictly under the Private Security Agencies (Regulation) Act, 2005 (PSARA) and statutory labour welfare enactments.
            </p>
          </div>

          <div className="mt-5 lg:mt-0">
            <button
              onClick={onRequestCompliance}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md hover:scale-[1.02] transition-transform"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>REQUEST COMPLIANCE DOSSIER</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {COMPLIANCE_FRAMEWORK.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-200 flex flex-col justify-between group shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider font-bold border ${
                      item.status === 'Verified'
                        ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                        : item.status === 'Strict Protocol'
                        ? 'bg-[#D71920]/10 text-red-500 border-red-500/30'
                        : 'dark:bg-zinc-800 bg-zinc-100 dark:text-zinc-300 text-zinc-700 border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    {item.status}
                  </span>
                  <Scale className="w-3.5 h-3.5 dark:text-zinc-500 text-zinc-400 group-hover:text-[#D71920] transition-colors" />
                </div>

                <div className="text-[10px] font-mono dark:text-zinc-400 text-zinc-500 uppercase tracking-wider font-semibold mb-0.5">
                  {item.framework}
                </div>

                <h3 className="font-heading font-bold text-base dark:text-white text-zinc-900 group-hover:text-[#D71920] transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs dark:text-zinc-300 text-zinc-600 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t dark:border-[#292B31] border-zinc-100 text-[11px] dark:text-zinc-400 text-zinc-500">
                {item.details}
              </div>
            </div>
          ))}
        </div>

        {/* Corporate & Tax Registration Credentials (MCA & GST) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 p-5 sm:p-6 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b dark:border-[#292B31] border-[#DCDCD6]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#D71920]/10 flex items-center justify-center text-[#D71920]">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#D71920] font-bold">
                    MCA & GST REGISTERED ENTITY
                  </div>
                  <h3 className="font-heading font-bold text-sm sm:text-base dark:text-white text-zinc-900">
                    {COMPANY_INFO.name}
                  </h3>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 shrink-0">
                Active & Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">
                  CIN (Ministry of Corporate Affairs)
                </div>
                <div className="font-mono font-bold dark:text-white text-zinc-900 mt-0.5 select-all">
                  {COMPANY_INFO.legal.cin}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">
                  GSTIN (Regular • {COMPANY_INFO.legal.gstJurisdiction})
                </div>
                <div className="font-mono font-bold dark:text-white text-zinc-900 mt-0.5 select-all">
                  {COMPANY_INFO.legal.gstin}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">
                  Date of Incorporation
                </div>
                <div className="font-mono font-bold dark:text-white text-zinc-900 mt-0.5">
                  {COMPANY_INFO.legal.incorporationDate}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">
                  Permanent Account Number (PAN)
                </div>
                <div className="font-mono font-bold dark:text-white text-zinc-900 mt-0.5 select-all">
                  {COMPANY_INFO.legal.pan}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">
                  TAN
                </div>
                <div className="font-mono font-bold dark:text-white text-zinc-900 mt-0.5 select-all">
                  {COMPANY_INFO.legal.tan}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">
                  Registered Office
                </div>
                <div className="dark:text-zinc-300 text-zinc-700 font-medium mt-0.5 leading-snug">
                  {COMPANY_INFO.headquarters.shortAddress}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4 pb-3 border-b dark:border-[#292B31] border-[#DCDCD6]">
                <div className="w-8 h-8 rounded-lg bg-[#D71920]/10 flex items-center justify-center text-[#D71920]">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#D71920] font-bold">
                    KEY MANAGERIAL PERSONS
                  </div>
                  <h3 className="font-heading font-bold text-sm sm:text-base dark:text-white text-zinc-900">
                    Board of Directors
                  </h3>
                </div>
              </div>

              <div className="space-y-3">
                {COMPANY_INFO.legal.directors.map((director) => (
                  <div
                    key={director.name}
                    className="p-3 rounded-xl dark:bg-[#08090B] bg-white border dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-between"
                  >
                    <div>
                      <div className="font-heading font-bold text-xs sm:text-sm dark:text-white text-zinc-900">
                        {director.name}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5">
                        {director.designation} • {director.state}
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase font-bold bg-[#D71920]/10 text-[#D71920] border border-[#D71920]/20">
                      Director
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="mt-8 p-4 rounded-xl dark:bg-[#111317]/60 bg-zinc-100 border dark:border-[#292B31] border-[#DCDCD6] flex items-start gap-3 text-xs dark:text-zinc-400 text-zinc-600">
          <AlertCircle className="w-4 h-4 text-[#D71920] flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Statutory documents including PSARA registration status, ESIC challans, EPF verification books, and sample site post orders are available for corporate procurement audits upon direct request.
          </p>
        </div>
      </div>
    </section>
  );
};

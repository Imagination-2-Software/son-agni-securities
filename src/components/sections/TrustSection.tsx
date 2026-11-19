import React from 'react';
import { FileText, UserCheck, ShieldAlert, Radio } from 'lucide-react';
import { TRUST_STATEMENTS } from '../../data/company';

export const TrustSection: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    psara: FileText,
    verification: UserCheck,
    deployment: ShieldAlert,
    command: Radio,
  };

  // Duplicate 4 sets so it loops seamlessly from 0% to -50% without gaps across any screen size
  const marqueeItems = [
    ...TRUST_STATEMENTS,
    ...TRUST_STATEMENTS,
    ...TRUST_STATEMENTS,
    ...TRUST_STATEMENTS,
  ];

  return (
    <section
      id="trust"
      aria-label="Core Trust and Operational Standards"
      className="relative z-20 -mt-1 dark:bg-[#0E1013] bg-[#FAF9F5] border-y dark:border-[#292B31] border-[#DCDCD6] py-5 sm:py-6 overflow-hidden select-none transition-colors group"
    >
      {/* Subtle edge fade gradient masks */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r dark:from-[#0E1013] from-[#FAF9F5] to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l dark:from-[#0E1013] from-[#FAF9F5] to-transparent z-10"
        aria-hidden="true"
      />

      {/* Non-stop Right-to-Left Smooth Marquee Track (Pauses on Hover / Touch) */}
      <div className="marquee-ticker flex items-center gap-4 sm:gap-6 py-1">
        {marqueeItems.map((item, index) => {
          const Icon = iconMap[item.id] || FileText;

          return (
            <div
              key={`${item.id}-${index}`}
              className="w-[280px] sm:w-[320px] md:w-[350px] shrink-0 p-4 sm:p-5 rounded-2xl dark:bg-[#15181E] bg-white border dark:border-[#24272E] border-[#DCDCD6] hover:border-[#D71920]/60 dark:hover:border-[#D71920]/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-200 cursor-pointer group/card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-7 h-7 rounded-lg dark:bg-[#1F232B] bg-[#ECECE8] border dark:border-[#2C303B] border-[#D2D2CA] flex items-center justify-center text-[#D71920] group-hover/card:scale-105 transition-transform">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D71920] font-bold">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-sm sm:text-base dark:text-white text-zinc-900 tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs dark:text-zinc-400 text-zinc-600 leading-snug line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

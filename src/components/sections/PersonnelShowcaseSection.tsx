import React from 'react';
import { Award, Shield, CheckCircle2 } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { SafeImage } from '../ui/SafeImage';
import { Tilt3DCard } from '../cards/Tilt3DCard';

export const PersonnelShowcaseSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-28 dark:bg-[#111317] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              SECURITY PERSONNEL
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
            THE PEOPLE BEHIND <br />
            <span className="text-[#D71920]">THE PROTECTION.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
            Trained under the PSARA Act curriculum with verified police antecedents, immaculate turnout, and disciplined alertness.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ASSETS.personnel.map((person) => (
            <Tilt3DCard key={person.id} maxTilt={5} className="h-full">
              <div className="h-full flex flex-col justify-between rounded-2xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-200 overflow-hidden group shadow-sm">
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden w-full dark:bg-[#191C22] bg-zinc-200">
                  <SafeImage
                    src={person.image}
                    alt={person.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    overlayOpacity="medium"
                  />

                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider font-bold dark:bg-[#08090B]/90 bg-[#FAF9F5]/95 dark:text-white text-zinc-900 border dark:border-[#292B31] border-[#DCDCD6]">
                      {person.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl dark:bg-[#08090B]/90 bg-[#FAF9F5]/95 border dark:border-[#292B31] border-[#DCDCD6] backdrop-blur-md z-10">
                    <div className="text-[9px] font-mono uppercase text-[#D71920] font-bold">
                      {person.designation}
                    </div>
                    <div className="font-heading font-bold text-sm dark:text-white text-zinc-900 mt-0.5">
                      {person.title}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-snug mb-3 line-clamp-2">
                    {person.description}
                  </p>

                  <div className="pt-2.5 border-t dark:border-[#292B31] border-[#DCDCD6] space-y-1">
                    {person.trainingSpecs.slice(0, 2).map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-1.5 text-[11px] dark:text-zinc-300 text-zinc-700">
                        <CheckCircle2 className="w-3 h-3 text-[#D71920] flex-shrink-0" />
                        <span className="line-clamp-1">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* Training Banner */}
        <div className="mt-10 p-5 rounded-2xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#D71920]/10 flex items-center justify-center text-[#D71920] flex-shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-xs uppercase tracking-wider dark:text-white text-zinc-900">
                PSARA-Prescribed Curriculum Standards
              </h4>
              <p className="text-xs dark:text-zinc-400 text-zinc-600">
                Trained in physical drill, fire response, emergency de-escalation, and gate protocols.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg dark:bg-[#111317] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] text-xs font-mono dark:text-zinc-300 text-zinc-700 flex-shrink-0 shadow-sm">
            <Shield className="w-3.5 h-3.5 text-[#D71920]" />
            <span>100% Antecedent Screened</span>
          </div>
        </div>
      </div>
    </section>
  );
};

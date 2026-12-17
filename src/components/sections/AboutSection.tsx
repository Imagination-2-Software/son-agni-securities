import React from 'react';
import { Target, Compass, ArrowRight, Check, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { ASSETS } from '../../data/assets';
import { SafeImage } from '../ui/SafeImage';
import { Tilt3DCard } from '../cards/Tilt3DCard';

interface AboutSectionProps {
  onLearnMoreServices: () => void;
  onRequestAssessment: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onLearnMoreServices,
  onRequestAssessment,
}) => {
  return (
    <section id="about" className="relative py-16 lg:py-24 dark:bg-[#08090B] bg-[#F4F4F2] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-[2px] bg-[#D71920]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
                ABOUT SON AGNI
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight leading-tight uppercase">
              BECAUSE WHAT YOU <br />
              <span className="text-[#D71920]">PROTECT MATTERS.</span>
            </h2>

            {/* Short Introduction */}
            <p className="mt-4 text-sm sm:text-base dark:text-zinc-300 text-zinc-700 leading-relaxed">
              {COMPANY_INFO.name} is an incorporated private security firm based in Varanasi, Uttar Pradesh (CIN: {COMPANY_INFO.legal.cin}). Rooted in the Sanskrit principle of <strong className="text-[#D71920]">Agni</strong>—the flame of unwavering alertness—we deploy vetted personnel backed by active day and night field supervision.
            </p>

            {/* Mission & Vision Bento Cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-sm">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-lg bg-[#D71920]/10 flex items-center justify-center text-[#D71920]">
                    <Target className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="font-heading font-bold text-xs dark:text-white text-zinc-900 uppercase tracking-wider">
                    Our Mission
                  </h4>
                </div>
                <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                  {COMPANY_INFO.mission}
                </p>
              </div>

              <div className="p-4 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-sm">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-lg bg-[#D71920]/10 flex items-center justify-center text-[#D71920]">
                    <Compass className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="font-heading font-bold text-xs dark:text-white text-zinc-900 uppercase tracking-wider">
                    Our Vision
                  </h4>
                </div>
                <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                  {COMPANY_INFO.vision}
                </p>
              </div>
            </div>

            {/* Core Values Minimal List */}
            <div className="mt-6 pt-5 border-t dark:border-[#292B31] border-[#DCDCD6] grid grid-cols-2 gap-3">
              {COMPANY_INFO.coreValues.map((val) => (
                <div key={val.title} className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#D71920]/15 text-[#D71920] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold dark:text-white text-zinc-900 block leading-tight">
                      {val.title}
                    </span>
                    <span className="text-[11px] dark:text-zinc-400 text-zinc-600 block leading-tight mt-0.5">
                      {val.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={onRequestAssessment}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md shadow-red-950/40 hover:scale-[1.02] transition-transform"
              >
                <span>REQUEST AUDIT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onLearnMoreServices}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs uppercase tracking-wider dark:text-zinc-300 text-zinc-700 dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#D2D2CA] hover:border-zinc-500 transition-colors shadow-sm"
              >
                <span>CAPABILITIES</span>
              </button>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-5 relative">
            <Tilt3DCard maxTilt={5} className="w-full">
              <div className="relative rounded-3xl overflow-hidden border dark:border-[#292B31] border-[#DCDCD6] dark:bg-[#111317] bg-[#FAF9F5] shadow-xl">
                <div className="relative aspect-[4/5] w-full">
                  <SafeImage
                    src={ASSETS.aboutTeam.url}
                    alt={ASSETS.aboutTeam.alt}
                    className="w-full h-full object-cover"
                    overlayOpacity="medium"
                  />
                  
                  {/* Badge */}
                  <div className="absolute bottom-5 left-5 right-5 p-3.5 rounded-2xl dark:bg-[#08090B]/90 bg-[#FAF9F5]/95 border dark:border-[#292B31] border-[#DCDCD6] backdrop-blur-md shadow-md">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#D71920] animate-pulse" />
                        <span className="text-[10px] font-mono uppercase tracking-wider dark:text-white text-zinc-900 font-bold">
                          VARANASI HEADQUARTERS
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-[#D71920] font-semibold bg-[#D71920]/10 px-2 py-0.5 rounded border border-[#D71920]/30">
                        PSARA APPLICABLE
                      </span>
                    </div>
                    <p className="text-xs dark:text-zinc-300 text-zinc-600 leading-tight">
                      24/7 Operations Desk • Active Field Patrols
                    </p>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
};

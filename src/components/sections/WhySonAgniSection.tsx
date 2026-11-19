import React from 'react';
import {
  UserCheck,
  Layers,
  MapPin,
  GraduationCap,
  Eye,
  MessageSquare,
  ShieldCheck,
  HeartHandshake
} from 'lucide-react';
import { Tilt3DCard } from '../cards/Tilt3DCard';

export const WhySonAgniSection: React.FC = () => {
  const pillars = [
    {
      icon: UserCheck,
      title: "Vetted Personnel",
      tagline: "POLICE VERIFIED",
      description: "Antecedent cleared guards with background and residence checks before standing post.",
    },
    {
      icon: Layers,
      title: "Structured Shifts",
      tagline: "ROSTER DISCIPLINE",
      description: "Digitized duty rosters, formal roll-calls, and zero unexcused absenteeism with relief buffers.",
    },
    {
      icon: MapPin,
      title: "Site-Specific SOPs",
      tagline: "CUSTOM ORDERS",
      description: "Tailored Standard Operating Procedures designed around your facility's gate and perimeter risks.",
    },
    {
      icon: GraduationCap,
      title: "PSARA Training",
      tagline: "TACTICAL DRILL",
      description: "Certified instruction in physical drill, register decorum, basic firefighting, and DFMD screening.",
    },
    {
      icon: Eye,
      title: "Active Supervision",
      tagline: "UNANNOUNCED AUDITS",
      description: "Area Patrol Officers conducting random nocturnal inspections to ensure vigilant watch.",
    },
    {
      icon: MessageSquare,
      title: "Direct Command Line",
      tagline: "DEDICATED LEAD",
      description: "Single point of contact at our Varanasi operations desk for immediate issue escalation.",
    },
    {
      icon: ShieldCheck,
      title: "Immaculate Turnout",
      tagline: "PROFESSIONAL BEARING",
      description: "Clean tactical uniforms, polished boots, visible photo IDs, and disciplined military bearing.",
    },
    {
      icon: HeartHandshake,
      title: "Client-Centric Conduct",
      tagline: "RESPECTFUL DEFENSE",
      description: "Balancing strict access defense with courteous, respectful interaction for visitors and staff.",
    },
  ];

  return (
    <section id="why-son-agni" className="relative py-20 lg:py-28 dark:bg-[#111317] bg-[#F4F4F2] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-[#191C22] bg-zinc-100 border dark:border-[#292B31] border-zinc-300 text-[10px] font-mono text-[#D71920] uppercase tracking-widest font-bold mb-3">
            THE SON AGNI ADVANTAGE
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
            BUILT ON VIGILANCE. <br />
            <span className="text-[#D71920]">DRIVEN BY TRUST.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
            Combining statutory rigor, military drill, and active field supervision for comprehensive operational defense.
          </p>
        </div>

        {/* 8-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <Tilt3DCard key={item.title} maxTilt={5} className="h-full">
                <div className="h-full p-5 rounded-2xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-200 flex flex-col justify-between group shadow-sm">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl dark:bg-[#111317] bg-[#F4F4F2] border dark:border-[#292B31] border-[#DCDCD6] group-hover:bg-[#D71920] group-hover:text-white flex items-center justify-center text-[#D71920] transition-colors shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono dark:text-zinc-500 text-zinc-400 font-semibold">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="text-[9px] font-mono uppercase tracking-wider text-[#D71920] font-bold mb-0.5">
                      {item.tagline}
                    </div>

                    <h3 className="font-heading font-bold text-base dark:text-white text-zinc-900 group-hover:text-[#D71920] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

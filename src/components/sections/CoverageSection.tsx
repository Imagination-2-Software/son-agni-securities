import React, { useState } from 'react';
import { Phone, Mail, Navigation } from 'lucide-react';
import { LOCATIONS_DATA } from '../../data/locations';
import { LocationItem } from '../../types';

interface CoverageSectionProps {
  onContactLocation: (city: string) => void;
}

export const CoverageSection: React.FC<CoverageSectionProps> = ({
  onContactLocation,
}) => {
  const [selectedLocation, setSelectedLocation] = useState<LocationItem>(LOCATIONS_DATA[0]);

  return (
    <section id="branches" className="relative py-20 lg:py-28 dark:bg-[#111317] bg-white border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              OPERATIONAL COVERAGE
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
            ROOTED IN VARANASI. <br />
            <span className="text-[#D71920]">EXPANDING ACROSS UP.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
            Headquartered in Varanasi with operational reach across the Purvanchal industrial belt and key corridors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map Graphic -> Embedded Interactive Google Map */}
          <div className="lg:col-span-7 dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] rounded-3xl p-3 sm:p-4 relative overflow-hidden shadow-sm">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border dark:border-[#292B31] border-[#DCDCD6] bg-zinc-900">
              <iframe
                title="SON AGNI Security Services Location Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  selectedLocation.city + ', Uttar Pradesh, India'
                )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 rounded-2xl"
              />
            </div>

            <div className="mt-3 px-2 pt-3 border-t dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-between text-xs dark:text-zinc-400 text-zinc-600">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D71920] animate-pulse" />
                <span className="font-semibold dark:text-white text-zinc-900">
                  {selectedLocation.city}: {selectedLocation.type}
                </span>
              </span>
              <span className="font-mono text-[11px] text-[#D71920] font-bold">
                {selectedLocation.status}
              </span>
            </div>
          </div>

          {/* Location Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#D71920]/60 border-[#D71920]/40 shadow-sm relative">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider font-bold bg-[#D71920] text-white">
                  {selectedLocation.status}
                </span>
                <span className="text-xs font-mono dark:text-zinc-400 text-zinc-500">
                  {selectedLocation.type}
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl dark:text-white text-zinc-900">
                {selectedLocation.city}, {selectedLocation.state}
              </h3>

              <p className="mt-2 text-xs dark:text-zinc-300 text-zinc-600 font-mono">
                {selectedLocation.address}
              </p>

              <div className="mt-4 pt-4 border-t dark:border-[#292B31] border-[#DCDCD6] space-y-1.5 text-xs">
                <div className="flex items-center gap-2 dark:text-zinc-300 text-zinc-700">
                  <Phone className="w-3.5 h-3.5 text-[#D71920]" />
                  <span className="font-mono">{selectedLocation.phone}</span>
                </div>
                <div className="flex items-center gap-2 dark:text-zinc-300 text-zinc-700">
                  <Mail className="w-3.5 h-3.5 text-[#D71920]" />
                  <span className="font-mono">{selectedLocation.email}</span>
                </div>
              </div>

              <div className="mt-5">
                <button
                  onClick={() => onContactLocation(selectedLocation.city)}
                  className="w-full py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md flex items-center justify-center gap-2"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>DEPLOY IN {selectedLocation.city.toUpperCase()}</span>
                </button>
              </div>
            </div>

            {/* Quick selector buttons */}
            <div className="grid grid-cols-2 gap-2">
              {LOCATIONS_DATA.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc)}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    selectedLocation.id === loc.id
                      ? 'dark:bg-[#191C22] bg-zinc-200 border-[#D71920] dark:text-white text-zinc-900'
                      : 'dark:bg-[#08090B] bg-[#E5E5DF] dark:border-[#292B31] border-[#DCDCD6] dark:text-zinc-400 text-zinc-600 hover:border-zinc-400'
                  }`}
                >
                  <div className="text-xs font-heading font-bold">{loc.city}</div>
                  <div className="text-[10px] opacity-75 font-mono">{loc.status}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { FAQ_DATA } from '../../data/faq';
import { COMPANY_INFO } from '../../data/company';

interface FAQSectionProps {
  onContactSupport: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onContactSupport }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="relative py-20 lg:py-28 dark:bg-[#111317] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-[#191C22] bg-zinc-100 border dark:border-[#292B31] border-zinc-300 text-[10px] font-mono text-[#D71920] uppercase tracking-widest font-bold mb-3">
            FREQUENT INQUIRIES
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
            TRANSPARENT ANSWERS.
          </h2>
          <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
            Direct insights into PSARA compliance, deployment lead times, and guard vetting.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {FAQ_DATA.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'dark:bg-[#08090B] bg-[#FAF9F5] dark:border-[#D71920]/60 border-[#D71920]/60 shadow-sm'
                    : 'dark:bg-[#08090B]/60 bg-[#E5E5DF] dark:border-[#292B31] border-[#DCDCD6] hover:border-zinc-300'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-bold text-sm sm:text-base dark:text-white text-zinc-900 leading-snug">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#D71920] text-white rotate-180'
                        : 'dark:bg-[#191C22] bg-zinc-200 dark:text-zinc-400 text-zinc-600'
                    }`}
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 pt-0 text-xs sm:text-sm dark:text-zinc-300 text-zinc-600 leading-relaxed border-t dark:border-[#292B31] border-[#DCDCD6]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 p-5 rounded-2xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#D71920]/10 flex items-center justify-center text-[#D71920] flex-shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-heading font-bold dark:text-white text-zinc-900">Custom requirements?</div>
              <div className="text-[11px] dark:text-zinc-400 text-zinc-600">Varanasi command desk: {COMPANY_INFO.contact.phoneDisplay}</div>
            </div>
          </div>
          <button
            onClick={onContactSupport}
            className="px-4 py-2 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-[#D71920] shadow-sm hover:bg-[#9F1018] transition-colors"
          >
            CONTACT DESK
          </button>
        </div>
      </div>
    </section>
  );
};

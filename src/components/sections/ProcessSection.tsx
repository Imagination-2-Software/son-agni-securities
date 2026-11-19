import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PROCESS_STAGES } from '../../data/process';

interface ProcessSectionProps {
  onRequestAssessment: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  onRequestAssessment,
}) => {
  const [activeStage, setActiveStage] = useState(0);

  // Auto-play from 01 -> 02 -> 03 -> 04 -> 05 non-stop with 2s delay
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PROCESS_STAGES.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const handleManualSelect = (idx: number) => {
    setActiveStage(idx);
  };

  const currentStage = PROCESS_STAGES[activeStage];

  return (
    <section id="process" className="relative py-20 lg:py-28 dark:bg-[#08090B] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              DEPLOYMENT LIFECYCLE
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
            FROM FIRST ASSESSMENT <br />
            <span className="text-[#D71920]">TO EVERYDAY ASSURANCE.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
            A structured 5-stage deployment process ensuring seamless transitions, vigilant boots on ground, and continuous oversight.
          </p>
        </div>

        {/* Desktop Stepper */}
        <div className="hidden lg:block">
          <div className="relative mb-8">
            {/* Background Track Line */}
            <div className="absolute top-1/2 left-0 right-0 h-[2px] dark:bg-[#292B31] bg-zinc-200 -translate-y-1/2" />
            
            {/* Animated Active Progress Line */}
            <motion.div
              className="absolute top-1/2 left-0 h-[2.5px] bg-gradient-to-r from-[#D71920] via-[#FF4D4D] to-[#D71920] -translate-y-1/2"
              animate={{ width: `${(activeStage / (PROCESS_STAGES.length - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />

            {/* Stage Node Buttons (01 .. 05) */}
            <div className="relative z-10 flex justify-between">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                const isPassed = idx < activeStage;

                return (
                  <button
                    key={stage.step}
                    onClick={() => handleManualSelect(idx)}
                    className="flex flex-col items-center group focus:outline-none cursor-pointer"
                  >
                    <motion.div
                      animate={{
                        scale: isActive ? 1.15 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      className={`relative w-12 h-12 rounded-xl flex items-center justify-center font-heading font-bold text-xs transition-colors duration-300 border ${
                        isActive
                          ? 'bg-[#D71920] text-white border-red-500 shadow-[0_0_20px_rgba(215,25,32,0.6)]'
                          : isPassed
                          ? 'dark:bg-[#191C22] bg-zinc-200 text-[#D71920] border-[#D71920]/50'
                          : 'dark:bg-[#111317] bg-[#FAF9F5] text-zinc-500 dark:border-[#292B31] border-[#D2D2CA] hover:border-zinc-400'
                      }`}
                    >
                      <span>{stage.step}</span>

                      {/* 2-Second Animated Progress Ring on Active Node */}
                      {isActive && (
                        <motion.div
                          key={`pulse-${idx}-${activeStage}`}
                          initial={{ scale: 1, opacity: 0.8 }}
                          animate={{ scale: 1.45, opacity: 0 }}
                          transition={{ duration: 1.8, repeat: Infinity }}
                          className="absolute inset-0 rounded-xl border border-[#D71920] pointer-events-none"
                        />
                      )}
                    </motion.div>

                    <span
                      className={`mt-2 font-heading font-bold text-xs uppercase tracking-wider transition-colors duration-200 ${
                        isActive ? 'text-[#D71920]' : 'dark:text-zinc-400 text-zinc-600'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Animated Card */}
          <div className="mt-8 p-7 rounded-3xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.step}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="grid grid-cols-12 gap-8 items-center"
              >
                <div className="col-span-8">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
                      {currentStage.number}
                    </span>
                    <span className="text-zinc-400">|</span>
                    <span className="text-xs font-mono dark:text-zinc-400 text-zinc-500">
                      {currentStage.tacticalMetric}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-2xl dark:text-white text-zinc-900 tracking-tight">
                    {currentStage.title}: {currentStage.tagline}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm dark:text-zinc-300 text-zinc-600 leading-relaxed max-w-xl">
                    {currentStage.description}
                  </p>

                  <div className="mt-5 pt-4 border-t dark:border-[#292B31] border-[#DCDCD6]">
                    <div className="grid grid-cols-3 gap-2">
                      {currentStage.keyDeliverables.map((deliv, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 text-xs dark:text-zinc-300 text-zinc-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D71920] flex-shrink-0" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      onClick={onRequestAssessment}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md hover:scale-[1.02] transition-transform"
                    >
                      <span>INITIATE STAGE {currentStage.step}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleManualSelect((activeStage + 1) % PROCESS_STAGES.length)}
                      className="text-xs font-heading font-semibold dark:text-zinc-400 text-zinc-600 hover:text-[#D71920] transition-colors"
                    >
                      Next: {PROCESS_STAGES[(activeStage + 1) % PROCESS_STAGES.length].title} →
                    </button>
                  </div>
                </div>

                {/* Stage Visual Widget */}
                <div className="col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl dark:bg-[#08090B] bg-[#E2E2DC] border dark:border-[#292B31] border-[#DCDCD6] text-center relative overflow-hidden">
                  <motion.div
                    key={`num-${currentStage.step}`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                    className="w-16 h-16 rounded-2xl bg-[#D71920]/10 flex items-center justify-center text-[#D71920] text-2xl font-heading font-extrabold mb-3 shadow-[0_0_20px_rgba(215,25,32,0.15)]"
                  >
                    {currentStage.step}
                  </motion.div>
                  <div className="font-heading font-bold text-base dark:text-white text-zinc-900">
                    {currentStage.title}
                  </div>
                  <div className="text-xs dark:text-zinc-400 text-zinc-500 mt-0.5">
                    {currentStage.tagline}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Vertical Auto-Cycling List */}
        <div className="lg:hidden space-y-3.5">
          {PROCESS_STAGES.map((stage, idx) => {
            const isActive = idx === activeStage;
            return (
              <div
                key={stage.step}
                onClick={() => handleManualSelect(idx)}
                className={`p-4 sm:p-5 rounded-2xl transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'dark:bg-[#111317] bg-[#FAF9F5] border-[#D71920] shadow-md scale-[1.01]'
                    : 'dark:bg-[#111317]/50 bg-zinc-100 dark:border-[#292B31] border-[#DCDCD6] opacity-70'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-heading font-bold text-xs transition-colors ${
                        isActive ? 'bg-[#D71920] text-white shadow-sm' : 'dark:bg-zinc-800 bg-zinc-200 dark:text-zinc-400 text-zinc-600'
                      }`}
                    >
                      {stage.step}
                    </div>
                    <div>
                      <div className="text-[9px] font-mono uppercase text-[#D71920] font-bold">
                        {stage.number}
                      </div>
                      <h3 className="font-heading font-bold text-sm dark:text-white text-zinc-900">
                        {stage.title}
                      </h3>
                    </div>
                  </div>
                  {isActive && (
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#D71920]/10 text-[#D71920] font-bold border border-[#D71920]/20">
                      ACTIVE
                    </span>
                  )}
                </div>

                <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed mb-2.5">
                  {stage.description}
                </p>

                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-1 pt-2 border-t dark:border-[#292B31] border-[#DCDCD6]"
                  >
                    {stage.keyDeliverables.map((d, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-1.5 text-[11px] dark:text-zinc-300 text-zinc-700">
                        <CheckCircle2 className="w-3 h-3 text-[#D71920] flex-shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

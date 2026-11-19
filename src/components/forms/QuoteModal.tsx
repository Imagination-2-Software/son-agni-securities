import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, ShieldCheck, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { quoteFormSchema, QuoteFormData } from '../../utils/validation';
import { submitQuoteRequest, SubmissionResponse } from '../../utils/apiService';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  preselectedIndustry?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedService = '',
  preselectedIndustry = '',
}) => {
  const [submissionState, setSubmissionState] = useState<{
    loading: boolean;
    response: SubmissionResponse | null;
  }>({
    loading: false,
    response: null,
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      serviceRequired: preselectedService || 'Manned Guarding',
      industry: preselectedIndustry || 'Industrial & Manufacturing',
      state: 'Uttar Pradesh',
      shiftRequirement: '12-Hour Shift (Standard)',
      agreeToPrivacy: true,
    },
  });

  useEffect(() => {
    if (preselectedService) {
      setValue('serviceRequired', preselectedService);
    }
    if (preselectedIndustry) {
      setValue('industry', preselectedIndustry);
    }
  }, [preselectedService, preselectedIndustry, setValue]);

  const onSubmit = async (data: QuoteFormData) => {
    setSubmissionState({ loading: true, response: null });
    try {
      const res = await submitQuoteRequest(data);
      setSubmissionState({ loading: false, response: res });
      reset();
    } catch (err: unknown) {
      setSubmissionState({
        loading: false,
        response: {
          success: false,
          message: 'Failed to process request.',
          error: (err as Error).message,
        },
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl dark:bg-[#08090B] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col my-auto"
          >
            {/* Header */}
            <div className="p-5 border-b dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-between dark:bg-[#111317] bg-[#ECECE8]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#D71920]/15 flex items-center justify-center text-[#D71920]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-lg dark:text-white text-zinc-900">
                    Security Assessment Request
                  </h3>
                  <div className="text-[10px] font-mono dark:text-zinc-400 text-zinc-500">
                    SON AGNI COMMAND • VARANASI
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg dark:bg-[#08090B] bg-zinc-200 text-zinc-500 hover:text-black dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-3.5">
              {submissionState.response?.success && (
                <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Assessment Transmitted!</strong>
                    {submissionState.response.message}
                  </div>
                </div>
              )}

              {submissionState.response && !submissionState.response.success && (
                <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Error</strong>
                    {submissionState.response.message}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      {...register('fullName')}
                      placeholder="Your Name"
                      className="w-full px-3.5 py-2 rounded-xl dark:bg-[#111317] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Company / Property *
                    </label>
                    <input
                      type="text"
                      {...register('companyName')}
                      placeholder="Company"
                      className="w-full px-3.5 py-2 rounded-xl dark:bg-[#111317] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.companyName && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.companyName.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      {...register('workEmail')}
                      placeholder="email@company.com"
                      className="w-full px-3.5 py-2 rounded-xl dark:bg-[#111317] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.workEmail && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.workEmail.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Phone (10 Digits) *
                    </label>
                    <input
                      type="tel"
                      {...register('phone')}
                      placeholder="Mobile"
                      className="w-full px-3.5 py-2 rounded-xl dark:bg-[#111317] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      {...register('city')}
                      placeholder="e.g. Varanasi, UP"
                      className="w-full px-3.5 py-2 rounded-xl dark:bg-[#111317] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.city && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.city.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Service *
                    </label>
                    <select
                      {...register('serviceRequired')}
                      className="w-full px-3.5 py-2 rounded-xl dark:bg-[#111317] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    >
                      <option value="Manned Guarding">Manned Guarding</option>
                      <option value="Armed Security">Armed Security</option>
                      <option value="Industrial Gate & Perimeter">Industrial Gate</option>
                      <option value="Corporate Front-Office">Corporate Security</option>
                      <option value="Residential Gated Security">Residential Security</option>
                      <option value="CCTV Command Monitoring">CCTV Command</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submissionState.loading}
                  className="w-full py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md flex items-center justify-center gap-2"
                >
                  {submissionState.loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>TRANSMITTING...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>SUBMIT REQUEST</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { quoteFormSchema, QuoteFormData } from '../../utils/validation';
import { submitQuoteRequest, SubmissionResponse } from '../../utils/apiService';
import { COMPANY_INFO } from '../../data/company';

interface ContactSectionProps {
  initialService?: string;
  initialIndustry?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService = '',
  initialIndustry = '',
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
    formState: { errors },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      serviceRequired: initialService || '',
      industry: initialIndustry || '',
      state: 'Uttar Pradesh',
      shiftRequirement: '12-Hour Shift (Standard)',
      agreeToPrivacy: true,
    },
  });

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
          message: 'Transmission error. Please call our command desk directly.',
          error: (err as Error).message,
        },
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 dark:bg-[#08090B] bg-[#F4F4F2] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-[2px] bg-[#D71920]" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
                  DIRECT COMMAND LIAISON
                </span>
              </div>

              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
                LET'S MAKE YOUR <br />
                <span className="text-[#D71920]">WORLD MORE SECURE.</span>
              </h2>

              <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed font-normal">
                Deploying security detachments and conducting on-site threat surveys across Uttar Pradesh.
              </p>

              {/* Cards */}
              <div className="mt-6 space-y-3">
                <div className="p-3.5 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] flex items-start gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#D71920]/10 flex items-center justify-center text-[#D71920] flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                      HEADQUARTERS
                    </div>
                    <div className="font-heading font-bold text-sm dark:text-white text-zinc-900 mt-0.5">
                      {COMPANY_INFO.headquarters.city}, {COMPANY_INFO.headquarters.state}, India
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] flex items-start gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#D71920]/10 flex items-center justify-center text-[#D71920] flex-shrink-0 mt-0.5">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                      24/7 COMMAND DESK
                    </div>
                    <a
                      href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                      className="font-mono font-bold text-sm dark:text-white text-zinc-900 hover:text-[#D71920] transition-colors mt-0.5 block"
                    >
                      {COMPANY_INFO.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] flex items-start gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#D71920]/10 flex items-center justify-center text-[#D71920] flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                      OFFICIAL EMAIL
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.contact.email}`}
                      className="font-mono text-xs dark:text-zinc-300 text-zinc-700 hover:text-[#D71920] transition-colors mt-0.5 block"
                    >
                      {COMPANY_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] flex items-start gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#D71920]/10 flex items-center justify-center text-[#D71920] flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                      OPERATIONAL HOURS
                    </div>
                    <div className="font-heading font-semibold text-xs dark:text-white text-zinc-900 mt-0.5">
                      {COMPANY_INFO.contact.hours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-3 rounded-xl dark:bg-[#191C22]/80 bg-zinc-100 border dark:border-[#292B31] border-[#DCDCD6] text-[11px] dark:text-zinc-400 text-zinc-600 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D71920] flex-shrink-0" />
              <span>PSARA Act, 2005 Compliant Commercial Operations.</span>
            </div>
          </div>

          {/* Right Column: Quote Form */}
          <div id="quote" className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-xl relative">
              <div className="mb-4 pb-3 border-b dark:border-[#292B31] border-[#DCDCD6]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D71920] font-bold">
                  COMMERCIAL ENQUIRY
                </span>
                <h3 className="font-heading font-extrabold text-2xl dark:text-white text-zinc-900 mt-0.5">
                  Request Security Quote
                </h3>
              </div>

              {submissionState.response?.success && (
                <div className="mb-4 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold mb-0.5">Request Logged!</strong>
                    {submissionState.response.message}
                  </div>
                </div>
              )}

              {submissionState.response && !submissionState.response.success && (
                <div className="mb-4 p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold mb-0.5">Submission Error</strong>
                    {submissionState.response.message}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      {...register('fullName')}
                      placeholder="Your Name"
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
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
                      placeholder="Company Name"
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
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
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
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
                      placeholder="9839012345"
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      {...register('city')}
                      placeholder="e.g. Varanasi, UP"
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.city && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.city.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Primary Service *
                    </label>
                    <select
                      {...register('serviceRequired')}
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    >
                      <option value="">Select Service</option>
                      <option value="Manned Guarding">Manned Security Guarding</option>
                      <option value="Armed Security">Armed Security</option>
                      <option value="Industrial Gate & Perimeter">Industrial Gate & Perimeter</option>
                      <option value="Corporate Front-Office">Corporate Front-Office</option>
                      <option value="Residential Gated Security">Residential Security</option>
                      <option value="Hospital & Healthcare">Hospital Security</option>
                      <option value="CCTV Command Monitoring">CCTV Command Surveillance</option>
                      <option value="Complete Security Assessment">Security Assessment</option>
                    </select>
                    {errors.serviceRequired && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.serviceRequired.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Guard Count *
                    </label>
                    <select
                      {...register('personnelCount')}
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    >
                      <option value="">Count</option>
                      <option value="1 - 4 Guards">1 - 4 Guards</option>
                      <option value="5 - 10 Guards">5 - 10 Guards</option>
                      <option value="11 - 25 Guards">11 - 25 Guards</option>
                      <option value="25+ Guards">25+ Guards (Detachment)</option>
                    </select>
                    {errors.personnelCount && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.personnelCount.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Shift *
                    </label>
                    <select
                      {...register('shiftRequirement')}
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    >
                      <option value="12-Hour Shift (Standard)">12-Hour Shift</option>
                      <option value="8-Hour 3-Shift Rotation">8-Hour (3 Shifts)</option>
                      <option value="Day Guard Only">Day Guard</option>
                      <option value="Night Patrol Only">Night Patrol</option>
                    </select>
                    {errors.shiftRequirement && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.shiftRequirement.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Start Date *
                    </label>
                    <input
                      type="date"
                      {...register('deploymentDate')}
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#ECECE8] border dark:border-[#292B31] border-[#D2D2CA] dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.deploymentDate && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.deploymentDate.message}</p>
                    )}
                  </div>
                </div>

                <div className="pt-1">
                  <label className="flex items-start gap-2 cursor-pointer text-xs dark:text-zinc-400 text-zinc-600">
                    <input
                      type="checkbox"
                      {...register('agreeToPrivacy')}
                      className="mt-0.5 accent-[#D71920] rounded"
                    />
                    <span>
                      I authorize SON AGNI to review my facility parameters under confidentiality. *
                    </span>
                  </label>
                  {errors.agreeToPrivacy && (
                    <p className="text-red-500 text-[10px] mt-0.5">{errors.agreeToPrivacy.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submissionState.loading}
                  className="w-full py-3.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:scale-[1.01]"
                >
                  {submissionState.loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>LOGGING REQUEST...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>TRANSMIT SECURITY REQUEST</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Shield, CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { careerFormSchema, CareerFormData } from '../../utils/validation';
import { submitCareerApplication, SubmissionResponse } from '../../utils/apiService';
import { COMPANY_INFO } from '../../data/company';

export const CareersSection: React.FC = () => {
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
  } = useForm<CareerFormData>({
    resolver: zodResolver(careerFormSchema),
    defaultValues: {
      hasArmsLicense: 'no',
      cleanCriminalRecord: true,
    },
  });

  const onSubmit = async (data: CareerFormData) => {
    setSubmissionState({ loading: true, response: null });
    try {
      const res = await submitCareerApplication(data);
      setSubmissionState({ loading: false, response: res });
      reset();
    } catch (err: unknown) {
      setSubmissionState({
        loading: false,
        response: {
          success: false,
          message: 'Submission error. Please call our command desk.',
          error: (err as Error).message,
        },
      });
    }
  };

  const roles = [
    {
      title: "Security Guard (सुरक्षा गार्ड)",
      criteria: "10th Pass • Height 168cm+ • Age 18–45",
      duties: "Perimeter gate management and visitor logging.",
    },
    {
      title: "Armed Guard (सशस्त्र गार्ड)",
      criteria: "Valid Arms License • 3+ Yrs Exp",
      duties: "Cash transit and high-value asset guarding.",
    },
    {
      title: "Field Supervisor (पर्यवेक्षक)",
      criteria: "Ex-Servicemen / CAPF preferred • 2-Wheeler DL",
      duties: "Nocturnal post inspections and muster management.",
    },
    {
      title: "CCTV Operator (कंट्रोल रूम)",
      criteria: "Computer literate • Surveillance software",
      duties: "24/7 video monitoring and alarm dispatch.",
    },
  ];

  return (
    <section id="careers" className="relative py-20 lg:py-28 dark:bg-[#08090B] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
              CAREERS
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
            BUILD A CAREER <br />
            <span className="text-[#D71920]">WITH PURPOSE.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
            Dignified employment, timely bank wages, EPF & ESIC benefits, and clear promotion tracks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Roles List */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="font-heading font-bold text-lg dark:text-white text-zinc-900 mb-3">
              Standard Openings
            </h3>

            {roles.map((role, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-sm"
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-heading font-bold text-sm dark:text-white text-zinc-900">
                    {role.title}
                  </h4>
                  <span className="text-[9px] font-mono text-[#D71920] font-bold bg-[#D71920]/10 px-2 py-0.5 rounded border border-[#D71920]/20">
                    Varanasi, UP
                  </span>
                </div>
                <div className="text-[11px] text-[#D71920] font-medium">
                  {role.criteria}
                </div>
                <p className="text-xs dark:text-zinc-400 text-zinc-600 mt-1">
                  {role.duties}
                </p>
              </div>
            ))}

            <div className="p-4 rounded-xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] text-xs dark:text-zinc-400 text-zinc-600 flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#D71920] flex-shrink-0" />
              <span>
                100% Minimum Wages compliant with EPF & ESIC coverage. Inquiries: <strong className="dark:text-white text-zinc-900">{COMPANY_INFO.contact.careersEmail}</strong>
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-7 rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] shadow-lg">
              <div className="mb-4 pb-3 border-b dark:border-[#292B31] border-[#DCDCD6]">
                <h3 className="font-heading font-bold text-lg dark:text-white text-zinc-900">
                  Candidate Enrollment Form
                </h3>
                <p className="text-xs dark:text-zinc-400 text-zinc-500">
                  Apply for security guard, armed officer, or field supervisor rosters.
                </p>
              </div>

              {submissionState.response?.success && (
                <div className="mb-4 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Application Received!</strong>
                    {submissionState.response.message}
                  </div>
                </div>
              )}

              {submissionState.response && !submissionState.response.success && (
                <div className="mb-4 p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Submission Error</strong>
                    {submissionState.response.message}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                    Candidate Full Name *
                  </label>
                  <input
                    type="text"
                    {...register('fullName')}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#E5E5DF] border dark:border-[#292B31] border-zinc-300 dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-[10px] mt-0.5">{errors.fullName.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      {...register('phone')}
                      placeholder="10-digit mobile"
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#E5E5DF] border dark:border-[#292B31] border-zinc-300 dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      City / District *
                    </label>
                    <input
                      type="text"
                      {...register('location')}
                      placeholder="e.g. Varanasi, UP"
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#E5E5DF] border dark:border-[#292B31] border-zinc-300 dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    />
                    {errors.location && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.location.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Target Role *
                    </label>
                    <select
                      {...register('position')}
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#E5E5DF] border dark:border-[#292B31] border-zinc-300 dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    >
                      <option value="">Select Role</option>
                      <option value="Security Guard">Security Guard</option>
                      <option value="Armed Guard">Armed Guard</option>
                      <option value="Field Supervisor">Field Supervisor</option>
                      <option value="CCTV Controller">CCTV Operator</option>
                    </select>
                    {errors.position && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.position.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase dark:text-zinc-300 text-zinc-700 mb-1">
                      Experience *
                    </label>
                    <select
                      {...register('experienceYears')}
                      className="w-full px-3.5 py-2.5 rounded-xl dark:bg-[#08090B] bg-[#E5E5DF] border dark:border-[#292B31] border-zinc-300 dark:text-white text-zinc-900 text-xs focus:outline-none focus:border-[#D71920]"
                    >
                      <option value="">Select Experience</option>
                      <option value="Fresher">Fresher (Training provided)</option>
                      <option value="1-3 Yrs">1 - 3 Years Security</option>
                      <option value="3+ Yrs">3+ Years Security</option>
                      <option value="Ex-Servicemen">Ex-Servicemen / CAPF</option>
                    </select>
                    {errors.experienceYears && (
                      <p className="text-red-500 text-[10px] mt-0.5">{errors.experienceYears.message}</p>
                    )}
                  </div>
                </div>

                <div className="pt-1">
                  <label className="flex items-start gap-2 cursor-pointer text-xs dark:text-zinc-400 text-zinc-600">
                    <input
                      type="checkbox"
                      {...register('cleanCriminalRecord')}
                      className="mt-0.5 accent-[#D71920] rounded"
                    />
                    <span>
                      I certify I have a clean police record with zero criminal cases. *
                    </span>
                  </label>
                  {errors.cleanCriminalRecord && (
                    <p className="text-red-500 text-[10px] mt-0.5">{errors.cleanCriminalRecord.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submissionState.loading}
                  className="w-full py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#D71920] to-[#9F1018] shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submissionState.loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>SUBMITTING...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>SUBMIT APPLICATION</span>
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

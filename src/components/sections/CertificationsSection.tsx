import React, { useState } from 'react';
import { Award, CheckCircle2, ZoomIn, X, FileBadge2 } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';

interface CertificateItem {
  id: string;
  title: string;
  badge: string;
  issuer: string;
  image: string;
  alt: string;
  details: { label: string; value: string }[];
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'gst-reg-06',
    title: 'GST Registration Certificate',
    badge: `GSTIN: ${COMPANY_INFO.legal.gstin}`,
    issuer: 'Government of India • Form GST REG-06',
    image: '/certificates/gst-certificate.png',
    alt: 'Form GST REG-06 Registration Certificate for SONAGNI SECURITY SERVICES PRIVATE LIMITED',
    details: [
      { label: 'Legal Name', value: COMPANY_INFO.name },
      { label: 'Type & Jurisdiction', value: `${COMPANY_INFO.legal.gstRegistrationType} • ${COMPANY_INFO.legal.gstJurisdiction}` },
      { label: 'Validity From', value: `${COMPANY_INFO.legal.gstValidityFrom} (Issued 03/08/2026)` },
    ],
  },
  {
    id: 'mca-incorporation',
    title: 'Certificate of Incorporation',
    badge: `CIN: ${COMPANY_INFO.legal.cin}`,
    issuer: 'Ministry of Corporate Affairs • Govt. of India',
    image: '/certificates/incorporation-certificate.png',
    alt: 'MCA Certificate of Incorporation for SONAGNI SECURITY SERVICES PRIVATE LIMITED',
    details: [
      { label: 'Incorporated On', value: `${COMPANY_INFO.legal.incorporationDate} (${COMPANY_INFO.legal.incorporationAct})` },
      { label: 'PAN / TAN', value: `${COMPANY_INFO.legal.pan} / ${COMPANY_INFO.legal.tan}` },
      { label: 'Directors', value: COMPANY_INFO.legal.directors.map((d) => d.name).join(', ') },
    ],
  },
  {
    id: 'nmc-ethics-notice',
    title: 'NMC Ethical Communication Notice',
    badge: 'Ref: R-13014/01/2024-Ethics',
    issuer: 'National Medical Commission • EMRB',
    image: '/certificates/nmc-ethics-notice.png',
    alt: 'National Medical Commission Public Notice on Ethical Advertising and Public Communication',
    details: [
      { label: 'Notice Date', value: '06 October 2026' },
      { label: 'Issuing Authority', value: 'Ethics & Medical Registration Board, NMC' },
      { label: 'Subject', value: 'Guidelines on Ethical Advertising & Public Communication' },
    ],
  },
];

export const CertificationsSection: React.FC = () => {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  return (
    <>
      <section
        id="certifications"
        className="relative py-16 lg:py-24 dark:bg-[#0D0F13] bg-[#ECECE8] border-t dark:border-[#292B31] border-[#DCDCD6] transition-colors overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-[2px] bg-[#D71920]" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#D71920] font-bold">
                  STATUTORY CREDENTIALS
                </span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl dark:text-white text-zinc-900 tracking-tight uppercase leading-tight">
                OUR <span className="text-[#D71920]">CERTIFICATIONS.</span>
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm dark:text-zinc-400 text-zinc-600">
                Official incorporation, tax registration, and regulatory documents verifying corporate accountability and statutory standing.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] text-xs font-mono dark:text-zinc-300 text-zinc-700 self-start md:self-auto">
              <Award className="w-4 h-4 text-[#D71920]" />
              <span>Click any certificate to enlarge</span>
            </div>
          </div>

          {/* 3-Column Certificates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setPreviewCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPreviewCert(cert);
                  }
                }}
                className="rounded-2xl dark:bg-[#111317] bg-[#FAF9F5] border dark:border-[#292B31] border-[#DCDCD6] hover:border-[#D71920] transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl group cursor-pointer flex flex-col"
              >
                {/* Certificate Image Container */}
                <div className="relative aspect-[3/4] w-full bg-white overflow-hidden border-b dark:border-[#292B31] border-[#DCDCD6]">
                  <img
                    src={cert.image}
                    alt={cert.alt}
                    loading="lazy"
                    className="w-full h-full object-contain object-top p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-[#08090B]/90 text-white border border-white/15 backdrop-blur-sm shadow-sm truncate">
                      {cert.badge}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#08090B]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md shrink-0">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Details Below Image */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D71920] font-bold mb-1">
                      <FileBadge2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{cert.issuer}</span>
                    </div>

                    <h3 className="font-heading font-bold text-base sm:text-lg dark:text-white text-zinc-900 group-hover:text-[#D71920] transition-colors leading-snug">
                      {cert.title}
                    </h3>

                    <div className="mt-3 pt-3 border-t dark:border-[#292B31] border-[#DCDCD6] space-y-2">
                      {cert.details.map((detail) => (
                        <div key={detail.label} className="text-xs">
                          <span className="font-mono text-[10px] uppercase tracking-wider dark:text-zinc-500 text-zinc-500 block">
                            {detail.label}
                          </span>
                          <span className="dark:text-zinc-200 text-zinc-800 font-medium leading-snug block mt-0.5">
                            {detail.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t dark:border-[#292B31] border-[#DCDCD6] flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified Document
                    </span>
                    <span className="font-heading font-bold text-[#D71920] group-hover:translate-x-0.5 transition-transform">
                      View Full →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Full Certificate View */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] dark:bg-[#111317] bg-white border dark:border-[#292B31] border-zinc-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b dark:border-[#292B31] border-zinc-200">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#D71920] font-bold">
                  {previewCert.issuer}
                </div>
                <h3 className="font-heading font-bold text-base dark:text-white text-zinc-900">
                  {previewCert.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-lg dark:bg-[#191C22] bg-zinc-100 dark:text-zinc-300 text-zinc-700 hover:text-[#D71920] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-zinc-100 dark:bg-[#08090B] p-4 flex justify-center">
              <img
                src={previewCert.image}
                alt={previewCert.alt}
                className="max-w-full h-auto rounded-lg shadow-md bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

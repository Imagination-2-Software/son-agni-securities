import { QuoteFormData, CareerFormData } from './validation';

export interface SubmissionResponse {
  success: boolean;
  message: string;
  referenceId?: string;
  error?: string;
}

/**
 * Clean integration boundary for SON AGNI API.
 * In production, connect this to your Express / FastAPI / Supabase / AWS Lambda endpoint.
 */
export async function submitQuoteRequest(data: QuoteFormData): Promise<SubmissionResponse> {
  // Simulate network request with 1.2s realistic roundtrip
  await new Promise((resolve) => setTimeout(resolve, 1200));

  // In production, uncomment and point to your real endpoint:
  /*
  const response = await fetch('/api/v1/enquiries/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to transmit security requirement.');
  }
  return response.json();
  */

  // Generate verified reference tracking ID
  const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const referenceId = `SON-AGNI-${dateStr}-${randomSuffix}`;

  return {
    success: true,
    referenceId,
    message: `Security Assessment & Quotation request logged successfully under Reference ${referenceId}. Our Area Operations Commander will contact you within 4 business hours.`,
  };
}

export async function submitCareerApplication(data: CareerFormData): Promise<SubmissionResponse> {
  await new Promise((resolve) => setTimeout(resolve, 1100));

  const appRef = `REC-AGNI-${Math.floor(10000 + Math.random() * 90000)}`;

  return {
    success: true,
    referenceId: appRef,
    message: `Application submitted successfully under Candidate Docket ${appRef}. You will receive an SMS regarding physical drill and document verification at our Varanasi center.`,
  };
}

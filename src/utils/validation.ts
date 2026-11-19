import { z } from 'zod';

export const quoteFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(80),
  companyName: z.string().min(2, "Company or facility name is required").max(100),
  workEmail: z.string().email("Please enter a valid official or work email address"),
  phone: z.string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9)"),
  state: z.string().min(2, "State is required"),
  city: z.string().min(2, "City is required"),
  industry: z.string().min(1, "Please select an industry category"),
  serviceRequired: z.string().min(1, "Please select primary security service required"),
  personnelCount: z.string().min(1, "Please specify approximate guard / personnel count"),
  shiftRequirement: z.string().min(1, "Please select shift duration"),
  deploymentDate: z.string().min(1, "Please select an expected deployment date"),
  additionalDetails: z.string().max(1000, "Notes cannot exceed 1000 characters").optional(),
  agreeToPrivacy: z.boolean().refine((val) => val === true, {
    message: "You must agree to the data processing & privacy policy",
  }),
});

export type QuoteFormData = z.infer<typeof quoteFormSchema>;

export const careerFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Valid 10-digit Indian mobile number required"),
  email: z.string().email("Valid email required").optional().or(z.literal('')),
  location: z.string().min(2, "Current city / district is required"),
  position: z.string().min(1, "Please select the role you are applying for"),
  experienceYears: z.string().min(1, "Please select years of security or armed forces experience"),
  hasArmsLicense: z.enum(["yes", "no"]),
  cleanCriminalRecord: z.boolean().refine((val) => val === true, {
    message: "You must certify you have a clean police record",
  }),
  notes: z.string().max(500).optional(),
});

export type CareerFormData = z.infer<typeof careerFormSchema>;

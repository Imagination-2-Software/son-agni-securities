export type ServiceCategory = 'core' | 'specialized' | 'tech';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  image: string;
  iconName: string;
  enabled: boolean;
  highlighted?: boolean;
  deploymentTime?: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  headline: string;
  description: string;
  keyRisks: string[];
  solutions: string[];
  image: string;
  gridSpan?: 'normal' | 'wide' | 'tall';
}

export interface TrustIndicator {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  description: string;
}

export interface ProcessStage {
  step: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  keyDeliverables: string[];
  tacticalMetric: string;
}

export interface PersonnelShowcaseItem {
  id: string;
  title: string;
  designation: string;
  category: string;
  description: string;
  trainingSpecs: string[];
  image: string;
}

export interface ComplianceItem {
  id: string;
  title: string;
  framework: string;
  description: string;
  status: 'Verified' | 'Applicable' | 'Strict Protocol';
  details: string;
}

export interface LocationItem {
  id: string;
  city: string;
  state: string;
  type: 'Headquarters' | 'Operational Hub' | 'Upcoming Regional Presence';
  status: 'Active Command' | 'Available On-Demand' | 'Expansion Track';
  address: string;
  phone: string;
  email: string;
  isHeadquarters: boolean;
  lat: number;
  lng: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'deployment' | 'compliance' | 'careers';
}

export interface CareerOpportunity {
  id: string;
  title: string;
  department: string;
  location: string;
  eligibility: string[];
  responsibilities: string[];
}

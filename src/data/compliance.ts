import { ComplianceItem } from '../types';

export const COMPLIANCE_FRAMEWORK: ComplianceItem[] = [
  {
    id: "psara",
    title: "PSARA 2005 Framework",
    framework: "Statutory Act, 2005",
    description: "Operating under Private Security Agencies (Regulation) Act, 2005 and Uttar Pradesh Controlling Authority guidelines.",
    status: "Applicable",
    details: "Mandatory training syllabus, background checks, and approved uniforms."
  },
  {
    id: "police-verification",
    title: "Police Antecedent Checks",
    framework: "Section 10(1) PSARA",
    description: "Every deployed guard undergoes verified criminal antecedent clearance from jurisdiction police.",
    status: "Strict Protocol",
    details: "Zero criminal record tolerance; digitized personnel records."
  },
  {
    id: "labour-statutory",
    title: "Statutory Labour Welfare",
    framework: "EPF, ESIC & Minimum Wages",
    description: "100% adherence to state minimum wages, timely bank salary disbursals, EPF, and ESIC cards.",
    status: "Verified",
    details: "Monthly statutory challan receipts available for procurement audit."
  },
  {
    id: "arms-regulations",
    title: "Firearm Integrity",
    framework: "The Arms Act, 1959",
    description: "Armed personnel hold verified arms licenses with certified weapon-handling evaluations.",
    status: "Strict Protocol",
    details: "District magistrate endorsements and mandatory range audits."
  },
  {
    id: "fire-safety-sop",
    title: "Fire & Life Safety",
    framework: "NBC 2016 Part 4",
    description: "Guards trained in extinguisher deployment, hydrant operations, and evacuation routing.",
    status: "Applicable",
    details: "Ensuring unblocked emergency fire exits and instant alarm response."
  },
  {
    id: "operational-logs",
    title: "Muster & Gate Documentation",
    framework: "Standardized Logbooks",
    description: "Daily visitor registers, vehicle tokens, and material gate passes maintained with serial tracking.",
    status: "Verified",
    details: "Daily shift handover logs and attendance tracking reports."
  }
];

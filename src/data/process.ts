import { ProcessStage } from '../types';

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    number: "STAGE 01",
    title: "ASSESS",
    tagline: "Vulnerability Survey",
    description: "On-site physical inspection to map access gates, perimeter blind spots, lighting, and movement traffic.",
    keyDeliverables: [
      "Perimeter & access audit",
      "Blind-spot & lighting analysis",
      "Vulnerability assessment report"
    ],
    tacticalMetric: "360° Site Audit"
  },
  {
    step: "02",
    number: "STAGE 02",
    title: "PLAN",
    tagline: "Custom Post Orders",
    description: "Designing tailored Standard Operating Procedures (SOPs), shift rosters, and emergency escalation matrices.",
    keyDeliverables: [
      "Site-specific Post Orders manual",
      "Day/night shift rosters",
      "Statutory wage checklist"
    ],
    tacticalMetric: "Tailored Architecture"
  },
  {
    step: "03",
    number: "STAGE 03",
    title: "DEPLOY",
    tagline: "Vetted Guards On Ground",
    description: "Deploying handpicked, police-verified personnel with custom on-site induction and duty equipment.",
    keyDeliverables: [
      "100% police-verified personnel",
      "Immaculate turnout & ID badges",
      "Supervised on-site handover"
    ],
    tacticalMetric: "Boots On Ground"
  },
  {
    step: "04",
    number: "STAGE 04",
    title: "MONITOR",
    tagline: "Active Field Supervision",
    description: "Unannounced day and night supervisor inspections to verify alertness, punctuality, and post logs.",
    keyDeliverables: [
      "Randomized nocturnal audits",
      "Instant absenteeism replacement",
      "Electronic muster verification"
    ],
    tacticalMetric: "24/7 Oversight"
  },
  {
    step: "05",
    number: "STAGE 05",
    title: "IMPROVE",
    tagline: "Continuous Refinement",
    description: "Regular client reviews, incident log analysis, and SOP updates to match evolving facility demands.",
    keyDeliverables: [
      "Monthly incident analytics",
      "Quarterly client reviews",
      "Refresher training modules"
    ],
    tacticalMetric: "Ongoing Elevation"
  }
];

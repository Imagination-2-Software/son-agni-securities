import { IndustryItem } from '../types';
import { ASSETS } from './assets';

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "industrial",
    name: "Industrial Facilities",
    headline: "Perimeter defense and material gate control for manufacturing plants.",
    description: "Guarding raw materials, enforcing shift frisking, supervising weighbridges, and securing industrial perimeters.",
    keyRisks: ["Scrap & inventory shrinkage", "Gate congestion & unverified drivers"],
    solutions: ["Automated weighbridge logs", "24/7 boundary watch & shift frisking"],
    image: ASSETS.industries.industrial.url,
    gridSpan: "wide"
  },
  {
    id: "healthcare",
    name: "Healthcare & Hospitals",
    headline: "Protecting medical care with immediate crisis de-escalation.",
    description: "Maintaining casualty ward calm, protecting medical staff, and keeping emergency ambulance bays completely clear.",
    keyRisks: ["Aggressive patient attendants in triage", "Obstructed ambulance corridors"],
    solutions: ["Trained hospital de-escalation guards", "Ambulance bay traffic marshals"],
    image: ASSETS.industries.healthcare.url,
    gridSpan: "tall"
  },
  {
    id: "corporate",
    name: "Corporate & IT Parks",
    headline: "Polished front-desk security aligned with enterprise decorum.",
    description: "Turnstile badge access, visitor pass registration, NDA asset protection, and nocturnal floor lock-downs.",
    keyRisks: ["Tailgating at turnstiles", "Unauthorized visitor photography & theft"],
    solutions: ["Uniformed corporate front-of-house concierges", "Visitor Management System integration"],
    image: ASSETS.industries.corporate.url,
    gridSpan: "normal"
  },
  {
    id: "residential",
    name: "Residential Communities",
    headline: "Safe, peaceful living backed by 24/7 gate and perimeter vigilance.",
    description: "Boom barrier vehicle access, app-based delivery checks, child safety awareness, and hourly night patrols.",
    keyRisks: ["Unverified delivery personnel & hawkers", "Parking disputes & night loitering"],
    solutions: ["App-based visitor verification", "Hourly clock-in night patrols"],
    image: ASSETS.industries.residential.url,
    gridSpan: "normal"
  },
  {
    id: "retail",
    name: "Malls & Retail Hubs",
    headline: "High-traffic loss prevention and public safety.",
    description: "Mitigating shoplifting, managing escalator and atrium crowd safety, and organizing multi-deck parking.",
    keyRisks: ["Merchandise shrinkage & shoplifting", "Crowd surges during peak sales"],
    solutions: ["Plainclothes & uniformed retail marshals", "Basement vehicle flow management"],
    image: ASSETS.industries.retail.url,
    gridSpan: "wide"
  },
  {
    id: "hospitality",
    name: "Hotels & Luxury Resorts",
    headline: "Understated elegance, guest dignity, and unobtrusive security.",
    description: "Discreet luggage screening, vehicle boot checks, floor keycard audits, and banquet crowd coordination.",
    keyRisks: ["Intoxicated guest disruptions", "Unscreened baggage entering suites"],
    solutions: ["Luggage scanning & vehicle inspection", "Discreet floor security officers"],
    image: ASSETS.industries.hospitality.url,
    gridSpan: "normal"
  },
  {
    id: "logistics",
    name: "Warehouses & Logistics Hubs",
    headline: "Zero-loss inventory protection and yard vigilance.",
    description: "Tamper-evident container seal tracking, driver biometric check-ins, and 24/7 loading dock surveillance.",
    keyRisks: ["Cargo pilferage & fuel theft", "Unauthorized yard loitering"],
    solutions: ["Container tamper-seal recording", "Driver biometric checkpoints"],
    image: ASSETS.industries.logistics.url,
    gridSpan: "tall"
  },
  {
    id: "education",
    name: "Educational Institutions",
    headline: "Safe student gates and campus perimeter monitoring.",
    description: "Child-safe vetted personnel managing school gates, supervising bus loading, and screening campus visitors.",
    keyRisks: ["Unauthorized outsiders near school gates", "Chaotic student dispersal hours"],
    solutions: ["Parent pick-up identity authorization", "Dedicated school bus crossing guards"],
    image: ASSETS.industries.education.url,
    gridSpan: "normal"
  },
  {
    id: "events",
    name: "Events & Public Conclaves",
    headline: "Dynamic crowd cordon, stage barriers, and rapid evacuation.",
    description: "High-density crowd cordoning, DFMD/HHMD baggage screening, and rapid response units on standby.",
    keyRisks: ["Crush incidents & barricade surges", "Backstage & stage trespassing"],
    solutions: ["Multi-layer queue barricades & DFMD gates", "Quick-reaction teams on standby"],
    image: ASSETS.industries.events.url,
    gridSpan: "normal"
  },
  {
    id: "political",
    name: "VIP Summits & Rallies",
    headline: "Disciplined barricade defense and police coordination.",
    description: "Clear chains of command, rostrum perimeter sanitization, and continuous liaison with district police.",
    keyRisks: ["Unchecked rostrum access", "Sudden unvetted crowd surges"],
    solutions: ["Rostrum perimeter sanitization", "State police liaison & designated corridors"],
    image: ASSETS.industries.political.url,
    gridSpan: "normal"
  }
];

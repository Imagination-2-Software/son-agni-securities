import { ServiceItem } from '../types';
import { ASSETS } from './assets';

export const SERVICES_DATA: ServiceItem[] = [
  // CORE SECURITY
  {
    id: "manned-guarding",
    title: "Manned Guarding",
    category: "core",
    shortDescription: "Static perimeter guarding and visitor logging by disciplined personnel.",
    fullDescription: "Uniformed security guards providing visible deterrence, access control, visitor register management, and emergency first response.",
    features: [
      "Police-verified personnel",
      "Visitor & vehicle register management",
      "Fire-safety & emergency first response"
    ],
    image: ASSETS.services.mannedGuarding.url,
    iconName: "ShieldCheck",
    enabled: true,
    highlighted: true,
    deploymentTime: "24-48 Hours"
  },
  {
    id: "armed-security",
    title: "Armed Security",
    category: "core",
    shortDescription: "Licensed armed personnel for high-value assets and transit defense.",
    fullDescription: "Vetted armed officers with valid firearms licenses for cash escort, bullion protection, and high-threat installations.",
    features: [
      "Valid state firearms license",
      "Regular ballistic range evaluations",
      "De-escalation & tactical positioning"
    ],
    image: ASSETS.services.armedSecurity.url,
    iconName: "Crosshair",
    enabled: true,
    highlighted: false,
    deploymentTime: "On Verification"
  },
  {
    id: "corporate-security",
    title: "Corporate & Office Security",
    category: "core",
    shortDescription: "Lobby reception, badge verification, and turnstile access control.",
    fullDescription: "Executive front-of-house security balancing polished corporate decorum with rigorous badge authentication and floor sweeps.",
    features: [
      "Front-desk visitor management",
      "Turnstile & smart access oversight",
      "After-hours floor locking"
    ],
    image: ASSETS.services.corporateSecurity.url,
    iconName: "Building2",
    enabled: true,
    highlighted: true,
    deploymentTime: "24-48 Hours"
  },
  {
    id: "industrial-security",
    title: "Industrial & Factory Defense",
    category: "core",
    shortDescription: "Plant gate security, weighbridge logs, and material pass checks.",
    fullDescription: "Heavy-industry security covering material movement, weighbridge verification, shift frisking, and boundary fence watchtowers.",
    features: [
      "Weighbridge & cargo pass verification",
      "Shift-change metal detection frisking",
      "Boundary patrol & hazardous area control"
    ],
    image: ASSETS.services.industrialSecurity.url,
    iconName: "Factory",
    enabled: true,
    highlighted: true,
    deploymentTime: "24-48 Hours"
  },
  {
    id: "residential-security",
    title: "Residential Society Security",
    category: "core",
    shortDescription: "Gated community boom barriers, delivery screening, and night rounds.",
    fullDescription: "Peaceful community protection with app-based visitor verification, vehicle parking enforcement, and clock-in night patrols.",
    features: [
      "Boom barrier & vehicle RFID control",
      "Visitor & delivery pre-approval",
      "Hourly basement & perimeter night patrols"
    ],
    image: ASSETS.services.residentialSecurity.url,
    iconName: "Home",
    enabled: true,
    highlighted: false,
    deploymentTime: "24-48 Hours"
  },
  {
    id: "event-security",
    title: "Event & Crowd Control",
    category: "core",
    shortDescription: "Rapid event cordoning, DFMD screening, and stage protection.",
    fullDescription: "Scalable crowd marshals, metal detector gates, baggage screening, and VIP green room security for public gatherings and conclaves.",
    features: [
      "DFMD / HHMD entry frisking booths",
      "Backstage & VIP green room cordon",
      "Emergency exit & crowd route management"
    ],
    image: ASSETS.services.eventSecurity.url,
    iconName: "Users",
    enabled: true,
    highlighted: false,
    deploymentTime: "On-Demand"
  },
  {
    id: "vip-protection",
    title: "Executive & VIP Escort",
    category: "core",
    shortDescription: "Discreet close protection officers and transit security.",
    fullDescription: "Close protection officers (CPOs) trained in advance route reconnaissance, defensive positioning, and client confidentiality.",
    features: [
      "Route reconnaissance & threat checks",
      "Discreet personal executive escort",
      "Strict confidentiality & NDAs"
    ],
    image: ASSETS.services.vipProtection.url,
    iconName: "UserCheck",
    enabled: true,
    highlighted: false,
    deploymentTime: "Prior Notice"
  },

  // SPECIALIZED SECURITY
  {
    id: "hospital-security",
    title: "Healthcare & Hospitals",
    category: "specialized",
    shortDescription: "Emergency triage security, casualty bays, and doctor protection.",
    fullDescription: "Trained hospital security de-escalating tense emergency rooms, keeping ambulance bays open, and preventing unauthorized ward ingress.",
    features: [
      "Casualty & triage de-escalation",
      "Ambulance bay clearance",
      "ICU & neonatal access restriction"
    ],
    image: ASSETS.services.hospitalSecurity.url,
    iconName: "Activity",
    enabled: true,
    highlighted: true,
    deploymentTime: "24-48 Hours"
  },
  {
    id: "retail-mall-security",
    title: "Retail & Shopping Malls",
    category: "specialized",
    shortDescription: "Loss prevention, shoplifting mitigation, and parking control.",
    fullDescription: "Uniformed foot patrols and plainclothes loss prevention officers managing customer safety, EAS alarms, and parking basements.",
    features: [
      "EAS anti-theft tag alarm response",
      "Atrium & escalator crowd safety",
      "Multi-deck basement vehicle regulation"
    ],
    image: ASSETS.services.retailSecurity.url,
    iconName: "ShoppingBag",
    enabled: true,
    highlighted: false,
    deploymentTime: "48 Hours"
  },
  {
    id: "hotel-hospitality-security",
    title: "Hotels & Hospitality",
    category: "specialized",
    shortDescription: "Refined guest arrival screening and banquet security.",
    fullDescription: "Polished security presence safeguarding luxury hotels and resorts with discreet baggage screening and guest decorum.",
    features: [
      "Luggage & vehicle boot screening",
      "Banquet & wedding crowd oversight",
      "Discreet floor keycard audits"
    ],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    iconName: "Hotel",
    enabled: true,
    highlighted: false,
    deploymentTime: "48 Hours"
  },
  {
    id: "warehouse-logistics-security",
    title: "Warehouses & Logistics",
    category: "specialized",
    shortDescription: "Cargo container seal audits, truck dock logs, and yard security.",
    fullDescription: "Supply chain loss prevention verifying tamper-evident seals, driver identity credentials, and yard perimeters.",
    features: [
      "Container tamper-seal recording",
      "Driver biometric check-in",
      "24/7 exterior yard perimeter patrols"
    ],
    image: ASSETS.services.warehouseSecurity.url,
    iconName: "Truck",
    enabled: true,
    highlighted: false,
    deploymentTime: "48 Hours"
  },
  {
    id: "education-institution-security",
    title: "Educational Campuses",
    category: "specialized",
    shortDescription: "Safe student gates, school bus loading, and perimeter defense.",
    fullDescription: "Child-safety vetted guards managing school dispersal gates, verifying visitor identities, and safeguarding student zones.",
    features: [
      "Strict parent pick-up pass checks",
      "School bus bay traffic regulation",
      "Unauthorized campus loitering prevention"
    ],
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80",
    iconName: "GraduationCap",
    enabled: true,
    highlighted: false,
    deploymentTime: "48 Hours"
  },
  {
    id: "political-event-security",
    title: "Conclaves & VIP Gatherings",
    category: "specialized",
    shortDescription: "Barricade management, stage sanitization, and police liaison.",
    fullDescription: "Experienced crowd managers coordinating multi-tier queuing, rostrum sanitization, and state police liaison during conventions.",
    features: [
      "Multi-layer barricade enforcement",
      "Rostrum & VIP stage sanitization",
      "District administration liaison"
    ],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
    iconName: "Megaphone",
    enabled: true,
    highlighted: false,
    deploymentTime: "Scheduled"
  },

  // TECHNOLOGY & SUPPORT
  {
    id: "cctv-surveillance",
    title: "CCTV & Video Command",
    category: "tech",
    shortDescription: "Remote camera monitoring, tripwire alerts, and incident archives.",
    fullDescription: "Integrating physical guards with electronic eyes through video monitoring, motion tripwire tracking, and incident logging.",
    features: [
      "24/7 remote video wall surveillance",
      "Perimeter tripwire breach alerts",
      "Digital incident archive retrieval"
    ],
    image: ASSETS.services.cctvElectronic.url,
    iconName: "Camera",
    enabled: true,
    highlighted: true,
    deploymentTime: "3-5 Days"
  },
  {
    id: "access-control-systems",
    title: "Smart Access & Turnstiles",
    category: "tech",
    shortDescription: "Biometric attendance, RFID barriers, and digital visitor registers.",
    fullDescription: "Restricting physical access through biometric turnstiles, automated vehicle boom barriers, and cloud visitor logging.",
    features: [
      "Biometric facial & RFID turnstiles",
      "Automated vehicle boom barriers",
      "OTP-verified digital visitor logs"
    ],
    image: ASSETS.services.accessControl.url,
    iconName: "KeyRound",
    enabled: true,
    highlighted: false,
    deploymentTime: "On Assessment"
  },
  {
    id: "fire-safety-support",
    title: "Fire & Safety Marshals",
    category: "tech",
    shortDescription: "Extinguisher inspection, evacuation drills, and hazard audits.",
    fullDescription: "Trained guards certified in initial fire response, operating hydrants, and conducting structured evacuation drills.",
    features: [
      "Hydrant & extinguisher audits",
      "Orderly emergency evacuation drills",
      "Local fire tender coordination"
    ],
    image: ASSETS.services.fireSafety.url,
    iconName: "Flame",
    enabled: true,
    highlighted: false,
    deploymentTime: "Available"
  },
  {
    id: "security-risk-assessment",
    title: "Security Risk Survey",
    category: "tech",
    shortDescription: "On-site vulnerability mapping, blind-spot audits, and custom SOPs.",
    fullDescription: "Comprehensive vulnerability survey analyzing entry points, perimeter weaknesses, lighting gaps, and duty rosters.",
    features: [
      "Perimeter & lighting vulnerability audit",
      "Blind-spot camera repositioning plan",
      "Custom Site Post Orders & SOPs"
    ],
    image: ASSETS.controlRoom.url,
    iconName: "FileCheck",
    enabled: true,
    highlighted: true,
    deploymentTime: "Immediate"
  },
  {
    id: "mobile-patrolling",
    title: "Mobile Field Supervision",
    category: "tech",
    shortDescription: "Unannounced night patrol rounds and rapid guard replacement.",
    fullDescription: "Area Patrol Officers conducting random nocturnal checks across posts to ensure wakeful alertness and strict SOP execution.",
    features: [
      "Randomized nocturnal post inspections",
      "Instant relief guard replacement",
      "Daily digital supervisor logbooks"
    ],
    image: ASSETS.hero.url,
    iconName: "Car",
    enabled: true,
    highlighted: false,
    deploymentTime: "Scheduled"
  }
];

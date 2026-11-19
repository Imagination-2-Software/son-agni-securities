// Centralized Asset Registry with high-resolution, thematic stock photography
// Every asset has a resilient fallback SVG and descriptive alt text for accessibility

export interface AssetRecord {
  url: string;
  fallbackGradient: string;
  alt: string;
}

export const ASSETS = {
  hero: {
    url: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=2000&q=85",
    fallbackGradient: "from-zinc-950 via-zinc-900 to-red-950",
    alt: "Professional security guard on vigilant night patrol surveillance at high-security installation",
  },
  heroBadge: {
    url: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80",
    fallbackGradient: "from-neutral-900 to-red-950",
    alt: "High-tech security control room monitors and surveillance interface",
  },
  aboutTeam: {
    url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    fallbackGradient: "from-zinc-900 to-black",
    alt: "SON AGNI executive security operations team and field supervisors",
  },
  controlRoom: {
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    fallbackGradient: "from-zinc-950 via-red-950/20 to-black",
    alt: "24/7 CCTV surveillance command center with multi-screen monitoring",
  },
  services: {
    mannedGuarding: {
      url: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-zinc-900 to-red-950",
      alt: "Professional uniformed manned security guard at corporate entrance",
    },
    armedSecurity: {
      url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-black to-zinc-900",
      alt: "Authorized armed security officer providing perimeter asset deterrence",
    },
    corporateSecurity: {
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-zinc-900 to-zinc-950",
      alt: "Modern corporate glass skyscraper entrance with visitor badge reception",
    },
    industrialSecurity: {
      url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-stone-900 to-red-950",
      alt: "Heavy manufacturing industrial plant gate with vehicular cargo scanning",
    },
    residentialSecurity: {
      url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-zinc-900 to-neutral-900",
      alt: "Gated luxury residential community entrance with boom barrier check",
    },
    eventSecurity: {
      url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-red-950 to-black",
      alt: "Large public event crowd management and stage security cordon",
    },
    vipProtection: {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-neutral-950 to-black",
      alt: "Executive protection officer escorting dignitary during transit",
    },
    hospitalSecurity: {
      url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-slate-900 to-red-950",
      alt: "Hospital emergency bay entrance and patient triage protection",
    },
    retailSecurity: {
      url: "https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-zinc-900 to-black",
      alt: "High-end shopping mall atrium with security personnel on foot patrol",
    },
    warehouseSecurity: {
      url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-stone-950 to-zinc-900",
      alt: "Logistics distribution warehouse loading docks with cargo checkpoint",
    },
    cctvElectronic: {
      url: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-neutral-950 to-red-950/40",
      alt: "High-definition PTZ security cameras and real-time electronic monitoring",
    },
    accessControl: {
      url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-zinc-950 to-black",
      alt: "Biometric and RFID access control turnstiles at corporate facility",
    },
    fireSafety: {
      url: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1000&q=80",
      fallbackGradient: "from-red-950 to-zinc-950",
      alt: "Certified fire safety marshal inspecting emergency hydrants",
    },
  },
  industries: {
    residential: {
      url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      alt: "Gated housing societies and residential towers in urban India",
    },
    healthcare: {
      url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
      alt: "Indian multi-specialty hospitals and emergency ambulance trauma bays",
    },
    industrial: {
      url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
      alt: "Manufacturing plants, steel fabrication, and industrial parks in Uttar Pradesh",
    },
    corporate: {
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      alt: "IT parks, corporate head offices, and financial hubs",
    },
    retail: {
      url: "https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&w=1200&q=80",
      alt: "Shopping malls, luxury retail showrooms, and commercial plazas",
    },
    education: {
      url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
      alt: "University campuses, international schools, and coaching institutions",
    },
    hospitality: {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      alt: "Heritage luxury hotels, banquet resorts, and premium clubs",
    },
    logistics: {
      url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
      alt: "Inland container depots, supply chain hubs, and freight warehouses",
    },
    events: {
      url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
      alt: "High-density public rallies, political gatherings, and stadium events",
    },
    political: {
      url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
      alt: "Public conclaves, VIP rostrums, and political convention perimeters",
    }
  },
  personnel: [
    {
      id: "guard-officer",
      title: "Senior Security Guard",
      designation: "Gate & Access Marshal",
      category: "Perimeter Security",
      description: "Trained in access verification, electronic visitor register management, and vigilant physical perimeter patrols.",
      trainingSpecs: ["Drill & Turnout Certified", "First-Responder Fire Drill", "Visitor Log Protocol"],
      image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "field-supervisor",
      title: "Area Patrol Supervisor",
      designation: "Shift Operations Lead",
      category: "Command & Supervision",
      description: "Ex-servicemen and senior security professionals conducting unannounced post inspections, roster verification, and instant incident escalation.",
      trainingSpecs: ["Crisis Management Trained", "Night Patrol Leadership", "Incident Reporting (FIR/GD Assistance)"],
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "armed-escort",
      title: "Armed Protection Officer",
      designation: "High-Value Asset Guard",
      category: "Armed Security",
      description: "Licensed firearm holders with certified weapon-handling evaluations, deployed for banking transit, bullion, and critical industrial cash points.",
      trainingSpecs: ["Valid State Arms Licensee", "Ballistic Discipline Evaluated", "Defensive Positioning"],
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "cctv-controller",
      title: "Electronic Surveillance Specialist",
      designation: "Control Room Controller",
      category: "Technology Support",
      description: "Real-time video analytics monitor trained in perimeter tripwires, blind spot awareness, and continuous remote threat logging.",
      trainingSpecs: ["VMS Command Certified", "Tripwire & Motion Triage", "Rapid Radio Dispatch"],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
    }
  ]
};

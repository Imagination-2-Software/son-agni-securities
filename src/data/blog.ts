export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  image: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "psara-compliance-guide",
    title: "PSARA Compliance in Uttar Pradesh: Mandatory Standards for Enterprises",
    category: "Regulatory Advisory",
    date: "November 2026",
    readTime: "3 min read",
    summary: "Key statutory mandates governing private security deployment under the PSARA Act 2005, controlling authority approvals, and minimum wage adherence.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "industrial-gate-weighbridge-sops",
    title: "Industrial Gate & Weighbridge SOPs: Eliminating Inventory Shrinkage",
    category: "Industrial Defense",
    date: "October 2026",
    readTime: "4 min read",
    summary: "How structured gate pass reconciliation, weighbridge supervision, and shift frisking prevent cargo pilferage in heavy manufacturing plants.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "access-control-gated-communities",
    title: "Access Control Best Practices for High-Density Gated Communities",
    category: "Residential Security",
    date: "September 2026",
    readTime: "3 min read",
    summary: "Integrating digital visitor management, automated boom barriers, and nocturnal guard patrolling for multi-tower housing societies.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
  },
];

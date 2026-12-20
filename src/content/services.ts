/**
 * Services as listed in the client's brief. Deliverables reproduce the client's
 * own item lists. Process steps are generic descriptions of method, not claims.
 */
import type { PlaceholderTone, PlaceholderVariant } from "@/components/media/PlaceholderFrame";
import type { EnquiryCategory } from "@/lib/validations";

export type Service = {
  slug: string;
  title: string;
  kicker: string;
  intro: string;
  deliverables: string[];
  process: { title: string; text: string }[];
  variant: PlaceholderVariant;
  tone: PlaceholderTone;
  quoteService: EnquiryCategory;
  /** Primary destination for this service on the site. */
  primary: { label: string; href: string };
  relatedProjects: string[];
};

export const services: Service[] = [
  {
    slug: "machinery-hire",
    title: "Building and construction machinery hire",
    kicker: "Plant hire",
    intro: "Equipment for foundations, concrete work, compaction, access and power. Tell us what you need, for how long and where, and we confirm availability and delivery.",
    deliverables: ["Excavators", "Concrete mixers", "Bulldozers", "Wheel loaders", "Compactors and rollers", "Scaffolding", "Concrete vibrators", "Generators", "Tower cranes", "Other construction equipment"],
    process: [
      { title: "Tell us the job", text: "Share the machine, dates and site location." },
      { title: "Availability and rate", text: "We confirm what is available and quote for the hire." },
      { title: "Delivery", text: "Arrangements for getting the equipment to your site." },
      { title: "On site", text: "Hire runs for the agreed period, with support if issues arise." },
    ],
    variant: "machine", tone: "dusk", quoteService: "machinery-hire",
    primary: { label: "Browse machinery", href: "/machinery-hire" },
    relatedProjects: ["demo-project-two"],
  },
  {
    slug: "architectural-plans",
    title: "Architectural plans",
    kicker: "Plans and design",
    intro: "Ready-to-use house plans you can browse, enquire about or buy online, and custom architectural designs drawn around your plot and brief.",
    deliverables: ["Residential house plans", "2-bedroom house plans", "3-bedroom house plans", "4-bedroom house plans", "Commercial building plans", "Apartments and maisonettes", "Custom architectural designs"],
    process: [
      { title: "Brief", text: "Your plot, budget, household and the way you want to live." },
      { title: "Concept", text: "Massing and plan options to react to." },
      { title: "Develop", text: "Spaces, materials and structure refined together." },
      { title: "Document", text: "Drawings prepared for approvals and builders." },
    ],
    variant: "villa", tone: "stone", quoteService: "custom-design",
    primary: { label: "Browse house plans", href: "/house-plans" },
    relatedProjects: ["demo-project-one", "demo-project-three"],
  },
  {
    slug: "3d-designs",
    title: "3D architectural designs",
    kicker: "Visualisation",
    intro: "See the building before it is built. Exterior and interior visualisation, realistic renders, landscape views and walkthrough animations.",
    deliverables: ["3D exterior visualisation", "3D interior designs", "Realistic house renders", "Landscape visualisation", "Walkthrough animations", "Building presentation models"],
    process: [
      { title: "Receive drawings", text: "We work from your plans or sketches." },
      { title: "Model", text: "A 3D model is built and checked against the drawings." },
      { title: "Render", text: "Materials, lighting and landscape are applied." },
      { title: "Deliver", text: "Stills, animations or presentation material in agreed formats." },
    ],
    variant: "interior", tone: "clay", quoteService: "3d-design",
    primary: { label: "View 3D portfolio", href: "/3d-designs" },
    relatedProjects: ["demo-project-one"],
  },
  {
    slug: "construction-consultancy",
    title: "Construction consultancy",
    kicker: "Advice and management",
    intro: "Independent guidance before and during construction: from design consultation and planning to cost and material estimates and project management.",
    deliverables: ["Building design consultation", "Project planning", "Construction cost estimates", "Material estimates", "Project management"],
    process: [
      { title: "Understand", text: "We review your project, site and goals." },
      { title: "Plan", text: "Scope, sequence and responsibilities are set out." },
      { title: "Estimate", text: "Costs and materials are estimated against the plan." },
      { title: "Manage", text: "Ongoing coordination between design intent, programme and site." },
    ],
    variant: "tower", tone: "ivory", quoteService: "consultancy",
    primary: { label: "Request a quote", href: "/get-a-quote?service=consultancy" },
    relatedProjects: ["demo-project-two"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

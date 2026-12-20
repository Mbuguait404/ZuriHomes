/**
 * DEMO CONTENT, development only.
 * None of this is real client work. Plans/projects shown here are flagged
 * "Demo" in the UI. Replace with real data (database for plans; this folder
 * for projects/services) once the client supplies it.
 */
import type { PlaceholderTone, PlaceholderVariant } from "@/components/media/PlaceholderFrame";

export type DemoPlan = {
  slug: string;
  reference: string;
  title: string;
  category: string;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  areaSqm: number;
  variant: PlaceholderVariant;
  tone: PlaceholderTone;
};

export const demoPlans: DemoPlan[] = [
  { slug: "demo-modern-maisonette", reference: "HP001", title: "Modern Maisonette", category: "Maisonette", bedrooms: 4, bathrooms: 4, floors: 2, areaSqm: 240, variant: "villa", tone: "dusk" },
  { slug: "demo-courtyard-bungalow", reference: "HP002", title: "Courtyard Bungalow", category: "Bungalow", bedrooms: 3, bathrooms: 2, floors: 1, areaSqm: 165, variant: "courtyard", tone: "stone" },
  { slug: "demo-terrace-villa", reference: "HP003", title: "Terrace Villa", category: "Villa", bedrooms: 5, bathrooms: 5, floors: 2, areaSqm: 360, variant: "villa", tone: "clay" },
];

export type DemoService = {
  slug: string;
  title: string;
  summary: string;
  variant: PlaceholderVariant;
  tone: PlaceholderTone;
};

/**
 * Services as listed in the client's brief (provisional, awaiting written
 * confirmation). Only these four groups are shown on the site.
 */
export const demoServices: DemoService[] = [
  { slug: "machinery-hire", title: "Machinery & plant hire", summary: "Earthmoving, concrete, compaction and access equipment for building and civil works, available on request.", variant: "machine", tone: "dusk" },
  { slug: "architectural-plans", title: "Architectural plans", summary: "Residential and commercial house plans, apartments and maisonettes, or a custom design drawn for your plot.", variant: "villa", tone: "stone" },
  { slug: "3d-designs", title: "3D architectural designs", summary: "Exterior and interior visualisation, realistic renders, landscape views and walkthrough animations.", variant: "interior", tone: "clay" },
  { slug: "construction-consultancy", title: "Construction consultancy", summary: "Design consultation, project planning, cost and material estimates, and project management.", variant: "tower", tone: "ivory" },
];

/**
 * Services from our original assumptions that the client did NOT list.
 * Kept for reference; not rendered. Re-enable only if the client confirms.
 */
export const optionalServices: DemoService[] = [
  { slug: "structural-engineering", title: "Structural engineering", summary: "Structure that supports the architecture rather than competing with it.", variant: "plan", tone: "stone" },
  { slug: "interior-design", title: "Interior design", summary: "Material, light and furniture resolved as part of the building, not added afterwards.", variant: "interior", tone: "clay" },
  { slug: "renovation", title: "Renovation & remodelling", summary: "Reworking existing buildings to suit how you live now.", variant: "interior", tone: "stone" },
];

export type DemoProject = {
  slug: string;
  title: string;
  location: string;
  type: string;
  variant: PlaceholderVariant;
  tone: PlaceholderTone;
};

export const demoProjects: DemoProject[] = [
  { slug: "demo-project-one", title: "Demo Project One", location: "Location to be confirmed", type: "Residential", variant: "villa", tone: "stone" },
  { slug: "demo-project-two", title: "Demo Project Two", location: "Location to be confirmed", type: "Commercial", variant: "tower", tone: "dusk" },
  { slug: "demo-project-three", title: "Demo Project Three", location: "Location to be confirmed", type: "Residential", variant: "courtyard", tone: "clay" },
];

export const processSteps = [
  { title: "Brief", text: "We listen first: your site, budget, household and the way you want to live." },
  { title: "Concept", text: "Massing, plan and light are explored as options you can react to." },
  { title: "Develop", text: "The chosen direction is refined: spaces, materials, structure and services." },
  { title: "Document", text: "Drawings and specifications are prepared for approvals and for builders." },
  { title: "Build", text: "Guidance on procurement and on-site decisions through to completion." },
];

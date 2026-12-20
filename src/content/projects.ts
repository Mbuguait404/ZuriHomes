/** DEMO projects. Replace with real projects, photography and permissions. */
import type { PlaceholderTone, PlaceholderVariant } from "@/components/media/PlaceholderFrame";

export type ProjectStatus = "Completed" | "Ongoing";
export type Project = {
  slug: string;
  title: string;
  location: string;
  type: string;
  status: ProjectStatus;
  description: string[];
  details: { label: string; value: string }[];
  services: string[];
  variant: PlaceholderVariant;
  tone: PlaceholderTone;
};

export const projects: Project[] = [
  { slug: "demo-project-one", title: "Demo Project One", location: "Location to be confirmed", type: "Residential", status: "Completed", description: ["Placeholder project description. A real description, photographs and design details will be supplied by the client.", "Use this space for the brief, the site and the key design decisions."], details: [{ label: "Type", value: "Residential" }, { label: "Status", value: "Completed" }, { label: "Year", value: "To be confirmed" }], services: ["architectural-plans", "3d-designs"], variant: "villa", tone: "stone" },
  { slug: "demo-project-two", title: "Demo Project Two", location: "Location to be confirmed", type: "Commercial", status: "Ongoing", description: ["Placeholder project description for a commercial building currently under construction.", "Use this space for the scope of work and the equipment or consultancy involved."], details: [{ label: "Type", value: "Commercial" }, { label: "Status", value: "Ongoing" }, { label: "Year", value: "To be confirmed" }], services: ["construction-consultancy", "machinery-hire"], variant: "tower", tone: "dusk" },
  { slug: "demo-project-three", title: "Demo Project Three", location: "Location to be confirmed", type: "Residential", status: "Completed", description: ["Placeholder project description for a courtyard-style home.", "Use this space for the design approach, materials and outcomes."], details: [{ label: "Type", value: "Residential" }, { label: "Status", value: "Completed" }, { label: "Year", value: "To be confirmed" }], services: ["architectural-plans"], variant: "courtyard", tone: "clay" },
  { slug: "demo-project-four", title: "Demo Project Four", location: "Location to be confirmed", type: "Residential", status: "Ongoing", description: ["Placeholder description for a family home under construction.", "Use this space for progress updates, the equipment used and the services provided."], details: [{ label: "Type", value: "Residential" }, { label: "Status", value: "Ongoing" }, { label: "Year", value: "To be confirmed" }], services: ["architectural-plans", "machinery-hire"], variant: "villa", tone: "dusk" },
  { slug: "demo-project-five", title: "Demo Project Five", location: "Location to be confirmed", type: "Commercial", status: "Completed", description: ["Placeholder description for a completed commercial block.", "Use this space for the brief, the programme and the outcome."], details: [{ label: "Type", value: "Commercial" }, { label: "Status", value: "Completed" }, { label: "Year", value: "To be confirmed" }], services: ["construction-consultancy", "3d-designs"], variant: "tower", tone: "stone" },
  { slug: "demo-project-six", title: "Demo Project Six", location: "Location to be confirmed", type: "Residential", status: "Completed", description: ["Placeholder description for a compact bungalow.", "Use this space for the design approach, materials and client feedback."], details: [{ label: "Type", value: "Residential" }, { label: "Status", value: "Completed" }, { label: "Year", value: "To be confirmed" }], services: ["architectural-plans", "3d-designs"], variant: "courtyard", tone: "ivory" },
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

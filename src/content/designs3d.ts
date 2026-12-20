/** SAMPLE 3D portfolio items. Replace with the client's real renders and video links. */
import type { PlaceholderTone, PlaceholderVariant } from "@/components/media/PlaceholderFrame";

export const designCategories = ["Exterior", "Interior", "Landscape", "Walkthrough", "Models"] as const;
export type DesignCategory = (typeof designCategories)[number];

export type Design3D = {
  id: string;
  title: string;
  category: DesignCategory;
  variant: PlaceholderVariant;
  tone: PlaceholderTone;
  ratio: "tall" | "wide" | "square";
  /** For walkthroughs: a YouTube/Vimeo link supplied by the client. */
  videoUrl?: string;
};

export const designs3d: Design3D[] = [
  { id: "d1", title: "Modern villa, front view", category: "Exterior", variant: "villa", tone: "dusk", ratio: "wide" },
  { id: "d2", title: "Open-plan living room", category: "Interior", variant: "interior", tone: "stone", ratio: "tall" },
  { id: "d3", title: "Courtyard bungalow", category: "Exterior", variant: "courtyard", tone: "clay", ratio: "wide" },
  { id: "d4", title: "Garden and terrace", category: "Landscape", variant: "courtyard", tone: "stone", ratio: "square" },
  { id: "d5", title: "Apartment block at dusk", category: "Exterior", variant: "tower", tone: "dusk", ratio: "tall" },
  { id: "d6", title: "Kitchen and dining", category: "Interior", variant: "interior", tone: "clay", ratio: "wide" },
  { id: "d7", title: "House walkthrough", category: "Walkthrough", variant: "villa", tone: "stone", ratio: "wide" },
  { id: "d8", title: "Site massing model", category: "Models", variant: "plan", tone: "ivory", ratio: "square" },
  { id: "d9", title: "Master bedroom suite", category: "Interior", variant: "interior", tone: "dusk", ratio: "tall" },
  { id: "d10", title: "Commercial block, street view", category: "Exterior", variant: "tower", tone: "stone", ratio: "wide" },
  { id: "d11", title: "Courtyard landscape plan", category: "Landscape", variant: "courtyard", tone: "dusk", ratio: "wide" },
  { id: "d12", title: "Apartment block model", category: "Models", variant: "tower", tone: "ivory", ratio: "square" },
];

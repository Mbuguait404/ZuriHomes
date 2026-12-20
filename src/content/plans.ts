/**
 * HOUSE-PLAN CATALOGUE: DEMO DATA.
 *
 * Every plan below is a development placeholder (isDemo: true). Names,
 * dimensions, rooms and prices are SAMPLE values so the catalogue, filters
 * and checkout can be exercised. They are NOT real designs. Replace with the
 * client's real plans (renders, drawings, areas, plot sizes, prices).
 * Never present placeholder drawings as construction-ready documents.
 */
import type { PlaceholderTone, PlaceholderVariant } from "@/components/media/PlaceholderFrame";

export const planCategories = [
  { slug: "bungalows", name: "Bungalows" },
  { slug: "maisonettes", name: "Maisonettes" },
  { slug: "villas", name: "Villas" },
  { slug: "apartments", name: "Apartments" },
  { slug: "commercial", name: "Commercial buildings" },
  { slug: "institutional", name: "Institutional buildings" },
] as const;
export type PlanCategorySlug = (typeof planCategories)[number]["slug"];
export const categoryName = (slug: string) => planCategories.find((c) => c.slug === slug)?.name ?? slug;

export type PlanFile = { name: string; path: string };
export type PlanPackage = {
  id: string;
  name: string;
  description: string;
  /** null = enquiry only (not purchasable online). */
  priceKes: number | null;
  /** Files live in /private-files (never /public) and are served via signed URLs. */
  files: PlanFile[];
};

export type PlanImage = { variant: PlaceholderVariant; tone: PlaceholderTone; alt: string; caption: string };

export type Plan = {
  slug: string;
  reference: string;
  title: string;
  category: PlanCategorySlug;
  style: string;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  areaSqm: number;
  plot?: { widthM: number; depthM: number };
  summary: string;
  description: string[];
  variant: PlaceholderVariant;
  tone: PlaceholderTone;
  featured?: boolean;
  /** ISO date, used for "newest" sorting. */
  addedOn: string;
  isDemo: boolean;
  packages: PlanPackage[];
  gallery: PlanImage[];
  drawings: { label: string; alt: string }[];
};

const demoFile: PlanFile[] = [{ name: "demo-sample.txt", path: "demo/demo-sample.txt" }];

const pkg = (ref: string, price: number | null, extra?: Partial<PlanPackage>): PlanPackage[] => [
  {
    id: `${ref.toLowerCase()}-drawings`,
    name: "Architectural drawing set",
    description: "Floor plans, elevations and sections as a digital download. Sample package for development.",
    priceKes: price,
    files: price ? demoFile : [],
    ...extra,
  },
  {
    id: `${ref.toLowerCase()}-full`,
    name: "Drawings with bill of quantities",
    description: "Everything in the drawing set plus a bill of quantities. Available on request.",
    priceKes: null,
    files: [],
  },
];

const gallery = (title: string, variant: PlaceholderVariant, tone: PlaceholderTone): PlanImage[] => [
  { variant, tone, alt: `Placeholder front elevation of ${title}`, caption: "Exterior render (placeholder)" },
  { variant: "interior", tone: "stone", alt: `Placeholder interior study for ${title}`, caption: "Living area (placeholder)" },
  { variant: variant === "tower" ? "courtyard" : "tower", tone: "dusk", alt: `Placeholder alternate view of ${title}`, caption: "Alternate view (placeholder)" },
];

const drawings = (title: string, floors: number) => [
  ...Array.from({ length: floors }, (_, i) => ({
    label: floors === 1 ? "Floor plan" : i === 0 ? "Ground floor plan" : `Floor plan, level ${i + 1}`,
    alt: `Placeholder floor plan drawing for ${title}`,
  })),
  { label: "Front elevation", alt: `Placeholder elevation drawing for ${title}` },
];

type Seed = Omit<Plan, "gallery" | "drawings" | "isDemo" | "packages"> & { price: number | null };

const seeds: Seed[] = [
  { slug: "demo-modern-maisonette", reference: "HP001", title: "Modern Maisonette", category: "maisonettes", style: "Contemporary", bedrooms: 4, bathrooms: 4, floors: 2, areaSqm: 240, plot: { widthM: 18, depthM: 25 }, summary: "A two-storey family home with a cantilevered upper floor and a double-height living space.", description: ["A compact footprint with generous volume. Living and dining spaces open to a rear garden, with bedrooms grouped on the upper floor.", "Timber-look fins screen the upper level from the afternoon sun while keeping the elevation calm and rhythmic."], variant: "villa", tone: "dusk", featured: true, addedOn: "2026-06-01", price: 18000 },
  { slug: "demo-courtyard-bungalow", reference: "HP002", title: "Courtyard Bungalow", category: "bungalows", style: "Minimalist", bedrooms: 3, bathrooms: 2, floors: 1, areaSqm: 165, plot: { widthM: 20, depthM: 22 }, summary: "A single-storey home arranged around a sheltered courtyard.", description: ["Rooms open onto a central courtyard that brings light and ventilation deep into the plan.", "A long, low roof line and a regular column rhythm give the house a quiet, horizontal presence."], variant: "courtyard", tone: "stone", featured: true, addedOn: "2026-05-12", price: 14000 },
  { slug: "demo-terrace-villa", reference: "HP003", title: "Terrace Villa", category: "villas", style: "Modern tropical", bedrooms: 5, bathrooms: 5, floors: 2, areaSqm: 360, plot: { widthM: 25, depthM: 30 }, summary: "A five-bedroom villa with wide terraces on both floors.", description: ["Deep terraces extend the living areas outdoors and shade the glazing beneath.", "Suited to larger plots where privacy and outdoor living are priorities."], variant: "villa", tone: "clay", featured: true, addedOn: "2026-04-20", price: null },
  { slug: "demo-compact-bungalow", reference: "HP004", title: "Compact Bungalow", category: "bungalows", style: "Minimalist", bedrooms: 2, bathrooms: 1, floors: 1, areaSqm: 96, plot: { widthM: 15, depthM: 18 }, summary: "An efficient two-bedroom home for smaller plots.", description: ["A clear, economical plan with no wasted circulation.", "Designed to be extended later if the household grows."], variant: "courtyard", tone: "ivory", addedOn: "2026-03-08", price: 9500 },
  { slug: "demo-garden-maisonette", reference: "HP005", title: "Garden Maisonette", category: "maisonettes", style: "Contemporary", bedrooms: 3, bathrooms: 3, floors: 2, areaSqm: 190, plot: { widthM: 16, depthM: 22 }, summary: "A three-bedroom maisonette with a landscaped garden frontage.", description: ["Ground-floor living spaces connect directly to the garden; bedrooms sit above.", "A simple structural grid keeps the build straightforward."], variant: "villa", tone: "stone", addedOn: "2026-02-15", price: null },
  { slug: "demo-apartment-block", reference: "HP006", title: "Apartment Block", category: "apartments", style: "Contemporary", bedrooms: 2, bathrooms: 2, floors: 4, areaSqm: 620, plot: { widthM: 24, depthM: 30 }, summary: "A four-storey block of two-bedroom apartments around a shared stair core.", description: ["Repeating floors with a central core give an efficient, buildable layout.", "Bedroom counts shown are per apartment."], variant: "tower", tone: "dusk", addedOn: "2026-01-30", price: null },
  { slug: "demo-mixed-use-block", reference: "HP007", title: "Mixed-Use Commercial Block", category: "commercial", style: "Contemporary", bedrooms: 0, bathrooms: 4, floors: 3, areaSqm: 540, plot: { widthM: 22, depthM: 28 }, summary: "Ground-floor retail with two floors of offices above.", description: ["Active street frontage at ground level, flexible open floors above.", "Services and toilets are stacked for economy."], variant: "tower", tone: "stone", addedOn: "2025-12-10", price: null },
  { slug: "demo-community-clinic", reference: "HP008", title: "Community Clinic", category: "institutional", style: "Minimalist", bedrooms: 0, bathrooms: 3, floors: 1, areaSqm: 280, plot: { widthM: 26, depthM: 30 }, summary: "A single-storey clinic with consulting rooms around a covered waiting court.", description: ["A calm, legible plan with clear separation between public and clinical areas.", "Deep verandas provide shade and weather protection."], variant: "courtyard", tone: "dusk", addedOn: "2025-11-02", price: null },
  { slug: "demo-executive-bungalow", reference: "HP009", title: "Executive Bungalow", category: "bungalows", style: "Classic", bedrooms: 4, bathrooms: 3, floors: 1, areaSqm: 210, plot: { widthM: 24, depthM: 26 }, summary: "A spacious four-bedroom bungalow with a formal entrance and a covered veranda.", description: ["A single-storey plan with a clear split between living areas and a bedroom wing, ideal for families who prefer no stairs.", "A deep veranda wraps the front and side, giving shade and a place to sit outdoors."], variant: "courtyard", tone: "clay", addedOn: "2026-07-05", price: 16000 },
  { slug: "demo-urban-townhouse", reference: "HP010", title: "Urban Townhouse", category: "maisonettes", style: "Contemporary", bedrooms: 3, bathrooms: 3, floors: 3, areaSqm: 205, plot: { widthM: 10, depthM: 20 }, summary: "A narrow three-storey townhouse for tight urban plots.", description: ["Stacked floors make the most of a narrow plot, with a rooftop terrace above the third floor.", "Party walls and a compact footprint keep the structure simple and economical."], variant: "tower", tone: "stone", addedOn: "2026-07-20", price: null },
  { slug: "demo-hillside-villa", reference: "HP011", title: "Hillside Villa", category: "villas", style: "Modern tropical", bedrooms: 4, bathrooms: 4, floors: 2, areaSqm: 310, plot: { widthM: 28, depthM: 32 }, summary: "A split-level villa designed to follow a gentle slope.", description: ["Floors step with the land to reduce cut and fill, opening living spaces to the view.", "Large overhangs shade the glazing and shelter the terraces."], variant: "villa", tone: "dusk", addedOn: "2026-08-10", price: null },
  { slug: "demo-retail-arcade", reference: "HP012", title: "Retail Arcade", category: "commercial", style: "Minimalist", bedrooms: 0, bathrooms: 6, floors: 2, areaSqm: 450, plot: { widthM: 30, depthM: 25 }, summary: "A two-storey arcade of small shop units around a shaded central walkway.", description: ["Ground-floor shops open onto a covered walkway; the upper floor holds offices and storage.", "Repeating bays keep the structure and services straightforward to build."], variant: "courtyard", tone: "ivory", addedOn: "2026-08-25", price: null },
];

export const plans: Plan[] = seeds.map(({ price, ...p }) => ({
  ...p,
  isDemo: true,
  packages: pkg(p.reference, price),
  gallery: gallery(p.title, p.variant, p.tone),
  drawings: drawings(p.title, p.floors),
}));

export const planStyles = Array.from(new Set(plans.map((p) => p.style))).sort();
export const getPlan = (slug: string) => plans.find((p) => p.slug === slug);
export const getPlanByReference = (ref: string) => plans.find((p) => p.reference.toLowerCase() === ref.toLowerCase());

/** Lowest purchasable package price, or null if enquiry-only. */
export const startingPrice = (p: Pick<Plan, "packages">): number | null => {
  const prices = p.packages.map((k) => k.priceKes).filter((n): n is number => typeof n === "number");
  return prices.length ? Math.min(...prices) : null;
};

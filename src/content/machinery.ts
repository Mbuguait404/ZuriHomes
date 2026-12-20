/**
 * Machinery & plant catalogue.
 *
 * LISTING ONLY, UNCONFIRMED: these entries come from the client's brief
 * (a list of equipment types). The client must confirm which machines they
 * actually own or can supply, and supply photographs, specifications and
 * descriptions. Do not publish equipment that is not available for hire.
 * Specs below are SAMPLE values (typical for the equipment class) so the pages look complete.
 * Replace with the client's actual machines before launch.
 */
import type { PlaceholderTone } from "@/components/media/PlaceholderFrame";

export type MachineCategory = "Earthmoving" | "Concrete" | "Compaction" | "Access & lifting" | "Power" | "Other";

export type Machine = {
  slug: string;
  name: string;
  category: MachineCategory;
  summary: string;
  typicalUses: string[];
  tone: PlaceholderTone;
  description: string;
  /** SAMPLE specification rows. Replace with the real machine's details. */
  specs: { label: string; value: string }[];
  /** Cloudinary public ID once a real photograph exists. */
  photoId?: string;
};

export const machineCategories: MachineCategory[] = [
  "Earthmoving",
  "Concrete",
  "Compaction",
  "Access & lifting",
  "Power",
  "Other",
];

export const machinery: Machine[] = [
  { slug: "excavators", name: "Excavators", category: "Earthmoving", summary: "Tracked machines for digging foundations, trenches and site levelling.", typicalUses: ["Foundation excavation", "Trenching", "Site clearing"], tone: "dusk", description: "Tracked excavators dig foundations, trenches and drainage runs, and load spoil onto trucks. Suitable for plots of any size where access allows.", specs: [{ label: "Class", value: "20-tonne tracked (sample)" }, { label: "Bucket", value: "0.9 m³ general purpose" }, { label: "Operator", value: "Included on request" }, { label: "Minimum hire", value: "1 day" }, { label: "Delivery", value: "Low-loader, quoted by distance" }] },
  { slug: "bulldozers", name: "Bulldozers", category: "Earthmoving", summary: "Heavy dozers for clearing, grading and pushing material across a site.", typicalUses: ["Site clearing", "Rough grading", "Road formation"], tone: "stone", description: "Crawler dozers clear vegetation and level land ahead of construction, and push material across large sites and access roads.", specs: [{ label: "Class", value: "Medium crawler dozer (sample)" }, { label: "Blade", value: "Straight or semi-U" }, { label: "Operator", value: "Included" }, { label: "Minimum hire", value: "2 days" }, { label: "Delivery", value: "Low-loader, quoted by distance" }] },
  { slug: "wheel-loaders", name: "Wheel loaders", category: "Earthmoving", summary: "Wheeled loaders for moving, loading and stockpiling bulk material.", typicalUses: ["Loading trucks", "Stockpiling aggregate", "Backfilling"], tone: "dusk", description: "Wheeled loaders load trucks, move aggregate and sand, and backfill excavations quickly on firm ground.", specs: [{ label: "Class", value: "Medium wheel loader (sample)" }, { label: "Bucket", value: "2.0 m³" }, { label: "Operator", value: "Included on request" }, { label: "Minimum hire", value: "1 day" }, { label: "Delivery", value: "Self-propelled for short distances" }] },
  { slug: "concrete-mixers", name: "Concrete mixers", category: "Concrete", summary: "On-site mixing for foundations, slabs and structural elements.", typicalUses: ["Foundations", "Slabs", "Small pours"], tone: "stone", description: "Drum mixers for on-site batching of concrete for foundations, slabs and small structural pours.", specs: [{ label: "Type", value: "Diesel drum mixer (sample)" }, { label: "Capacity", value: "Half-bag to one-bag batch" }, { label: "Operator", value: "Not required" }, { label: "Minimum hire", value: "1 day" }, { label: "Delivery", value: "Pickup or delivery" }] },
  { slug: "concrete-vibrators", name: "Concrete vibrators", category: "Concrete", summary: "Compaction of freshly poured concrete to remove trapped air.", typicalUses: ["Columns and beams", "Slabs", "Retaining walls"], tone: "ivory", description: "Poker vibrators remove trapped air from fresh concrete so columns, beams and slabs reach full strength.", specs: [{ label: "Type", value: "Petrol poker vibrator (sample)" }, { label: "Needle", value: "38 mm" }, { label: "Operator", value: "Not required" }, { label: "Minimum hire", value: "1 day" }, { label: "Delivery", value: "Pickup or delivery" }] },
  { slug: "compactors-and-rollers", name: "Compactors and rollers", category: "Compaction", summary: "Compaction of soil, hardcore and asphalt before and after construction.", typicalUses: ["Sub-base preparation", "Access roads", "Backfill"], tone: "dusk", description: "Plate compactors and rollers firm up sub-base, hardcore and backfill before slabs, paving and roads.", specs: [{ label: "Type", value: "Plate compactor and 3-tonne roller (sample)" }, { label: "Operator", value: "Not required for plate; included for roller" }, { label: "Minimum hire", value: "1 day" }, { label: "Delivery", value: "Pickup or delivery" }] },
  { slug: "scaffolding", name: "Scaffolding", category: "Access & lifting", summary: "Temporary access structures for building work at height.", typicalUses: ["Masonry and plastering", "Roofing", "Facade work"], tone: "ivory", description: "Modular scaffolding gives safe working access for masonry, plastering, painting and roofing.", specs: [{ label: "System", value: "Steel frame and tube (sample)" }, { label: "Hire basis", value: "Per set, per week" }, { label: "Erection", value: "Optional, quoted separately" }, { label: "Delivery", value: "Delivered and collected" }] },
  { slug: "tower-cranes", name: "Tower cranes", category: "Access & lifting", summary: "Tall lifting equipment for multi-storey construction.", typicalUses: ["Multi-storey buildings", "Heavy material lifting"], tone: "stone", description: "Tower cranes lift materials on multi-storey projects. Availability depends on project size and site conditions.", specs: [{ label: "Type", value: "Tower crane (sample)" }, { label: "Operator", value: "Required, included" }, { label: "Site survey", value: "Required before quotation" }, { label: "Minimum hire", value: "By agreement" }, { label: "Delivery", value: "Project-specific logistics" }] },
  { slug: "generators", name: "Generators", category: "Power", summary: "Portable power for tools and site facilities where the grid is unavailable.", typicalUses: ["Site power", "Backup supply", "Power tools"], tone: "dusk", description: "Diesel generators provide reliable power for tools and site facilities when the grid is unavailable.", specs: [{ label: "Output", value: "20 to 60 kVA options (sample)" }, { label: "Fuel", value: "Diesel, supplied by the hirer" }, { label: "Operator", value: "Not required" }, { label: "Minimum hire", value: "1 day" }, { label: "Delivery", value: "Pickup or delivery" }] },
  { slug: "other-equipment", name: "Other construction equipment", category: "Other", summary: "Further plant and tools on request. Ask about what you need.", typicalUses: ["Specialist tasks", "Short-term tool hire"], tone: "ivory", description: "Tell us what you need. We can often supply additional plant and tools on request or arrange them with partners.", specs: [{ label: "Examples", value: "Breakers, cutters, pumps, hoists (sample)" }, { label: "Availability", value: "Confirmed per request" }, { label: "Delivery", value: "Quoted per request" }] },
];

export const getMachine = (slug: string) => machinery.find((m) => m.slug === slug);

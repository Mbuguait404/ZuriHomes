import { plans, startingPrice, type Plan } from "@/content/plans";

export const areaBands = [
  { key: "lt150", label: "Under 150 m²", min: 0, max: 149 },
  { key: "150-250", label: "150 to 250 m²", min: 150, max: 250 },
  { key: "250-400", label: "250 to 400 m²", min: 251, max: 400 },
  { key: "gt400", label: "Over 400 m²", min: 401, max: Infinity },
] as const;

export const priceBands = [
  { key: "lt12", label: "Under KES 12,000", min: 0, max: 11999 },
  { key: "12-20", label: "KES 12,000 to 20,000", min: 12000, max: 20000 },
  { key: "gt20", label: "Over KES 20,000", min: 20001, max: Infinity },
] as const;

export type PlanSort = "newest" | "price-asc" | "price-desc";
export type PlanQuery = {
  q: string;
  category: string;
  beds: number;
  baths: number;
  floors: number;
  style: string;
  area: string;
  price: string;
  sort: PlanSort;
  limit: number;
};

export const PAGE_SIZE = 6;
type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const num = (v: string | string[] | undefined) => {
  const n = parseInt(one(v), 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function parseQuery(sp: SP): PlanQuery {
  const sort = one(sp.sort);
  return {
    q: one(sp.q).trim().slice(0, 60),
    category: one(sp.category),
    beds: num(sp.beds),
    baths: num(sp.baths),
    floors: num(sp.floors),
    style: one(sp.style),
    area: one(sp.area),
    price: one(sp.price),
    sort: sort === "price-asc" || sort === "price-desc" ? sort : "newest",
    limit: Math.min(Math.max(num(sp.limit) || PAGE_SIZE, PAGE_SIZE), 60),
  };
}

export const hasFilters = (q: PlanQuery) =>
  Boolean(q.q || q.category || q.beds || q.baths || q.floors || q.style || q.area || q.price);

/** beds/baths/floors: values 1..4 match exactly; 5 (beds/baths) or 3 (floors) means "or more". */
const atLeastTop = (value: number, wanted: number, top: number) => (wanted >= top ? value >= wanted : value === wanted);

export function filterPlans(q: PlanQuery): { items: Plan[]; total: number } {
  const term = q.q.toLowerCase();
  const area = areaBands.find((b) => b.key === q.area);
  const price = priceBands.find((b) => b.key === q.price);

  let out = plans.filter((p) => {
    if (term && !(p.title.toLowerCase().includes(term) || p.reference.toLowerCase().includes(term))) return false;
    if (q.category && p.category !== q.category) return false;
    if (q.beds && !atLeastTop(p.bedrooms, q.beds, 5)) return false;
    if (q.baths && !atLeastTop(p.bathrooms, q.baths, 5)) return false;
    if (q.floors && !atLeastTop(p.floors, q.floors, 3)) return false;
    if (q.style && p.style !== q.style) return false;
    if (area && (p.areaSqm < area.min || p.areaSqm > area.max)) return false;
    if (price) {
      const sp = startingPrice(p);
      if (sp === null || sp < price.min || sp > price.max) return false;
    }
    return true;
  });

  out = [...out].sort((a, b) => {
    if (q.sort === "newest") return b.addedOn.localeCompare(a.addedOn);
    const pa = startingPrice(a);
    const pb = startingPrice(b);
    if (pa === null && pb === null) return 0;
    if (pa === null) return 1; // enquiry-only always last
    if (pb === null) return -1;
    return q.sort === "price-asc" ? pa - pb : pb - pa;
  });

  return { items: out.slice(0, q.limit), total: out.length };
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { planCategories, planStyles } from "@/content/plans";
import { areaBands, hasFilters, priceBands, type PlanQuery } from "@/lib/plan-query";
import { cn } from "@/lib/utils";

const sel =
  "w-full cursor-pointer border-0 border-b border-charcoal/35 bg-transparent py-2.5 pr-6 text-[0.95rem] focus:border-forest focus:outline-none focus:ring-0";

function Sel({ label, name, value, onChange, children }: { label: string; name: string; value: string | number; onChange: (n: string, v: string) => void; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label text-ink-muted">{label}</span>
      <select name={name} value={value || ""} onChange={(e) => onChange(name, e.target.value)} className={sel}>
        {children}
      </select>
    </label>
  );
}

/** URL-driven filters: every change updates the query string, results render on the server. */
export function PlanFilters({ query, total }: { query: PlanQuery; total: number }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState(query.q);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const current = (): URLSearchParams => {
    const p = new URLSearchParams();
    if (query.q) p.set("q", query.q);
    if (query.category) p.set("category", query.category);
    if (query.beds) p.set("beds", String(query.beds));
    if (query.baths) p.set("baths", String(query.baths));
    if (query.floors) p.set("floors", String(query.floors));
    if (query.style) p.set("style", query.style);
    if (query.area) p.set("area", query.area);
    if (query.price) p.set("price", query.price);
    if (query.sort !== "newest") p.set("sort", query.sort);
    return p;
  };
  const push = (name: string, value: string) => {
    const p = current();
    if (value) p.set(name, value);
    else p.delete(name);
    p.delete("limit");
    router.replace(`/house-plans${p.size ? `?${p}` : ""}`, { scroll: false });
  };

  useEffect(() => () => clearTimeout(timer.current), []);
  const onSearch = (v: string) => {
    setQ(v);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => push("q", v.trim()), 350);
  };

  const count = [query.category, query.beds, query.baths, query.floors, query.style, query.area, query.price].filter(Boolean).length;

  return (
    <div className="hairline border-y py-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <label className="relative block md:w-[26rem]">
          <span className="label text-ink-muted">Search by name or reference</span>
          <Search aria-hidden className="pointer-events-none absolute bottom-3 left-0 size-4 text-ink-muted" strokeWidth={1.5} />
          <input type="search" value={q} onChange={(e) => onSearch(e.target.value)} placeholder="e.g. HP001 or maisonette" className="w-full border-0 border-b border-charcoal/35 bg-transparent py-2.5 pl-7 text-[0.95rem] focus:border-forest focus:outline-none focus:ring-0" />
        </label>
        <div className="flex items-end justify-between gap-6 md:justify-end">
          <p className="label tabular text-ink-muted" aria-live="polite">{total} {total === 1 ? "plan" : "plans"}</p>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="label flex items-center gap-2 border border-charcoal/40 px-4 py-3 lg:hidden">
            <SlidersHorizontal aria-hidden className="size-4" strokeWidth={1.5} /> Filters{count > 0 && ` (${count})`}
          </button>
          <Sel label="Sort" name="sort" value={query.sort === "newest" ? "" : query.sort} onChange={push}>
            <option value="">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </Sel>
        </div>
      </div>

      <div className={cn("mt-6 grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4 xl:grid-cols-7", open ? "grid" : "hidden lg:grid")}>
        <Sel label="Category" name="category" value={query.category} onChange={push}>
          <option value="">All</option>
          {planCategories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </Sel>
        <Sel label="Bedrooms" name="beds" value={query.beds} onChange={push}>
          <option value="">Any</option>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
          <option value="5">5+</option>
        </Sel>
        <Sel label="Bathrooms" name="baths" value={query.baths} onChange={push}>
          <option value="">Any</option>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
          <option value="5">5+</option>
        </Sel>
        <Sel label="Floors" name="floors" value={query.floors} onChange={push}>
          <option value="">Any</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3+</option>
        </Sel>
        <Sel label="Style" name="style" value={query.style} onChange={push}>
          <option value="">Any</option>
          {planStyles.map((s) => <option key={s} value={s}>{s}</option>)}
        </Sel>
        <Sel label="Floor area" name="area" value={query.area} onChange={push}>
          <option value="">Any</option>
          {areaBands.map((b) => <option key={b.key} value={b.key}>{b.label}</option>)}
        </Sel>
        <Sel label="Price" name="price" value={query.price} onChange={push}>
          <option value="">Any</option>
          {priceBands.map((b) => <option key={b.key} value={b.key}>{b.label}</option>)}
        </Sel>
      </div>

      {hasFilters(query) && (
        <p className="mt-5">
          <Link href="/house-plans" className="label link-draw" scroll={false}>Clear filters</Link>
        </p>
      )}
    </div>
  );
}

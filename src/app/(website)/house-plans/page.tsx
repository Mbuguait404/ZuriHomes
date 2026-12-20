import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlanCard } from "@/components/house-plans/PlanCard";
import { PlanFilters } from "@/components/house-plans/PlanFilters";
import { filterPlans, hasFilters, PAGE_SIZE, parseQuery } from "@/lib/plan-query";
import { planCategories } from "@/content/plans";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "House Plans",
  description: `Browse residential and commercial house plans from ${site.name}. Filter by bedrooms, floors, style and area, then enquire on WhatsApp, send an enquiry or buy online.`,
  alternates: { canonical: "/house-plans" },
};

export default async function HousePlansPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = parseQuery(await searchParams);
  const { items, total } = filterPlans(query);
  const moreParams = new URLSearchParams();
  for (const [k, v] of Object.entries({ q: query.q, category: query.category, beds: query.beds || "", baths: query.baths || "", floors: query.floors || "", style: query.style, area: query.area, price: query.price, sort: query.sort === "newest" ? "" : query.sort })) {
    if (v) moreParams.set(k, String(v));
  }
  moreParams.set("limit", String(query.limit + PAGE_SIZE));

  return (
    <>
      <PageHeader
        eyebrow="House plans"
        title={<>Find the plan that <em>fits your plot</em></>}
        intro="Residential and commercial designs, each with specifications and drawings. Enquire on WhatsApp, send an enquiry, or buy a drawing package online."
      />
      <section className="pb-24 md:pb-32" aria-label="House plan catalogue">
        <div className="container-arch">
          <PlanFilters query={query} total={total} />

          {items.length === 0 ? (
            <div className="py-24 text-center">
              <p className="display text-[2.4rem]">No plans match these filters</p>
              <p className="mx-auto mt-3 max-w-md text-ink-muted">Try fewer filters, or tell us what you are looking for and we will help.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                {hasFilters(query) && <Link href="/house-plans" className="label bg-charcoal px-7 py-4 text-ivory hover:bg-forest">Clear filters</Link>}
                <Link href="/get-a-quote?service=custom-design" className="label border border-charcoal/40 px-7 py-4 hover:bg-charcoal hover:text-ivory">Ask for a custom design</Link>
              </div>
            </div>
          ) : (
            <ul className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => (
                <li key={p.slug} className={i % 3 === 1 ? "lg:mt-14" : i % 3 === 2 ? "lg:mt-28" : ""}>
                  <PlanCard plan={p} ratio={i % 4 === 0 ? "tall" : "wide"} />
                </li>
              ))}
            </ul>
          )}

          {total > items.length && (
            <div className="mt-20 text-center">
              <p className="label tabular text-ink-muted">Showing {items.length} of {total}</p>
              <Link href={`/house-plans?${moreParams}`} scroll={false} className="label mt-4 inline-block border border-charcoal/40 px-8 py-4 transition-colors hover:bg-charcoal hover:text-ivory">Show more plans</Link>
            </div>
          )}

          <div className="hairline mt-24 grid gap-6 border-t pt-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="label text-forest">Categories</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {planCategories.map((c) => (
                  <li key={c.slug}><Link href={`/house-plans?category=${c.slug}`} className="label inline-block border border-charcoal/30 px-4 py-3 hover:bg-charcoal hover:text-ivory">{c.name}</Link></li>
                ))}
              </ul>
            </div>
            <p className="text-ink-muted lg:col-span-4 lg:col-start-9">Do not see what you need? We also draw custom architectural designs for your plot and brief.</p>
          </div>
        </div>
      </section>
    </>
  );
}

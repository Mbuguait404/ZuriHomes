import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ContactActions } from "@/components/machinery/MachineActions";
import { machineCategories, machinery } from "@/content/machinery";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Machinery & Plant Hire",
  description: `Construction machinery and plant hire from ${site.name}: excavators, concrete equipment, compaction, scaffolding and generators.`,
  alternates: { canonical: "/machinery-hire" },
};

export default function MachineryHirePage() {
  const groups = machineCategories
    .map((category) => ({ category, items: machinery.filter((m) => m.category === category) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <section className="pb-16 pt-[calc(var(--header-h)+4rem)] md:pb-24 md:pt-[calc(var(--header-h)+6rem)]">
        <div className="container-arch grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label text-forest">Machinery &amp; plant hire</p>
            <h1 className="display mt-5 text-[clamp(3rem,8vw,7.5rem)]">
              Equipment for <em>every stage</em> of the build
            </h1>
          </div>
          <div className="self-end lg:col-span-4">
            <p className="text-ink-muted">
              Earthmoving, concrete, compaction, access and power. Tell us what you need, for how long and where, and
              we will confirm availability and delivery.
            </p>
            <p className="label mt-6 border-l-2 border-forest pl-4 text-ink-muted">
              Listing pending confirmation. Equipment shown is indicative until the fleet is confirmed.
            </p>
          </div>
        </div>
      </section>

      <div className="container-arch">
        <div className="aspect-[4/3] overflow-hidden lg:aspect-[16/9]">
          <PlaceholderFrame
            variant="machine"
            tone="stone"
            alt="Placeholder line drawing of a tracked excavator"
            label="Placeholder · replace with photograph of client's own equipment"
          />
        </div>
      </div>

      <section className="py-20 md:py-28" aria-label="Equipment by category">
        <div className="container-arch">
          <nav aria-label="Categories" className="no-scrollbar -mx-[var(--gutter)] mb-14 flex gap-2 overflow-x-auto px-[var(--gutter)]">
            {groups.map((g) => (
              <a
                key={g.category}
                href={`#${g.category.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="label shrink-0 border border-charcoal/30 px-4 py-3 transition-colors hover:bg-charcoal hover:text-ivory"
              >
                {g.category}
              </a>
            ))}
          </nav>

          <div className="space-y-16 md:space-y-24">
            {groups.map((g) => (
              <div
                key={g.category}
                id={g.category.toLowerCase().replace(/[^a-z]+/g, "-")}
                className="grid scroll-mt-28 gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <h2 className="display text-[2.2rem]">{g.category}</h2>
                  <p className="label tabular mt-2 text-ink-muted">{g.items.length} {g.items.length === 1 ? "type" : "types"}</p>
                </div>
                <ul className="lg:col-span-9">
                  {g.items.map((m) => (
                    <li key={m.slug} className="hairline border-t last:border-b">
                      <Link
                        href={`/machinery-hire/${m.slug}`}
                        className="group grid items-baseline gap-2 py-6 md:grid-cols-[1fr_1.2fr_auto] md:gap-8"
                      >
                        <span className="display text-[1.9rem] transition-colors group-hover:text-forest md:text-[2.2rem]">
                          {m.name}
                        </span>
                        <span className="text-[0.95rem] text-ink-muted">{m.summary}</span>
                        <ArrowUpRight aria-hidden className="hidden size-5 opacity-40 transition-opacity group-hover:opacity-100 md:block" strokeWidth={1.25} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark bg-charcoal py-20 text-ivory md:py-28">
        <div className="container-arch grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)] lg:col-span-7">
            Tell us what the site <em className="text-sage">needs</em>
          </h2>
          <div className="lg:col-span-5">
            <ContactActions
              tone="dark"
              quoteHref="/get-a-quote?service=machinery-hire"
              message="Hello, I would like to enquire about hiring equipment. Could you please share availability, rates and delivery options?"
            />
          </div>
        </div>
      </section>
    </>
  );
}

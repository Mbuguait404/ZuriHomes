import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects",
  description: "Completed and ongoing architecture and construction projects.",
  alternates: { canonical: "/projects" },
};

const tabs = [{ key: "", label: "All" }, { key: "completed", label: "Completed" }, { key: "ongoing", label: "Ongoing" }];

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status = "" } = await searchParams;
  const list = projects.filter((p) => !status || p.status.toLowerCase() === status);
  return (
    <>
      <PageHeader eyebrow="Projects" title={<>Work, <em>in context</em></>} intro="Completed and ongoing projects. The projects shown are demonstration content until real work and photography are supplied." />
      <section className="pb-24 md:pb-32">
        <div className="container-arch">
          <nav aria-label="Filter by status" className="flex gap-2">
            {tabs.map((t) => (
              <Link key={t.key} href={t.key ? `/projects?status=${t.key}` : "/projects"} aria-current={status === t.key} className={cn("label border px-5 py-3 transition-colors", status === t.key ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30 hover:bg-charcoal hover:text-ivory")}>{t.label}</Link>
            ))}
          </nav>
          {list.length === 0 ? (
            <p className="py-20 text-ink-muted">No projects in this category yet.</p>
          ) : (
            <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
              {list.map((p, i) => (
                <li key={p.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
                  <Link href={`/projects/${p.slug}`} className="group block">
                    <div className={cn("overflow-hidden", i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]")}>
                      <div className="h-full transition-transform duration-[1200ms] ease-[var(--ease-arch)] group-hover:scale-[1.03]"><PlaceholderFrame variant={p.variant} tone={p.tone} alt={`Placeholder image for ${p.title}`} label="Demo project" /></div>
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div><p className="label text-forest">{p.type} · {p.location}</p><h2 className="display mt-1 text-[2rem]">{p.title}</h2></div>
                      <p className="label border border-charcoal/30 px-3 py-2">{p.status}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

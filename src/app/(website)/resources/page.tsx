import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { articles } from "@/content/articles";

export const metadata: Metadata = {
  title: "Resources",
  description: "Guides on choosing a house plan, reading architectural drawings, planning a build and understanding construction costs.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader eyebrow="Resources" title={<>Plain guidance for <em>first-time builders</em></>} intro="Short guides to help you plan with confidence." />
      <section className="pb-24 md:pb-32">
        <div className="container-arch">
          <ol className="hairline border-t">
            {articles.map((a, i) => (
              <li key={a.slug} className="hairline border-b">
                <Link href={`/resources/${a.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline">
                  <span className="label tabular text-ink-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="display text-[clamp(1.8rem,3.4vw,2.8rem)] transition-colors group-hover:text-forest md:col-span-6">{a.title}</h2>
                  <p className="text-ink-muted md:col-span-4">{a.excerpt}</p>
                  <span className="label tabular text-ink-muted md:col-span-1 md:text-right">{a.minutes} min</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

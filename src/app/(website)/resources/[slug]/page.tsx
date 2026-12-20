import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { articles, getArticle } from "@/content/articles";
import { site } from "@/content/site";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/resources/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.excerpt } };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <article className="pb-24 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+5rem)]">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, author: { "@type": "Organization", name: site.name } }} />
      <div className="container-arch">
        <Link href="/resources" className="label link-draw text-ink-muted">All resources</Link>
        <header className="mt-8 max-w-4xl">
          <p className="label text-forest">{a.minutes} minute read</p>
          <h1 className="display mt-4 text-[clamp(2.8rem,6.5vw,6rem)]">{a.title}</h1>
          <p className="mt-6 max-w-2xl text-[1.1rem] text-ink-muted">{a.excerpt}</p>
        </header>
        <div className="mt-14 max-w-2xl space-y-5 text-[1.05rem] leading-[1.8]">
          {a.blocks.map((b, i) =>
            b.type === "h2" ? <h2 key={i} className="display pt-6 text-[2rem]">{b.text}</h2>
            : b.type === "p" ? <p key={i}>{b.text}</p>
            : <ul key={i} className="list-disc space-y-2 pl-6 marker:text-forest">{b.items.map((it) => <li key={it}>{it}</li>)}</ul>,
          )}
          <p className="hairline border-t pt-6 text-[0.85rem] text-ink-muted">General guidance only. Requirements differ by location, so check with your local authority and a qualified professional.</p>
        </div>

        <section className="on-dark mt-20 bg-charcoal p-10 text-ivory md:p-14">
          <h2 className="display text-[clamp(1.8rem,3.6vw,3rem)]">Ready to talk about your project?</h2>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/house-plans" tone="dark">Browse house plans</ButtonLink><ButtonLink href="/get-a-quote" tone="dark" variant="outline">Get a quote</ButtonLink></div>
        </section>

        <div className="hairline mt-20 border-t pt-10">
          <h2 className="label text-forest">More guides</h2>
          <ul className="mt-4 grid gap-6 md:grid-cols-3">{more.map((m) => <li key={m.slug}><Link href={`/resources/${m.slug}`} className="display text-[1.7rem] hover:text-forest">{m.title}</Link></li>)}</ul>
        </div>
      </div>
    </article>
  );
}

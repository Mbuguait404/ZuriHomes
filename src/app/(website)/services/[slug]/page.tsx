import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ButtonLink } from "@/components/ui/Button";
import { getProject } from "@/content/projects";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.intro, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.relatedProjects.map(getProject).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article className="pb-24 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+5rem)]">
      <div className="container-arch">
        <Link href="/services" className="label link-draw text-ink-muted">All services</Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label text-forest">{s.kicker}</p>
            <h1 className="display mt-4 text-[clamp(2.6rem,6vw,5.5rem)]">{s.title}</h1>
            <p className="mt-6 max-w-xl text-[1.05rem] text-ink-muted">{s.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/get-a-quote?service=${s.quoteService}`}>Request a quote</ButtonLink>
              <ButtonLink href={s.primary.href} variant="outline">{s.primary.label}</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden"><PlaceholderFrame variant={s.variant} tone={s.tone} alt={`Placeholder illustration for ${s.title}`} anchor="center" /></div>
          </div>
        </div>

        <section className="mt-24 grid gap-8 lg:grid-cols-12" aria-labelledby="deliv">
          <h2 id="deliv" className="label text-forest lg:col-span-3">What is included</h2>
          <ul className="hairline grid border-t sm:grid-cols-2 lg:col-span-8">
            {s.deliverables.map((d) => <li key={d} className="hairline border-b py-4 text-[1.02rem]">{d}</li>)}
          </ul>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-12" aria-labelledby="method">
          <h2 id="method" className="label text-forest lg:col-span-3">How it works</h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {s.process.map((p, i) => (
              <li key={p.title} className="hairline border-t pt-5">
                <p className="label tabular text-ink-muted">Step {String(i + 1).padStart(2, "0")}</p>
                <h3 className="display mt-3 text-[1.7rem]">{p.title}</h3>
                <p className="mt-2 text-[0.92rem] text-ink-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {related.length > 0 && (
          <section className="mt-24" aria-labelledby="rel">
            <h2 id="rel" className="label text-forest">Related projects (demo)</h2>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden"><div className="h-full transition-transform duration-700 group-hover:scale-[1.03]"><PlaceholderFrame variant={p.variant} tone={p.tone} alt={`Placeholder image for ${p.title}`} label={false} /></div></div>
                    <p className="label mt-3 text-ink-muted">{p.type} · {p.status}</p>
                    <h3 className="display text-[1.8rem]">{p.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="on-dark mt-24 bg-charcoal p-10 text-ivory md:p-16">
          <h2 className="display text-[clamp(2rem,4vw,3.4rem)]">Talk to {site.name} about this service</h2>
          <div className="mt-8"><ButtonLink href={`/get-a-quote?service=${s.quoteService}`} tone="dark">Request a quote</ButtonLink></div>
        </section>
      </div>
    </article>
  );
}

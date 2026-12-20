import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ButtonLink } from "@/components/ui/Button";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.description[0], alternates: { canonical: `/projects/${p.slug}` } };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== p.slug);
  return (
    <article className="pb-24 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+4.5rem)]">
      <div className="container-arch">
        <Link href="/projects" className="label link-draw text-ink-muted">All projects</Link>
        <header className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label text-forest">{p.type} · {p.status} · Demo project</p>
            <h1 className="display mt-4 text-[clamp(2.8rem,7vw,6.5rem)]">{p.title}</h1>
          </div>
          <p className="self-end text-ink-muted lg:col-span-4">{p.location}</p>
        </header>
        <div className="mt-12 aspect-[16/9] overflow-hidden"><PlaceholderFrame variant={p.variant} tone={p.tone} alt={`Placeholder image for ${p.title}`} label="Placeholder · replace with project photography" anchor="center" /></div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 text-[1.05rem] lg:col-span-6">{p.description.map((d) => <p key={d}>{d}</p>)}</div>
          <div className="lg:col-span-4 lg:col-start-9">
            <dl className="hairline border-t">
              {p.details.map((d) => <div key={d.label} className="hairline flex justify-between gap-6 border-b py-3"><dt className="text-ink-muted">{d.label}</dt><dd>{d.value}</dd></div>)}
            </dl>
            <h2 className="label mt-8 text-ink-muted">Related services</h2>
            <ul className="mt-3 space-y-2">
              {p.services.map((sl) => { const s = getService(sl); return s ? <li key={sl}><Link href={`/services/${sl}`} className="link-draw">{s.title}</Link></li> : null; })}
            </ul>
          </div>
        </div>

        <div className="hairline mt-24 grid gap-8 border-t pt-12 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/projects/${o.slug}`} className="group block">
              <div className="aspect-[4/3] overflow-hidden"><div className="h-full transition-transform duration-700 group-hover:scale-[1.03]"><PlaceholderFrame variant={o.variant} tone={o.tone} alt={`Placeholder image for ${o.title}`} label={false} /></div></div>
              <p className="display mt-3 text-[1.6rem]">{o.title}</p>
            </Link>
          ))}
        </div>
        <div className="mt-16"><ButtonLink href="/get-a-quote">Start your project</ButtonLink></div>
      </div>
    </article>
  );
}

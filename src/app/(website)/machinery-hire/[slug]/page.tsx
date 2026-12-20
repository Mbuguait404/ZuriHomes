import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ContactActions } from "@/components/machinery/MachineActions";
import { getMachine, machinery } from "@/content/machinery";
import { site } from "@/content/site";
import { hireEnquiryMessage } from "@/lib/whatsapp";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return machinery.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const m = getMachine((await params).slug);
  if (!m) return {};
  return {
    title: `${m.name} Hire`,
    description: `${m.summary} Hire from ${site.name}.`,
    alternates: { canonical: `/machinery-hire/${m.slug}` },
  };
}

export default async function MachinePage({ params }: { params: Promise<Params> }) {
  const m = getMachine((await params).slug);
  if (!m) notFound();
  const related = machinery.filter((x) => x.category === m.category && x.slug !== m.slug).slice(0, 3);


  return (
    <article className="pb-20 pt-[calc(var(--header-h)+2.5rem)] md:pb-28 md:pt-[calc(var(--header-h)+4rem)]">
      <div className="container-arch">
        <Link href="/machinery-hire" className="label inline-flex items-center gap-2 py-2 text-ink-muted link-draw">
          <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} /> All machinery
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden">
              <PlaceholderFrame
                variant="machine"
                tone={m.tone}
                alt={`Illustrative placeholder for ${m.name}`}
                label="Illustrative placeholder · photograph of this machine to be supplied"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="label text-forest">{m.category}</p>
            <h1 className="display mt-4 text-[clamp(2.6rem,5.5vw,5rem)]">{m.name}</h1>
            <p className="mt-6 text-ink-muted">{m.description}</p>

            <h2 className="label mt-10 text-ink-muted">Typical uses</h2>
            <ul className="hairline mt-3 border-t">
              {m.typicalUses.map((u) => (
                <li key={u} className="hairline border-b py-3 text-[0.95rem]">{u}</li>
              ))}
            </ul>

            <h2 className="label mt-10 text-ink-muted">Hire details</h2>
            <dl className="hairline mt-3 border-t">
              {m.specs.map((r) => (
                <div key={r.label} className="hairline flex justify-between gap-6 border-b py-3 text-[0.95rem]">
                  <dt className="text-ink-muted">{r.label}</dt>
                  <dd className="text-right">{r.value}</dd>
                </div>
              ))}
              <div className="hairline flex justify-between gap-6 border-b py-3 text-[0.95rem]">
                <dt className="text-ink-muted">Hire rate</dt>
                <dd className="text-right">Quoted per request</dd>
              </div>
            </dl>
            <p className="mt-3 text-[0.8rem] text-ink-muted">Sample specification shown for layout. Confirmed details are given in your quotation.</p>

            <ContactActions message={hireEnquiryMessage(m.name)} quoteHref={`/get-a-quote?service=machinery-hire&machine=${m.slug}`} className="mt-10 flex flex-col gap-3" />
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="label text-forest">More in {m.category}</h2>
            <ul className="hairline mt-4 border-t">
              {related.map((r) => (
                <li key={r.slug} className="hairline border-b">
                  <Link href={`/machinery-hire/${r.slug}`} className="display block py-5 text-[1.8rem] transition-colors hover:text-forest">
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

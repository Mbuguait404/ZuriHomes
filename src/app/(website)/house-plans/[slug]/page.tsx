import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bath, BedDouble, Layers, Ruler, Square } from "lucide-react";
import { DrawingGrid, ImageGallery } from "@/components/media/ImageGallery";
import { PackagePicker } from "@/components/house-plans/PackagePicker";
import { PlanCard } from "@/components/house-plans/PlanCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { categoryName, getPlan, plans, startingPrice } from "@/content/plans";
import { site } from "@/content/site";
import { demoCheckoutEnabled } from "@/lib/orders";
import { buildWhatsAppUrl, planEnquiryMessage } from "@/lib/whatsapp";

type Params = { slug: string };
export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return plans.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getPlan((await params).slug);
  if (!p) return {};
  const title = `${p.title} (${p.reference}): ${p.bedrooms ? `${p.bedrooms} bedroom ` : ""}${categoryName(p.category).replace(/s$/, "")} plan`;
  return {
    title,
    description: `${p.summary} ${p.areaSqm} m², ${p.floors} ${p.floors === 1 ? "floor" : "floors"}.`,
    alternates: { canonical: `/house-plans/${p.slug}` },
    openGraph: { title, description: p.summary, type: "website" },
  };
}

export default async function PlanPage({ params }: { params: Promise<Params> }) {
  const plan = getPlan((await params).slug);
  if (!plan) notFound();

  const price = startingPrice(plan);
  const wa = buildWhatsAppUrl(planEnquiryMessage(plan));
  const related = plans.filter((p) => p.category === plan.category && p.slug !== plan.slug).concat(plans.filter((p) => p.category !== plan.category && p.slug !== plan.slug)).slice(0, 3);
  const specs = [
    ...(plan.bedrooms ? [{ icon: BedDouble, label: "Bedrooms", value: plan.bedrooms }] : []),
    { icon: Bath, label: "Bathrooms", value: plan.bathrooms },
    { icon: Layers, label: "Floors", value: plan.floors },
    { icon: Ruler, label: "Floor area", value: `${plan.areaSqm} m²` },
    ...(plan.plot ? [{ icon: Square, label: "Minimum plot", value: `${plan.plot.widthM} × ${plan.plot.depthM} m` }] : []),
  ];

  return (
    <article className="pb-24 pt-[calc(var(--header-h)+2.5rem)] md:pb-32 md:pt-[calc(var(--header-h)+3.5rem)]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: plan.title,
          sku: plan.reference,
          description: plan.summary,
          brand: { "@type": "Brand", name: site.name },
          ...(price !== null && !plan.isDemo ? { offers: { "@type": "Offer", priceCurrency: "KES", price, availability: "https://schema.org/InStock" } } : {}),
        }}
      />
      <div className="container-arch">
        <nav aria-label="Breadcrumb" className="label text-ink-muted">
          <Link href="/house-plans" className="link-draw">House plans</Link>
          <span className="mx-2">/</span>
          <Link href={`/house-plans?category=${plan.category}`} className="link-draw">{categoryName(plan.category)}</Link>
        </nav>

        <header className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label text-forest">{plan.reference}{plan.isDemo && <span className="ml-3 text-ink-muted">Demo plan</span>}</p>
            <h1 className="display mt-4 text-[clamp(2.8rem,6.5vw,6rem)]">{plan.title}</h1>
          </div>
          <p className="self-end text-ink-muted lg:col-span-4">{plan.summary}</p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ImageGallery items={plan.gallery} label="Placeholder · replace with client render" />
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <dl className="hairline grid grid-cols-2 border-t">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="hairline flex items-center gap-3 border-b py-4 odd:pr-4 even:pl-4 even:border-l">
                    <Icon aria-hidden className="size-4 shrink-0 text-forest" strokeWidth={1.25} />
                    <div>
                      <dt className="label text-[0.6rem] text-ink-muted">{label}</dt>
                      <dd className="tabular mt-0.5 text-[1.05rem] font-medium leading-none">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <PackagePicker planSlug={plan.slug} packages={plan.packages} isDemo={plan.isDemo} demoSales={demoCheckoutEnabled()} />
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {wa && <ButtonLink href={wa} external variant="outline">Enquire via WhatsApp</ButtonLink>}
                <ButtonLink href={`/get-a-quote?service=house-plan&plan=${plan.reference}`} variant="outline">Submit an enquiry</ButtonLink>
              </div>
              <p className="mt-6 text-[0.8rem] text-ink-muted">Pricing, availability and modifications are confirmed on enquiry.</p>
            </div>
          </aside>
        </div>

        <section className="mt-24 grid gap-10 lg:grid-cols-12" aria-labelledby="desc">
          <h2 id="desc" className="label text-forest lg:col-span-3">About this plan</h2>
          <div className="space-y-5 text-[1.05rem] lg:col-span-7">
            {plan.description.map((d) => <p key={d}>{d}</p>)}
          </div>
        </section>

        <section className="mt-24" aria-labelledby="drawings">
          <div className="grid gap-4 lg:grid-cols-12">
            <h2 id="drawings" className="display text-[clamp(2rem,4vw,3.4rem)] lg:col-span-6">Drawings</h2>
            <p className="self-end text-[0.9rem] text-ink-muted lg:col-span-5 lg:col-start-8">
              Click a drawing to zoom. The drawings shown are placeholders for development. Final drawings and technical specifications are supplied by qualified architectural professionals and are not substitutes for professional advice.
            </p>
          </div>
          <div className="mt-8">
            <DrawingGrid items={plan.drawings.map((d) => ({ variant: d.label.includes("elevation") ? "villa" : "plan", tone: "ivory", alt: d.alt, caption: d.label }))} />
          </div>
        </section>

        <section className="mt-28" aria-labelledby="related">
          <h2 id="related" className="display text-[clamp(2rem,4vw,3.4rem)]">Related plans</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {related.map((p) => <li key={p.slug}><PlanCard plan={p} ratio="wide" /></li>)}
          </ul>
        </section>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: ${site.tagline}`,
  alternates: { canonical: "/about" },
};

const approach = [
  { t: "Begin with the site", d: "Orientation, climate and context come before form." },
  { t: "Proportion before ornament", d: "Calm, well-proportioned spaces and honest materials age better than decoration." },
  { t: "Drawn to be built", d: "Every line is resolved with construction in mind." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={<>{site.tagline.split(". ").slice(0, 1)}. <em>Providing Machinery.</em> Creating Designs.</>} intro={`${site.name} brings design, visualisation, consultancy and equipment together for people who want to build well.`} />

      <section className="pb-24 md:pb-32">
        <div className="container-arch grid gap-12 lg:grid-cols-12">
          <ImageReveal className="aspect-[4/5] lg:col-span-5"><PlaceholderFrame variant="villa" tone="stone" alt="Placeholder architectural elevation" anchor="center" /></ImageReveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal><p className="label text-forest">The company</p></Reveal>
            <Reveal delay={0.08}><p className="display mt-4 text-[clamp(1.9rem,3.4vw,3.2rem)] leading-[1.12]">We design buildings, supply the machinery to build them, and advise on getting it right.</p></Reveal>
            <Reveal delay={0.16} className="mt-8 space-y-4 text-ink-muted">
              <p>{site.name} serves clients in Kenya who want a single, dependable team for architectural plans, 3D visualisation, construction consultancy and plant hire.</p>
              <p>We start every project by listening, then translate what we hear into clear drawings, realistic visuals and practical advice on cost and construction. Where equipment is needed on site, we can supply that too.</p>
              <p className="border-l-2 border-forest pl-4 text-[0.9rem]">Sample copy. Replace with the owner&rsquo;s own company story, team and credentials.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="on-dark bg-charcoal py-24 text-ivory md:py-32">
        <div className="container-arch grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-stone">Mission and vision</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.5rem)]">Building dreams, <em className="text-sage">carefully</em></h2>
          </div>
          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            <div><h3 className="label text-sage">Mission</h3><p className="mt-3 text-stone-soft">To help clients turn an idea into a well-designed, well-built reality through honest advice, clear drawings and dependable equipment.</p></div>
            <div><h3 className="label text-sage">Vision</h3><p className="mt-3 text-stone-soft">To be the first call for anyone planning to build, design or hire plant. (Draft wording, to be confirmed by the owner.)</p></div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="approach">
        <div className="container-arch">
          <h2 id="approach" className="label text-forest">Design approach</h2>
          <ul className="mt-8 grid gap-0 md:grid-cols-3 md:gap-10">
            {approach.map((a, i) => (
              <li key={a.t} className="hairline border-t py-6">
                <p className="label tabular text-ink-muted">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display mt-4 text-[2rem]">{a.t}</h3>
                <p className="mt-3 max-w-sm text-[0.95rem] text-ink-muted">{a.d}</p>
              </li>
            ))}
          </ul>

          <h2 className="label mt-24 text-forest">Expertise</h2>
          <ul className="hairline mt-6 border-t">
            {services.map((s) => <li key={s.slug} className="hairline border-b"><a href={`/services/${s.slug}`} className="display block py-5 text-[1.9rem] hover:text-forest">{s.title}</a></li>)}
          </ul>
          {/* Team and professional credentials intentionally omitted until verified information is supplied. */}
          <div className="mt-16 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/get-a-quote">Get a quote</ButtonLink><ButtonLink href="/contact" variant="outline">Contact us</ButtonLink></div>
        </div>
      </section>
    </>
  );
}

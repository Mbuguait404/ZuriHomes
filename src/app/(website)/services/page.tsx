import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: `Machinery hire, architectural plans, 3D designs and construction consultancy from ${site.name}.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title={<>Four ways we <em>help you build</em></>} intro="Design, visualisation, advice and equipment, so one team can support a project from the first sketch to the finished building." />
      <div className="pb-24 md:pb-32">
        {services.map((s, i) => (
          <section key={s.slug} className={cn("py-16 md:py-24", i % 2 === 1 && "bg-ivory-deep")} aria-labelledby={`s-${s.slug}`}>
            <div className="container-arch grid items-center gap-12 lg:grid-cols-12">
              <ImageReveal className={cn("aspect-[4/5] lg:col-span-5", i % 2 === 1 && "lg:order-2 lg:col-start-8")}>
                <PlaceholderFrame variant={s.variant} tone={s.tone} alt={`Placeholder illustration for ${s.title}`} anchor="center" />
              </ImageReveal>
              <Reveal className={cn("lg:col-span-6", i % 2 === 0 ? "lg:col-start-7" : "lg:col-start-1 lg:row-start-1")}>
                <p className="label text-forest">{String(i + 1).padStart(2, "0")} &nbsp;{s.kicker}</p>
                <h2 id={`s-${s.slug}`} className="display mt-4 text-[clamp(2.2rem,4.4vw,4rem)]">{s.title}</h2>
                <p className="mt-5 max-w-xl text-ink-muted">{s.intro}</p>
                <ul className="hairline mt-8 grid border-t sm:grid-cols-2">
                  {s.deliverables.slice(0, 6).map((d) => <li key={d} className="hairline border-b py-3 text-[0.95rem]">{d}</li>)}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={`/services/${s.slug}`}>Learn more</ButtonLink>
                  <ButtonLink href={s.primary.href} variant="outline">{s.primary.label}</ButtonLink>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
        <div className="container-arch mt-20 text-center">
          <p className="display text-[2.2rem]">Not sure where to start?</p>
          <Link href="/get-a-quote" className="label link-draw mt-4 inline-block py-2">Tell us about your project</Link>
        </div>
      </div>
    </>
  );
}

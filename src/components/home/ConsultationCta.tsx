import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ConsultationCta() {
  const wa = buildWhatsAppUrl("Hello, I would like to arrange a consultation about my project.");
  return (
    <section className="bg-ivory-deep" aria-labelledby="cta-heading">
      <div className="grid lg:grid-cols-12">
        <div className="relative min-h-[22rem] lg:col-span-5 lg:min-h-[34rem]">
          <PlaceholderFrame
            variant="tower"
            tone="clay"
            anchor="bottom"
            alt="Placeholder elevation of a multi-storey building with an accent-coloured fin"
          />
        </div>
        <div className="container-arch flex flex-col justify-center py-20 lg:col-span-7 lg:max-w-none lg:py-32 lg:pl-20 lg:pr-[var(--gutter)]">
          <Reveal>
            <p className="label text-forest">08 &nbsp;Consultation</p>
            <h2 id="cta-heading" className="display mt-4 text-[clamp(2.6rem,5.4vw,5rem)]">
              Have a plot, a plan or <em>just an idea?</em>
            </h2>
            <p className="mt-6 max-w-lg text-ink-muted">
              Tell us about your project. We will respond with honest guidance on the next step, whether that is an
              existing house plan or a bespoke design.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Request a consultation</ButtonLink>
            {wa ? (
              <ButtonLink href={wa} external variant="outline">Message on WhatsApp</ButtonLink>
            ) : (
              <ButtonLink href="/house-plans" variant="outline">Browse house plans</ButtonLink>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

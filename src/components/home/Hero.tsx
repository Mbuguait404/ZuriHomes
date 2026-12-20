import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { Rise } from "@/components/motion/Rise";

/**
 * Hero: dark ground, tall image plane bleeding off the right edge, headline
 * set in oversized serif that crosses the image boundary. On mobile the
 * image leads and the headline overlaps its lower edge.
 */
export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-charcoal text-ivory">
      {/* Image plane */}
      <div className="relative h-[62svh] min-h-[22rem] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%]">
        <PlaceholderFrame
          variant="villa"
          tone="dusk"
          anchor="bottom"
          alt="Placeholder architectural elevation: a two-storey modern house with a cantilevered upper floor and timber fins"
          label="Fig. 01 · Placeholder · replace with client render"
          labelClassName="bottom-auto top-[calc(var(--header-h)+0.75rem)] lg:bottom-3 lg:top-auto"
        />
        <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-charcoal/70 to-transparent" />
      </div>

      {/* Copy */}
      <div className="container-arch relative z-10 -mt-14 pb-14 lg:mt-0 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-end lg:pb-16 lg:pt-[calc(var(--header-h)+4rem)]">
        <Rise>
          <p className="label mb-6 text-stone lg:mb-10">Architecture · House Plans · Construction</p>
        </Rise>

        <h1 className="display text-[clamp(2.7rem,9.4vw,9.25rem)] lg:max-w-[88%]">
          <Rise as="span" className="block" delay={0.05}>Your Vision.</Rise>
          <Rise as="span" className="block lg:pl-[8%]" delay={0.15}>
            <em>Thoughtfully</em> Designed.
          </Rise>
          <Rise as="span" className="block text-sage lg:pl-[3%]" delay={0.25}>
            Beautifully Built.
          </Rise>
        </h1>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <Rise delay={0.35} className="lg:col-span-5">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-stone-soft">
              Discover exceptional architectural designs, explore thoughtfully crafted house plans, and bring your
              dream project to life with expert guidance.
            </p>
          </Rise>
          <Rise delay={0.45} className="flex flex-col gap-3 sm:flex-row lg:col-span-7 lg:justify-end">
            <ButtonLink href="/house-plans" tone="dark" variant="solid">Explore House Plans</ButtonLink>
            <ButtonLink href="/contact" tone="dark" variant="outline">Discuss Your Project</ButtonLink>
            <ButtonLink href="/machinery-hire" tone="dark" variant="text">Hire Machinery</ButtonLink>
          </Rise>
        </div>
      </div>
    </section>
  );
}

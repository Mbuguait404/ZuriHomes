import { PlanCard } from "@/components/house-plans/PlanCard";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { plans } from "@/content/plans";

export function FeaturedPlans() {
  const [lead, second, third] = plans.filter((p) => p.featured);
  if (!lead || !second || !third) return null;

  return (
    <section className="pb-24 md:pb-36" aria-labelledby="featured-plans">
      <div className="container-arch">
        <div className="hairline flex flex-col gap-6 border-t pt-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="label text-forest">02 &nbsp;House plans</p>
            <h2 id="featured-plans" className="display mt-4 text-[clamp(2.4rem,5vw,4.75rem)]">
              Plans to <em>live in</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:max-w-sm md:text-right">
            <p className="text-ink-muted">
              Residential and commercial designs, each with drawings, specifications and the option to enquire or buy.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-7">
            <PlanCard plan={lead} ratio="tall" />
          </Reveal>
          <div className="grid gap-14 lg:col-span-5 lg:mt-32">
            <Reveal delay={0.1}>
              <PlanCard plan={second} ratio="wide" />
            </Reveal>
            <Reveal delay={0.15}>
              <PlanCard plan={third} ratio="wide" />
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16 flex justify-center">
          <ButtonLink href="/house-plans" variant="outline">Browse the full catalogue</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

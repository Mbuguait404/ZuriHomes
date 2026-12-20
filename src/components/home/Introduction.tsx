import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function Introduction() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-arch grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-2">
          <Reveal>
            <p className="label text-forest">01 &nbsp;The practice</p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-3">
          <Reveal>
            <p className="display text-[clamp(1.9rem,3.8vw,3.6rem)] leading-[1.12]">
              A building should be shaped by its site, its climate and the people who will live in it.{" "}
              <em className="text-forest">We begin by listening,</em> and end with something built to last.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 max-w-xl space-y-5 text-ink-muted">
            <p>
              We design homes and buildings, offer a growing library of ready-to-use house plans, and guide clients
              through construction so that the idea on paper arrives intact on site.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <ButtonLink href="/about" variant="text">About the practice</ButtonLink>
          </Reveal>
        </div>

        <div className="lg:col-span-3 lg:col-start-10 lg:mt-40">
          <ImageReveal className="aspect-[3/4]">
            <PlaceholderFrame
              variant="interior"
              tone="ivory"
              alt="Placeholder interior study: tall window, pendant light and a low sideboard"
              label="Placeholder"
              anchor="center"
            />
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}

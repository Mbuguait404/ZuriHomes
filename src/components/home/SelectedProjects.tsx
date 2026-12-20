import Link from "next/link";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { demoProjects } from "@/content/demo";

type Project = (typeof demoProjects)[number];

function Caption({ p, n }: { p: Project; n: string }) {
  return (
    <div className="mt-4 flex items-baseline justify-between gap-4">
      <div>
        <p className="label text-forest">{n} &nbsp;{p.type}</p>
        <h3 className="display mt-1 text-[1.8rem] md:text-[2.1rem]">{p.title}</h3>
      </div>
      <p className="label text-right text-ink-muted">Demo<br />project</p>
    </div>
  );
}

export function SelectedProjects() {
  const [a, b, c] = demoProjects;
  if (!a || !b || !c) return null;

  return (
    <section className="py-24 md:py-36" aria-labelledby="projects-heading">
      <div className="container-arch">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label text-forest">05 &nbsp;Selected projects</p>
            <h2 id="projects-heading" className="display mt-4 text-[clamp(2.4rem,5vw,4.75rem)]">
              Work, <em>in context</em>
            </h2>
          </div>
          <p className="self-end text-ink-muted lg:col-span-4 lg:col-start-9">
            Placeholder layout. Completed projects and photography will appear here once supplied by the client.
          </p>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Link href={`/projects/${a.slug}`} className="group block">
              <ImageReveal className="aspect-[16/11]">
                <div className="h-full w-full transition-transform duration-[1200ms] ease-[var(--ease-arch)] group-hover:scale-[1.03]">
                  <PlaceholderFrame variant={a.variant} tone={a.tone} alt={`Placeholder image for ${a.title}`} label={false} />
                </div>
              </ImageReveal>
              <Caption p={a} n="01" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:mt-48">
            <Link href={`/projects/${b.slug}`} className="group block">
              <ImageReveal className="aspect-[3/4]">
                <div className="h-full w-full transition-transform duration-[1200ms] ease-[var(--ease-arch)] group-hover:scale-[1.03]">
                  <PlaceholderFrame variant={b.variant} tone={b.tone} alt={`Placeholder image for ${b.title}`} label={false} />
                </div>
              </ImageReveal>
              <Caption p={b} n="02" />
            </Link>
          </Reveal>

          <Reveal className="lg:col-span-9 lg:col-start-3 lg:-mt-24">
            <Link href={`/projects/${c.slug}`} className="group block">
              <ImageReveal className="aspect-[16/8]">
                <div className="h-full w-full transition-transform duration-[1200ms] ease-[var(--ease-arch)] group-hover:scale-[1.03]">
                  <PlaceholderFrame variant={c.variant} tone={c.tone} alt={`Placeholder image for ${c.title}`} label={false} anchor="center" />
                </div>
              </ImageReveal>
              <Caption p={c} n="03" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-16 flex justify-center">
          <ButtonLink href="/projects" variant="outline">View all projects</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

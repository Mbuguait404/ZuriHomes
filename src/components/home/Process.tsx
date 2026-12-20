import { Reveal } from "@/components/motion/Reveal";
import { processSteps } from "@/content/demo";

export function Process() {
  return (
    <section className="py-24 md:py-36" aria-labelledby="process-heading">
      <div className="container-arch">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label text-forest">07 &nbsp;Process</p>
            <h2 id="process-heading" className="display mt-4 text-[clamp(2.4rem,5vw,4.75rem)]">
              Five stages, <em>one thread</em>
            </h2>
          </div>
          <p className="self-end text-ink-muted lg:col-span-4 lg:col-start-9">
            A clear sequence, so you always know what has been decided and what comes next.
          </p>
        </div>

        <ol className="relative mt-16 md:mt-24 lg:grid lg:grid-cols-5">
          {/* continuous datum line on desktop */}
          <span aria-hidden className="hairline absolute left-0 right-0 top-[1.1rem] hidden border-t lg:block" />
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative pb-12 pl-10 lg:pb-0 lg:pl-0 lg:pr-8">
              {/* mobile vertical rule */}
              <span aria-hidden className="hairline absolute bottom-0 left-[0.55rem] top-3 border-l lg:hidden" />
              <span
                aria-hidden
                className="absolute left-0 top-[0.35rem] size-[1.1rem] rounded-full border border-forest bg-ivory lg:relative lg:top-0 lg:block"
              >
                <span className="absolute inset-[3px] rounded-full bg-forest" />
              </span>
              <p className="label tabular mt-0 text-ink-muted lg:mt-8">Stage {String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-2 text-[2.2rem]">{s.title}</h3>
              <p className="mt-3 max-w-[16rem] text-[0.95rem] text-ink-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

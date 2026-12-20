import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";

const principles = [
  { title: "Begin with the site", text: "Orientation, climate and context come before form. A good plan is a response, not an imposition." },
  { title: "Proportion before ornament", text: "Calm, well-proportioned spaces and honest materials age better than decoration." },
  { title: "Drawn to be built", text: "Every line is resolved with construction in mind, so the design survives contact with the site." },
];

export function Philosophy() {
  return (
    <section className="on-dark bg-charcoal py-24 text-ivory md:py-36" aria-labelledby="philosophy-heading">
      <div className="container-arch">
        <p className="label text-stone">06 &nbsp;Design philosophy</p>

        <div className="mt-8 grid gap-14 lg:grid-cols-12">
          <h2
            id="philosophy-heading"
            className="display text-[clamp(2.6rem,6.4vw,6.5rem)] lg:col-span-8"
          >
            <Reveal as="span" className="block">Quiet buildings,</Reveal>
            <Reveal as="span" className="block lg:pl-[12%]" delay={0.1}>
              <em className="text-sage">carefully made.</em>
            </Reveal>
          </h2>
        </div>

        <ImageReveal className="mt-16 aspect-[21/9] md:mt-24">
          <PlaceholderFrame
            variant="courtyard"
            tone="dusk"
            anchor="center"
            alt="Placeholder panoramic elevation of a low courtyard pavilion with regular column rhythm"
          />
        </ImageReveal>

        <ul className="mt-16 grid gap-0 md:mt-24 md:grid-cols-3 md:gap-10">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1} className="border-t border-ivory/20 py-8 md:py-6">
              <p className="label tabular text-sage">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-6 text-[2rem]">{p.title}</h3>
              <p className="mt-4 max-w-sm text-[0.95rem] text-stone">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

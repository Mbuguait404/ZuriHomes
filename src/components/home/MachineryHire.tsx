import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ContactActions } from "@/components/machinery/MachineActions";
import { machinery } from "@/content/machinery";

/** Utilitarian "register" layout: deliberately denser than the architecture sections. */
export function MachineryHire() {
  return (
    <section className="on-dark bg-charcoal py-24 text-ivory md:py-36" aria-labelledby="hire-heading">
      <div className="container-arch">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label text-stone">04 &nbsp;Plant hire</p>
            <h2 id="hire-heading" className="display mt-4 text-[clamp(2.4rem,5vw,4.75rem)]">
              Machinery, <em className="text-sage">ready when the site is</em>
            </h2>
          </div>
          <p className="self-end text-stone-soft lg:col-span-4 lg:col-start-9">
            Equipment for foundations, concrete and civil works. Tell us what you need and where, and we will respond
            with availability.
          </p>
        </div>

        <ImageReveal className="mt-14 aspect-[4/3] lg:aspect-[16/9]">
          <PlaceholderFrame
            variant="machine"
            tone="dusk"
            anchor="bottom"
            alt="Placeholder line drawing of a tracked excavator beside a spoil heap"
            label="Placeholder · replace with photograph of client's own equipment"
          />
        </ImageReveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {machinery.map((m, i) => (
              <Reveal as="li" key={m.slug} delay={(i % 2) * 0.05} className="border-t border-ivory/20">
                <Link href={`/machinery-hire/${m.slug}`} className="group flex items-baseline gap-4 py-5">
                  <span className="label tabular w-6 text-stone">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">
                    <span className="display block text-[1.6rem] transition-colors duration-300 group-hover:text-sage md:text-[1.8rem]">
                      {m.name}
                    </span>
                    <span className="label mt-1 block text-stone">{m.category}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-4 opacity-40 transition-opacity group-hover:opacity-100" strokeWidth={1.25} />
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="label text-stone">Request equipment</p>
              <p className="display mt-4 text-[2rem] leading-tight">Need a machine this week?</p>
              <p className="mt-4 text-[0.95rem] text-stone">
                Fleet availability is confirmed per request. Mention the machine, dates and site location.
              </p>
              <ContactActions
                tone="dark"
                quoteHref="/get-a-quote?service=machinery-hire"
                message="Hello, I would like to enquire about hiring equipment. Could you please share availability, rates and delivery options?"
                className="mt-8 flex flex-col gap-3"
              />
              <Link href="/machinery-hire" className="label link-draw mt-8 inline-block py-2">
                View all machinery
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

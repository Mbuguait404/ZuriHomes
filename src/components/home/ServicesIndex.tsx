"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { demoServices } from "@/content/demo";
import { cn } from "@/lib/utils";

/** Editorial index: a typographic list with a sticky image that follows hover/focus. */
export function ServicesIndex() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = demoServices[active] ?? demoServices[0]!;

  return (
    <section className="bg-ivory-deep py-24 md:py-36" aria-labelledby="services-heading">
      <div className="container-arch">
        <p className="label text-forest">03 &nbsp;Services</p>
        <h2 id="services-heading" className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.75rem)]">
          From first sketch to <em>finished building</em>
        </h2>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <ol className="lg:col-span-7">
            {demoServices.map((s, i) => (
              <li key={s.slug} className="hairline border-t last:border-b">
                <Link
                  href={`/services/${s.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-6 md:grid-cols-[3.5rem_1fr_auto] md:py-7"
                >
                  <span className="label tabular text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span
                      className={cn(
                        "display block text-[1.9rem] transition-[color,transform] duration-500 ease-[var(--ease-arch)] md:text-[2.5rem]",
                        active === i ? "translate-x-1 text-forest" : "group-hover:translate-x-1",
                      )}
                    >
                      {s.title}
                    </span>
                    <span className="mt-2 block max-w-md text-[0.95rem] text-ink-muted lg:hidden">{s.summary}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className={cn("size-5 transition-opacity", active === i ? "opacity-100" : "opacity-30")}
                    strokeWidth={1.25}
                  />
                </Link>
              </li>
            ))}
          </ol>

          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={current.slug}
                    className="absolute inset-0"
                    initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <PlaceholderFrame
                      variant={current.variant}
                      tone={current.tone}
                      alt={`Placeholder illustration for ${current.title}`}
                      anchor="center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-5 max-w-sm text-[0.95rem] text-ink-muted" aria-live="polite">
                {current.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

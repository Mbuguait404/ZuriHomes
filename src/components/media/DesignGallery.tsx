"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Lightbox } from "@/components/media/Lightbox";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { designCategories, designs3d, type DesignCategory } from "@/content/designs3d";
import { cn } from "@/lib/utils";

const ratio = { tall: "aspect-[3/4]", wide: "aspect-[4/3]", square: "aspect-square" } as const;

export function DesignGallery() {
  const [cat, setCat] = useState<DesignCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = designs3d.filter((d) => cat === "All" || d.category === cat);
  const items = list.map((d) => ({ variant: d.variant, tone: d.tone, alt: `Placeholder 3D visual: ${d.title}`, caption: `${d.title} (${d.category})` }));

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)]">
        {(["All", ...designCategories] as const).map((c) => (
          <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={cn("label shrink-0 border px-5 py-3 transition-colors", cat === c ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30 hover:bg-charcoal hover:text-ivory")}>{c}</button>
        ))}
      </div>
      <ul className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6 [&>li]:break-inside-avoid">
        {list.map((d, i) => (
          <li key={d.id}>
            <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left" aria-label={`Open ${d.title}`}>
              <div className={cn("relative overflow-hidden", ratio[d.ratio])}>
                <div className="h-full transition-transform duration-[1200ms] ease-[var(--ease-arch)] group-hover:scale-[1.04]">
                  <PlaceholderFrame variant={d.variant} tone={d.tone} alt={`Placeholder 3D visual: ${d.title}`} label="Demo" anchor="center" />
                </div>
                {d.category === "Walkthrough" && <span className="absolute inset-0 grid place-items-center"><span className="grid size-14 place-items-center rounded-full bg-ivory/90 text-charcoal"><Play className="size-5" aria-hidden /></span></span>}
              </div>
              <p className="label mt-3 flex justify-between text-ink-muted"><span>{d.title}</span><span>{d.category}</span></p>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { Lightbox, type LightboxItem } from "@/components/media/Lightbox";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { cn } from "@/lib/utils";

/** Main image + thumbnails; any image opens the zoomable lightbox. */
export function ImageGallery({ items, label }: { items: LightboxItem[]; label?: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const current = items[active];
  if (!current) return null;
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(active)}
        className="group relative block aspect-[4/3] w-full overflow-hidden text-left"
        aria-label={`Open ${current.caption} full screen`}
      >
        <div className="h-full w-full transition-transform duration-[1200ms] ease-[var(--ease-arch)] group-hover:scale-[1.02]">
          <PlaceholderFrame variant={current.variant} tone={current.tone} alt={current.alt} label={label ?? false} />
        </div>
        <span className="label absolute right-3 top-3 flex items-center gap-2 bg-ivory px-3 py-2 text-charcoal">
          <Expand aria-hidden className="size-3.5" strokeWidth={1.5} /> Enlarge
        </span>
      </button>
      {items.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3">
          {items.map((it, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${it.caption}`}
                aria-current={i === active}
                className={cn("block aspect-[4/3] w-full overflow-hidden border-2 transition-opacity", i === active ? "border-forest" : "border-transparent opacity-60 hover:opacity-100")}
              >
                <PlaceholderFrame variant={it.variant} tone={it.tone} alt={it.alt} label={false} anchor="center" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}

/** Grid of drawings that open in the lightbox. */
export function DrawingGrid({ items }: { items: LightboxItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2">
        {items.map((it, i) => (
          <li key={i}>
            <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left" aria-label={`Open ${it.caption}, zoomable`}>
              <div className="aspect-[4/3] overflow-hidden border border-charcoal/15">
                <div className="h-full w-full transition-transform duration-700 ease-[var(--ease-arch)] group-hover:scale-[1.03]">
                  <PlaceholderFrame variant={it.variant} tone={it.tone} alt={it.alt} label="Placeholder drawing" anchor="center" />
                </div>
              </div>
              <p className="label mt-3 flex items-center justify-between text-ink-muted">
                {it.caption}
                <Expand aria-hidden className="size-3.5" strokeWidth={1.5} />
              </p>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import { PlaceholderFrame, type PlaceholderTone, type PlaceholderVariant } from "@/components/media/PlaceholderFrame";

export type LightboxItem = { variant: PlaceholderVariant; tone: PlaceholderTone; alt: string; caption: string };

const ZOOMS = [1, 1.6, 2.4, 3.2];

/** Zoomable lightbox: zoom with buttons or +/-, pan by scrolling, navigate with arrows, close with Esc. */
export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: LightboxItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const [zoomState, setZoomState] = useState({ index, level: 0 });
  // Zoom resets whenever the visible item changes (derived, no effect needed).
  const level = zoomState.index === index ? zoomState.level : 0;
  const setLevel = (l: number) => setZoomState({ index, level: Math.max(0, Math.min(ZOOMS.length - 1, l)) });
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
      else if (e.key === "+" || e.key === "=") setLevel(level + 1);
      else if (e.key === "-") setLevel(level - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!item) return null;
  const btn = "grid size-11 place-items-center border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-charcoal disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ivory";

  return (
    <div role="dialog" aria-modal="true" aria-label={item.caption} className="on-dark fixed inset-0 z-[80] flex flex-col bg-charcoal/97 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-ivory md:px-8">
        <p className="label truncate">
          <span className="tabular">{index + 1} / {items.length}</span>
          <span className="mx-3 opacity-40">·</span>
          {item.caption}
        </p>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => setLevel(level - 1)} disabled={level === 0} aria-label="Zoom out">
            <Minus className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" className={btn} onClick={() => setLevel(level + 1)} disabled={level === ZOOMS.length - 1} aria-label="Zoom in">
            <Plus className="size-4" strokeWidth={1.5} />
          </button>
          <button ref={closeRef} type="button" className={btn} onClick={onClose} aria-label="Close">
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0 overflow-auto p-4 md:p-8">
          <div className="mx-auto transition-[width] duration-300" style={{ width: `${ZOOMS[level]! * 100}%`, maxWidth: level === 0 ? "min(100%, 110vh)" : undefined }}>
            <div className="aspect-[4/3] w-full overflow-hidden">
              <PlaceholderFrame variant={item.variant} tone={item.tone} alt={item.alt} anchor="center" />
            </div>
          </div>
        </div>
        {items.length > 1 && (
          <>
            <button type="button" className={`${btn} absolute left-3 top-1/2 -translate-y-1/2 bg-charcoal/70`} onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label="Previous image">
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button type="button" className={`${btn} absolute right-3 top-1/2 -translate-y-1/2 bg-charcoal/70`} onClick={() => onIndex((index + 1) % items.length)} aria-label="Next image">
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

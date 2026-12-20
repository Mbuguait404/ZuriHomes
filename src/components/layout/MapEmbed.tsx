"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/** Google Maps loads only on request, protecting performance and visitor privacy. */
export function MapEmbed({ query }: { query: string }) {
  const [on, setOn] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-deep lg:aspect-[16/10]">
      {on ? (
        <iframe title={`Map: ${query}`} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center">
          <div>
            <MapPin aria-hidden className="mx-auto size-7 text-forest" strokeWidth={1.25} />
            <p className="mt-3 text-[0.95rem] text-ink-muted">{query}</p>
            <button type="button" onClick={() => setOn(true)} className="label mt-5 border border-charcoal/40 px-6 py-3 transition-colors hover:bg-charcoal hover:text-ivory">Load Google Map</button>
          </div>
        </div>
      )}
    </div>
  );
}

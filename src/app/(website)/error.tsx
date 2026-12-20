"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="pb-24 pt-[calc(var(--header-h)+6rem)]">
      <div className="container-arch">
        <h1 className="display text-[clamp(2.6rem,6vw,5rem)]">Something went <em>wrong</em></h1>
        <p className="mt-4 max-w-md text-ink-muted">Please try again. If the problem continues, contact us by phone or WhatsApp.</p>
        <button type="button" onClick={reset} className="label mt-8 bg-charcoal px-7 py-4 text-ivory hover:bg-forest">Try again</button>
      </div>
    </section>
  );
}

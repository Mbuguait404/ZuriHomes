import Link from "next/link";

export function NotFoundView() {
  return (
    <section className="pb-24 pt-[calc(var(--header-h)+6rem)] md:pb-40">
      <div className="container-arch">
        <p className="label text-forest">404</p>
        <h1 className="display mt-4 text-[clamp(3rem,8vw,7rem)]">This page <em>was not found</em></h1>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="label bg-charcoal px-7 py-4 text-center text-ivory hover:bg-forest">Back to home</Link>
          <Link href="/house-plans" className="label border border-charcoal/40 px-7 py-4 text-center hover:bg-charcoal hover:text-ivory">Browse house plans</Link>
          <Link href="/machinery-hire" className="label border border-charcoal/40 px-7 py-4 text-center hover:bg-charcoal hover:text-ivory">Machinery hire</Link>
        </div>
      </div>
    </section>
  );
}

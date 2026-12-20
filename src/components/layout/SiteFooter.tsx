import Link from "next/link";
import { mainNav, site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  const wa = buildWhatsAppUrl("Hello, I would like to discuss a project.");
  return (
    <footer className="on-dark bg-charcoal pb-16 text-ivory lg:pb-0">
      <div className="container-arch pt-20 md:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label text-stone">Begin a conversation</p>
            <Link
              href="/contact"
              className="display mt-6 block text-[clamp(2.6rem,6vw,5.5rem)] transition-colors hover:text-sage"
            >
              Let&rsquo;s build <em>something good</em>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:pl-12">
            <div>
              <h2 className="label text-stone">Explore</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {mainNav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-draw">{n.label}</Link>
                  </li>
                ))}
                <li><Link href="/resources" className="link-draw">Resources</Link></li>
                <li><Link href="/get-a-quote" className="link-draw">Get a quote</Link></li>
                <li><Link href="/contact" className="link-draw">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="label text-stone">Studio</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem] text-stone-soft">
                <li>{site.contact.address}</li>
                <li>{site.contact.hours}</li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="label text-stone">Contact</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                <li><a href={`mailto:${site.contact.email}`} className="link-draw">{site.contact.email}</a></li>
                <li><a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="link-draw">{site.contact.phone}</a></li>
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="link-draw">WhatsApp</a>
                  </li>
                )}
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-draw">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-ivory/15 py-8 text-[0.8rem] text-stone md:mt-28 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li><Link href="/legal/privacy" className="link-draw">Privacy</Link></li>
            <li><Link href="/legal/terms" className="link-draw">Terms</Link></li>
            <li><Link href="/legal/refunds" className="link-draw">Refunds</Link></li>
          </ul>
        </div>
      </div>
      <div aria-hidden className="select-none overflow-hidden whitespace-nowrap pb-2 text-center">
        <span className="display block text-[clamp(4rem,19vw,19rem)] leading-[0.8] text-ivory/[0.06]">
          {site.shortName}
        </span>
      </div>
    </footer>
  );
}

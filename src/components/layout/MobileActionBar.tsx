import { Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** Persistent mobile actions: call, WhatsApp, email. Hidden on large screens. */
export function MobileActionBar() {
  const wa = buildWhatsAppUrl("Hello, I would like to make an enquiry.");
  const tel = `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;
  const items = [
    { href: tel, label: "Call", Icon: Phone, external: false },
    ...(wa ? [{ href: wa, label: "WhatsApp", Icon: MessageCircle, external: true }] : []),
    { href: `mailto:${site.contact.email}`, label: "Email", Icon: Mail, external: false },
  ];
  return (
    <nav
      aria-label="Quick contact"
      className="on-dark fixed inset-x-0 bottom-0 z-30 border-t border-ivory/15 bg-charcoal text-ivory lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map(({ href, label, Icon, external }) => (
          <li key={label} className="border-r border-ivory/10 last:border-r-0">
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="label flex h-14 items-center justify-center gap-2"
            >
              <Icon aria-hidden className="size-[1.05rem]" strokeWidth={1.4} />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

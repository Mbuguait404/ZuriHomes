import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { MapEmbed } from "@/components/layout/MapEmbed";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} by phone, WhatsApp, email or enquiry form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = buildWhatsAppUrl("Hello, I would like to make an enquiry.");
  const tel = `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;
  const rows = [
    { Icon: Phone, label: "Telephone", node: <a href={tel} className="link-draw">{site.contact.phone}</a> },
    { Icon: Mail, label: "Email", node: <a href={`mailto:${site.contact.email}`} className="link-draw">{site.contact.email}</a> },
    { Icon: MapPin, label: "Location", node: site.contact.address },
    { Icon: Clock, label: "Business hours", node: site.contact.hours },
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>Let&rsquo;s talk about <em>your project</em></>} intro="Call, message on WhatsApp or send an enquiry. Tell us what you need and we will respond." />
      <section className="pb-20 md:pb-28">
        <div className="container-arch grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <dl className="hairline border-t">
              {rows.map(({ Icon, label, node }) => (
                <div key={label} className="hairline flex gap-5 border-b py-5">
                  <Icon aria-hidden className="mt-1 size-5 shrink-0 text-forest" strokeWidth={1.25} />
                  <div><dt className="label text-ink-muted">{label}</dt><dd className="mt-1 text-[1.05rem]">{node}</dd></div>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              {wa && <ButtonLink href={wa} external>Message on WhatsApp</ButtonLink>}
              <ButtonLink href={tel} variant="outline">Call now</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="display text-[2.2rem]">Send an enquiry</h2>
            <p className="mt-2 mb-8 text-ink-muted">Need a price? Use the <a href="/get-a-quote" className="underline">quote form</a> for plans, machinery or design work.</p>
            <EnquiryForm />
          </div>
        </div>
      </section>
      <section className="pb-24 md:pb-32" aria-label="Map">
        <div className="container-arch"><MapEmbed query={`${site.contact.address.includes("to be confirmed") ? "Kenya" : site.contact.address}`} /></div>
      </section>
    </>
  );
}

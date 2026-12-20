import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { site } from "@/content/site";

type Section = { h: string; p: string[] };
const docs: Record<string, { title: string; sections: Section[] }> = {
  privacy: {
    title: "Privacy policy",
    sections: [
      { h: "What we collect", p: [`When you send an enquiry or place an order, ${site.name} collects your name, email, phone number and the details you provide, so that we can respond and fulfil your request.`] },
      { h: "How we use it", p: ["We use your details only to answer your enquiry, process your order, deliver files and keep records. We do not sell your information."] },
      { h: "Storage and retention", p: ["Enquiries and orders are stored on our servers. We keep them for as long as needed to serve you and meet legal obligations."] },
      { h: "Your choices", p: [`You may ask us to correct or delete your information by contacting us at ${site.contact.email}.`] },
      { h: "Third parties", p: ["Maps are loaded from Google only when you choose to load them. If an online payment provider is enabled, payment details are handled by that provider and not stored by us."] },
    ],
  },
  terms: {
    title: "Terms of sale and use",
    sections: [
      { h: "Plans and drawings", p: ["Digital plans are supplied for the purchaser's own project. They may not be resold or redistributed. Local authority approvals, structural and services checks remain the purchaser's responsibility unless agreed in writing."] },
      { h: "Pricing and availability", p: ["Prices shown are in Kenya shillings. Items marked as enquiry only are priced on request. Availability of plans, modifications and hired equipment is confirmed on enquiry."] },
      { h: "Machinery hire", p: ["Hire terms, rates, deposits, delivery and operator arrangements are agreed in a written quotation before the hire begins."] },
      { h: "Liability", p: ["Information on this website is general. Please obtain professional advice before making building decisions."] },
    ],
  },
  refunds: {
    title: "Refund policy",
    sections: [
      { h: "Digital downloads", p: ["Because drawing packages are digital products delivered immediately after payment, they are generally not refundable once downloaded."] },
      { h: "Problems with your order", p: [`If you cannot access your files or receive the wrong package, contact us at ${site.contact.email} with your order number and we will correct it or refund you.`] },
      { h: "Duplicate payments", p: ["If you are charged twice for the same order, we will refund the duplicate."] },
    ],
  },
};

type Params = { doc: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => Object.keys(docs).map((doc) => ({ doc }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const d = docs[(await params).doc];
  return d ? { title: d.title, alternates: { canonical: `/legal/${(await params).doc}` } } : {};
}

export default async function LegalPage({ params }: { params: Promise<Params> }) {
  const d = docs[(await params).doc];
  if (!d) notFound();
  return (
    <>
      <PageHeader eyebrow="Legal" title={d.title} />
      <section className="pb-24 md:pb-32">
        <div className="container-arch max-w-3xl">
          <p className="label mb-10 border-l-2 border-forest pl-4 text-ink-muted">Template. This text must be reviewed by a qualified legal professional before the site goes live.</p>
          <div className="space-y-10">
            {d.sections.map((s) => (
              <section key={s.h}>
                <h2 className="display text-[1.9rem]">{s.h}</h2>
                {s.p.map((t) => <p key={t} className="mt-3 text-ink-muted">{t}</p>)}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

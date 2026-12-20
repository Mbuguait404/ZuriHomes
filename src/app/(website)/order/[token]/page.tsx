import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { getPlan } from "@/content/plans";
import { site } from "@/content/site";
import { getOrder } from "@/lib/orders";
import { formatKes } from "@/lib/money";
import { signToken, verifyToken } from "@/lib/tokens";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Your order", robots: { index: false, follow: false } };

export default async function OrderPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const t = verifyToken<{ o: string }>(decodeURIComponent(token));
  if (!t) notFound();
  const order = await getOrder(t.o);
  if (!order) notFound();

  const paid = order.status === "PAID";
  const wa = buildWhatsAppUrl(`Hello, my order is ${order.number}${paid ? "." : ". I have made the payment, please confirm."}`);
  const mpesa = {
    paybill: process.env.MPESA_PAYBILL,
    till: process.env.MPESA_TILL,
    account: process.env.MPESA_ACCOUNT_NAME,
  };

  // Short-lived signed links (10 min). Reload the page for fresh ones.
  const downloads = paid
    ? order.items.flatMap((item) => {
        const files = getPlan(item.planSlug)?.packages.find((p) => p.id === item.packageId)?.files ?? [];
        return files.map((f, i) => ({
          label: `${item.title.split(":")[0]}: ${f.name}`,
          href: `/api/downloads/${signToken({ o: order.id, s: item.planSlug, k: item.packageId, i }, 600)}`,
        }));
      })
    : [];

  return (
    <>
      <PageHeader
        eyebrow={`Order ${order.number}`}
        title={paid ? <>Payment <em>confirmed</em></> : order.status === "FAILED" ? <>Payment <em>failed</em></> : <>Order <em>received</em></>}
      />
      <section className="pb-24 md:pb-32">
        <div className="container-arch grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {paid && (
              <div>
                <h2 className="label text-forest">Your files</h2>
                {downloads.length > 0 ? (
                  <ul className="hairline mt-4 border-t">
                    {downloads.map((d) => (
                      <li key={d.href} className="hairline border-b">
                        <a href={d.href} className="group flex items-center justify-between gap-4 py-5">
                          <span>{d.label}</span>
                          <Download aria-hidden className="size-5 text-forest" strokeWidth={1.4} />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-ink-muted">Your files will be sent to you directly by {site.name}. Contact us if you do not hear from us shortly.</p>
                )}
                <p className="mt-4 text-[0.85rem] text-ink-muted">Download links expire after 10 minutes and each file can be downloaded a limited number of times. Reload this page for fresh links. Bookmark this page to return later.</p>
              </div>
            )}

            {order.status === "PENDING" && (
              <div>
                <h2 className="label text-forest">How to pay</h2>
                {order.paymentUrl ? (
                  <>
                    <p className="mt-4 text-ink-muted">Complete your payment securely with our payment provider. This page updates once the payment is verified.</p>
                    <div className="mt-6"><ButtonLink href={order.paymentUrl}>Continue to payment</ButtonLink></div>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-ink-muted">Pay by M-Pesa, quoting your order number. We confirm payment manually, after which your download links appear on this page.</p>
                    <dl className="hairline mt-6 border-t">
                      {[
                        ["Amount", formatKes(order.totalKes)],
                        ["Reference", order.number],
                        mpesa.paybill ? ["M-Pesa paybill", mpesa.paybill] : null,
                        mpesa.till ? ["M-Pesa till", mpesa.till] : null,
                        mpesa.account ? ["Account name", mpesa.account] : null,
                      ].filter((r): r is string[] => Boolean(r)).map(([k, v]) => (
                        <div key={k} className="hairline flex justify-between gap-6 border-b py-3"><dt className="text-ink-muted">{k}</dt><dd className="tabular font-medium">{v}</dd></div>
                      ))}
                    </dl>
                    {!mpesa.paybill && !mpesa.till && <p className="mt-4 border-l-2 border-forest pl-4 text-[0.9rem] text-ink-muted">Payment details will be shared with you on WhatsApp or by phone. Use the button below to ask for them.</p>}
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      {wa && <ButtonLink href={wa} external>Tell us you have paid</ButtonLink>}
                      <a href={`/order/${token}`} className="label border border-charcoal/40 px-7 py-4 text-center hover:bg-charcoal hover:text-ivory">Refresh status</a>
                    </div>
                  </>
                )}
              </div>
            )}

            {(order.status === "FAILED" || order.status === "CANCELLED") && (
              <p className="text-ink-muted">This order was not completed. You can place a new order from the cart, or <Link href="/contact" className="underline">contact us</Link>.</p>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-ivory-deep p-7">
              <p className="label text-ink-muted">Order summary</p>
              <ul className="mt-4 space-y-3">
                {order.items.map((i) => (
                  <li key={i.packageId} className="flex justify-between gap-4 text-[0.95rem]"><span>{i.title}</span><span className="tabular">{formatKes(i.priceKes)}</span></li>
                ))}
              </ul>
              <p className="hairline mt-5 flex justify-between border-t pt-4"><span className="label">Total</span><span className="display tabular text-[1.8rem]">{formatKes(order.totalKes)}</span></p>
              <p className="label mt-5 text-ink-muted">Status: <span className="text-charcoal">{order.status}</span></p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

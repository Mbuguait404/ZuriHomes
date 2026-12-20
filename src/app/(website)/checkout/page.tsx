import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <PageHeader eyebrow="Checkout" title={<>Your <em>details</em></>} />
      <section className="pb-24 md:pb-32"><div className="container-arch"><CheckoutForm /></div></section>
    </>
  );
}

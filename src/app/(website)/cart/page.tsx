import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CartView } from "@/components/checkout/CartView";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <>
      <PageHeader eyebrow="Cart" title={<>Your <em>cart</em></>} />
      <section className="pb-24 md:pb-32"><div className="container-arch"><CartView /></div></section>
    </>
  );
}

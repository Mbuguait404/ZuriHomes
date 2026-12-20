"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { getPlan } from "@/content/plans";
import { formatKes } from "@/lib/money";

export function CartView() {
  const { items, remove } = useCart();
  const lines = items.flatMap((i) => {
    const plan = getPlan(i.planSlug);
    const pkg = plan?.packages.find((p) => p.id === i.packageId);
    return plan && pkg && pkg.priceKes !== null ? [{ item: i, plan, pkg, price: pkg.priceKes }] : [];
  });
  const total = lines.reduce((s, l) => s + l.price, 0);

  if (lines.length === 0) {
    return (
      <div className="hairline border-y py-16 text-center">
        <p className="display text-[2rem]">Your cart is empty</p>
        <p className="mx-auto mt-3 max-w-md text-ink-muted">Browse the catalogue and add a drawing package to buy it online.</p>
        <Link href="/house-plans" className="label mt-8 inline-block bg-charcoal px-7 py-4 text-ivory transition-colors hover:bg-forest">Browse house plans</Link>
      </div>
    );
  }
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <ul className="hairline border-t lg:col-span-8">
        {lines.map(({ item, plan, pkg, price }) => (
          <li key={`${item.planSlug}:${item.packageId}`} className="hairline flex items-start gap-6 border-b py-6">
            <div className="flex-1">
              <p className="label text-forest">{plan.reference}</p>
              <Link href={`/house-plans/${plan.slug}`} className="display mt-1 block text-[1.8rem] hover:text-forest">{plan.title}</Link>
              <p className="mt-1 text-[0.92rem] text-ink-muted">{pkg.name}</p>
            </div>
            <p className="tabular">{formatKes(price)}</p>
            <button type="button" onClick={() => remove(item)} aria-label={`Remove ${plan.title} from cart`} className="p-2 text-ink-muted hover:text-charcoal">
              <Trash2 className="size-4" strokeWidth={1.5} />
            </button>
          </li>
        ))}
      </ul>
      <aside className="lg:col-span-4">
        <div className="bg-ivory-deep p-7">
          <p className="label text-ink-muted">Order total</p>
          <p className="display tabular mt-2 text-[2.6rem]">{formatKes(total)}</p>
          <p className="mt-3 text-[0.85rem] text-ink-muted">Digital download. Final price is confirmed by our server at checkout.</p>
          <Link href="/checkout" className="label mt-6 block bg-charcoal px-7 py-4 text-center text-ivory transition-colors hover:bg-forest">Continue to checkout</Link>
        </div>
      </aside>
    </div>
  );
}

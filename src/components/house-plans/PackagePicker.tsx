"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatKes } from "@/lib/money";
import type { PlanPackage } from "@/content/plans";
import { cn } from "@/lib/utils";

export function PackagePicker({ planSlug, packages, isDemo, demoSales }: { planSlug: string; packages: PlanPackage[]; isDemo: boolean; demoSales: boolean }) {
  const firstBuyable = packages.find((p) => p.priceKes !== null)?.id ?? packages[0]?.id ?? "";
  const [selected, setSelected] = useState(firstBuyable);
  const { items, add } = useCart();
  const pkg = packages.find((p) => p.id === selected);
  const inCart = items.some((i) => i.planSlug === planSlug && i.packageId === selected);
  const buyable = pkg?.priceKes != null && (!isDemo || demoSales);

  return (
    <div>
      <fieldset>
        <legend className="label text-ink-muted">Package</legend>
        <div className="hairline mt-3 border-t">
          {packages.map((p) => (
            <label key={p.id} className={cn("hairline flex cursor-pointer items-start gap-4 border-b py-4 transition-colors", selected === p.id && "bg-ivory-deep/70")}>
              <input type="radio" name={`pkg-${planSlug}`} value={p.id} checked={selected === p.id} onChange={() => setSelected(p.id)} className="mt-1.5 size-4 accent-[var(--color-forest)]" />
              <span className="flex-1">
                <span className="block text-[0.98rem] font-medium">{p.name}</span>
                <span className="mt-1 block text-[0.88rem] text-ink-muted">{p.description}</span>
              </span>
              <span className="tabular whitespace-nowrap text-[0.95rem]">{p.priceKes === null ? "On enquiry" : formatKes(p.priceKes)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {isDemo && pkg?.priceKes != null && !demoSales && (
        <p className="mt-4 border-l-2 border-forest pl-4 text-[0.85rem] text-ink-muted">Demo plan with sample pricing: not for sale.</p>
      )}
      {isDemo && pkg?.priceKes != null && demoSales && (
        <p className="mt-4 border-l-2 border-forest pl-4 text-[0.85rem] text-ink-muted">Demo plan with sample pricing. Test purchases are enabled in this environment.</p>
      )}

      {inCart ? (
        <Link href="/cart" className="label mt-6 flex items-center justify-center gap-2 bg-forest px-7 py-4 text-white">
          <Check aria-hidden className="size-4" /> Added. View cart
        </Link>
      ) : (
        <button
          type="button"
          disabled={!buyable}
          onClick={() => pkg && add({ planSlug, packageId: pkg.id })}
          className="label mt-6 w-full bg-charcoal px-7 py-4 text-ivory transition-colors hover:bg-forest disabled:cursor-not-allowed disabled:bg-charcoal/30 disabled:text-charcoal/70"
        >
          {pkg?.priceKes === null ? "Enquiry only: ask for a quote" : buyable ? "Add to cart" : "Not available to buy"}
        </button>
      )}
    </div>
  );
}

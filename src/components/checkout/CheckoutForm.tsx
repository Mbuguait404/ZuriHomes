"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Field, TextInput } from "@/components/forms/fields";
import { useCart } from "@/hooks/useCart";
import { getPlan } from "@/content/plans";
import { formatKes } from "@/lib/money";
import { checkoutSchema } from "@/lib/validations";
import { z } from "zod";

const customerSchema = checkoutSchema.shape.customer;
type Customer = z.infer<typeof customerSchema>;

export function CheckoutForm() {
  const { items, clear } = useCart();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Customer>({
    resolver: zodResolver(customerSchema),
    defaultValues: { fullName: "", email: "", phone: "" },
  });

  const lines = items.flatMap((i) => {
    const plan = getPlan(i.planSlug);
    const pkg = plan?.packages.find((p) => p.id === i.packageId);
    return plan && pkg && pkg.priceKes !== null ? [{ plan, pkg, price: pkg.priceKes }] : [];
  });
  const total = lines.reduce((s, l) => s + l.price, 0);

  if (lines.length === 0) {
    return (
      <p className="text-ink-muted">
        Your cart is empty. <Link href="/house-plans" className="underline">Browse house plans</Link>.
      </p>
    );
  }

  async function onSubmit(customer: Customer) {
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer, items }),
      });
      const json = (await res.json()) as { ok?: boolean; redirect?: string; error?: string };
      if (!res.ok || !json.redirect) {
        setError(json.error ?? "Something went wrong. Please try again.");
        return;
      }
      clear();
      window.location.assign(json.redirect);
    } catch {
      setError("Network problem. Please check your connection and try again.");
    }
  }

  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-7 lg:col-span-7">
        <Field label="Full name" htmlFor="fullName" error={errors.fullName?.message}>
          <TextInput id="fullName" autoComplete="name" {...register("fullName")} />
        </Field>
        <Field label="Email (your order link is shown after checkout)" htmlFor="email" error={errors.email?.message}>
          <TextInput id="email" type="email" autoComplete="email" {...register("email")} />
        </Field>
        <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <TextInput id="phone" type="tel" autoComplete="tel" placeholder="+254 ..." {...register("phone")} />
        </Field>
        {error && <p role="alert" className="border-l-2 border-red-800 pl-4 text-[0.95rem] text-red-900">{error}</p>}
        <div>
          <button type="submit" disabled={isSubmitting} className="label inline-flex items-center gap-3 bg-charcoal px-8 py-4 text-ivory transition-colors hover:bg-forest disabled:opacity-60">
            {isSubmitting && <Loader2 aria-hidden className="size-4 animate-spin" />}
            {isSubmitting ? "Creating your order" : "Place order"}
          </button>
          <p className="mt-4 text-[0.8rem] text-ink-muted">
            By placing an order you accept our <Link href="/legal/terms" className="underline">terms</Link> and <Link href="/legal/refunds" className="underline">refund policy</Link>.
          </p>
        </div>
      </form>

      <aside className="lg:col-span-5">
        <div className="bg-ivory-deep p-7">
          <p className="label text-ink-muted">Your order</p>
          <ul className="mt-4 space-y-3">
            {lines.map((l) => (
              <li key={l.pkg.id} className="flex justify-between gap-4 text-[0.95rem]">
                <span>{l.plan.reference} {l.plan.title}<span className="block text-[0.85rem] text-ink-muted">{l.pkg.name}</span></span>
                <span className="tabular">{formatKes(l.price)}</span>
              </li>
            ))}
          </ul>
          <p className="hairline mt-5 flex justify-between border-t pt-4"><span className="label">Total</span><span className="display tabular text-[1.8rem]">{formatKes(total)}</span></p>
        </div>
      </aside>
    </div>
  );
}

import "server-only";
import type { Order } from "@/lib/orders";

/**
 * Payment provider abstraction.
 *
 * - "manual" (default): no external service. The order is recorded as PENDING and the
 *   customer pays by M-Pesa/bank using the details in the environment. The owner then
 *   confirms payment (see /api/admin/orders/[number]/mark-paid). Nothing is faked: the
 *   order stays PENDING until a human or a verified provider webhook marks it paid.
 * - "paystack": enabled only when PAYSTACK_SECRET_KEY is set. Requires a Paystack
 *   merchant account that supports KES. NOT tested against the live API in this repo.
 */
export type PaymentInit =
  | { kind: "redirect"; url: string; providerRef: string }
  | { kind: "manual" };

export type PaymentProvider = {
  id: "manual" | "paystack";
  init(order: Order, callbackUrl: string): Promise<PaymentInit>;
};

const manual: PaymentProvider = {
  id: "manual",
  async init() {
    return { kind: "manual" };
  },
};

const paystack: PaymentProvider = {
  id: "paystack",
  async init(order, callbackUrl) {
    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        email: order.email,
        amount: order.totalKes * 100,
        currency: "KES",
        reference: order.number,
        callback_url: callbackUrl,
      }),
    });
    const json = (await res.json()) as { status?: boolean; data?: { authorization_url?: string; reference?: string } };
    if (!res.ok || !json.status || !json.data?.authorization_url) throw new Error("Payment provider rejected the request");
    return { kind: "redirect", url: json.data.authorization_url, providerRef: json.data.reference ?? order.number };
  },
};

export const getProvider = (): PaymentProvider => (process.env.PAYSTACK_SECRET_KEY ? paystack : manual);

/** Server-side verification with Paystack. Never trust the redirect or webhook body alone. */
export async function verifyPaystack(reference: string, expectedKes: number): Promise<boolean> {
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    cache: "no-store",
  });
  if (!res.ok) return false;
  const json = (await res.json()) as { data?: { status?: string; amount?: number; currency?: string } };
  return json.data?.status === "success" && json.data.amount === expectedKes * 100 && json.data.currency === "KES";
}

import "server-only";
import crypto from "crypto";
import { mutate, readAll } from "@/lib/store";
import { getPlan } from "@/content/plans";

export type OrderStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED";
export type OrderItem = { planSlug: string; packageId: string; title: string; priceKes: number };
export type Order = {
  id: string;
  number: string;
  fullName: string;
  email: string;
  phone: string;
  items: OrderItem[];
  totalKes: number;
  status: OrderStatus;
  provider: string;
  providerRef?: string;
  paymentUrl?: string;
  createdAt: string;
  paidAt?: string;
  /** Download counts per file key "planSlug:packageId:index". */
  downloads: Record<string, number>;
};
type PaymentRecord = { provider: string; providerRef: string; orderId: string; at: string };
type WebhookRecord = { provider: string; eventId: string; at: string };

const ORDERS = "orders";
const PAYMENTS = "payments";
const WEBHOOKS = "webhook-events";

export function newOrderNumber() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `ORD-${d}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

export const demoCheckoutEnabled = () => process.env.DEMO_CHECKOUT === "true";

/** Resolve cart lines against the catalogue. Prices ALWAYS come from the server, never the client. */
export function priceItems(lines: { planSlug: string; packageId: string }[]):
  | { ok: true; items: OrderItem[]; total: number }
  | { ok: false; error: string } {
  const seen = new Set<string>();
  const items: OrderItem[] = [];
  for (const l of lines) {
    const key = `${l.planSlug}:${l.packageId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const plan = getPlan(l.planSlug);
    const pkg = plan?.packages.find((p) => p.id === l.packageId);
    if (!plan || !pkg) return { ok: false, error: "An item in your cart is no longer available." };
    if (pkg.priceKes === null) return { ok: false, error: `${plan.title} (${pkg.name}) is enquiry only.` };
    if (plan.isDemo && !demoCheckoutEnabled()) return { ok: false, error: "Demo plans are not for sale." };
    items.push({ planSlug: plan.slug, packageId: pkg.id, title: `${plan.reference} ${plan.title}: ${pkg.name}`, priceKes: pkg.priceKes });
  }
  return { ok: true, items, total: items.reduce((s, i) => s + i.priceKes, 0) };
}

export async function createOrder(input: Omit<Order, "id" | "number" | "status" | "createdAt" | "downloads">): Promise<Order> {
  const order: Order = {
    ...input,
    id: crypto.randomUUID(),
    number: newOrderNumber(),
    status: "PENDING",
    createdAt: new Date().toISOString(),
    downloads: {},
  };
  await mutate<Order, void>(ORDERS, (rows) => void rows.push(order));
  return order;
}

export async function getOrder(id: string) {
  return (await readAll<Order>(ORDERS)).find((o) => o.id === id) ?? null;
}
export async function getOrderByNumber(number: string) {
  return (await readAll<Order>(ORDERS)).find((o) => o.number === number) ?? null;
}
export const listOrders = () => readAll<Order>(ORDERS);

export async function patchOrder(id: string, patch: Partial<Order>) {
  return mutate<Order, Order | null>(ORDERS, (rows) => {
    const o = rows.find((r) => r.id === id);
    if (!o) return null;
    Object.assign(o, patch);
    return { ...o };
  });
}

/**
 * Idempotent fulfilment: a (provider, providerRef) pair can only be recorded once,
 * and an already-PAID order is returned unchanged.
 */
export async function markPaid(orderId: string, provider: string, providerRef: string): Promise<{ order: Order | null; alreadyPaid: boolean }> {
  const fresh = await mutate<PaymentRecord, boolean>(PAYMENTS, (rows) => {
    if (rows.some((r) => r.provider === provider && r.providerRef === providerRef)) return false;
    rows.push({ provider, providerRef, orderId, at: new Date().toISOString() });
    return true;
  });
  return mutate<Order, { order: Order | null; alreadyPaid: boolean }>(ORDERS, (rows) => {
    const o = rows.find((r) => r.id === orderId);
    if (!o) return { order: null, alreadyPaid: false };
    if (o.status === "PAID") return { order: { ...o }, alreadyPaid: true };
    o.status = "PAID";
    o.paidAt = new Date().toISOString();
    o.providerRef = providerRef;
    void fresh;
    return { order: { ...o }, alreadyPaid: false };
  });
}

/** Returns true the first time an event id is seen. */
export function recordWebhookEvent(provider: string, eventId: string) {
  return mutate<WebhookRecord, boolean>(WEBHOOKS, (rows) => {
    if (rows.some((r) => r.provider === provider && r.eventId === eventId)) return false;
    rows.push({ provider, eventId, at: new Date().toISOString() });
    return true;
  });
}

export const MAX_DOWNLOADS = 5;
/** Atomically consume one download; false when the limit is reached. */
export function consumeDownload(orderId: string, key: string) {
  return mutate<Order, boolean>(ORDERS, (rows) => {
    const o = rows.find((r) => r.id === orderId);
    if (!o) return false;
    const n = o.downloads[key] ?? 0;
    if (n >= MAX_DOWNLOADS) return false;
    o.downloads[key] = n + 1;
    return true;
  });
}

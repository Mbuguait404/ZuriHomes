import crypto from "crypto";
import { getOrderByNumber, markPaid, recordWebhookEvent } from "@/lib/orders";
import { verifyPaystack } from "@/lib/payments";
import { safeEqual } from "@/lib/tokens";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return new Response("Not configured", { status: 503 });

  const raw = await req.text();
  const signature = req.headers.get("x-paystack-signature") ?? "";
  const expected = crypto.createHmac("sha512", secret).update(raw).digest("hex");
  if (!signature || !safeEqual(signature, expected)) return new Response("Invalid signature", { status: 401 });

  let event: { event?: string; data?: { id?: number | string; reference?: string } };
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response("Bad payload", { status: 400 });
  }
  if (event.event !== "charge.success" || !event.data?.reference) return new Response("Ignored", { status: 200 });

  const eventId = String(event.data.id ?? event.data.reference);
  const first = await recordWebhookEvent("paystack", eventId);
  if (!first) return new Response("Duplicate", { status: 200 });

  const order = await getOrderByNumber(event.data.reference);
  if (!order) return new Response("Unknown order", { status: 200 });

  // Do not trust the webhook body: confirm amount and currency with the provider.
  const ok = await verifyPaystack(order.number, order.totalKes);
  if (!ok) return new Response("Verification failed", { status: 200 });

  await markPaid(order.id, "paystack", order.number);
  return new Response("OK", { status: 200 });
}

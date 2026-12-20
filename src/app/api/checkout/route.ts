import { clientIp, rateLimit } from "@/lib/rate-limit";
import { checkoutSchema } from "@/lib/validations";
import { createOrder, patchOrder, priceItems } from "@/lib/orders";
import { getProvider } from "@/lib/payments";
import { signToken } from "@/lib/tokens";
import { site } from "@/content/site";

export const runtime = "nodejs";
const ORDER_LINK_TTL = 60 * 60 * 24 * 60; // 60 days

export async function POST(req: Request) {
  if (!rateLimit(`co:${clientIp(req)}`, 8, 10 * 60_000)) {
    return Response.json({ error: "Too many attempts. Please try again shortly." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Please check your details.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const priced = priceItems(parsed.data.items);
  if (!priced.ok) return Response.json({ error: priced.error }, { status: 422 });

  const provider = getProvider();
  const order = await createOrder({
    ...parsed.data.customer,
    items: priced.items,
    totalKes: priced.total,
    provider: provider.id,
  });
  const token = signToken({ o: order.id }, ORDER_LINK_TTL);
  const orderUrl = `${site.url.replace(/\/$/, "")}/order/${token}`;

  try {
    const init = await provider.init(order, orderUrl);
    if (init.kind === "redirect") {
      await patchOrder(order.id, { paymentUrl: init.url, providerRef: init.providerRef });
      return Response.json({ ok: true, redirect: init.url });
    }
    return Response.json({ ok: true, redirect: `/order/${token}` });
  } catch (e) {
    console.error("payment init failed", e);
    await patchOrder(order.id, { status: "FAILED" });
    return Response.json({ error: "We could not start the payment. Please try again or contact us." }, { status: 502 });
  }
}

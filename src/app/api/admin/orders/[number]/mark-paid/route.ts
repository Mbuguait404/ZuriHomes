import { requireAdmin } from "@/lib/admin";
import { getOrderByNumber, markPaid } from "@/lib/orders";
export const runtime = "nodejs";

/** Owner confirms an M-Pesa/bank payment. Body (optional): { "reference": "<M-Pesa code>" } */
export async function POST(req: Request, ctx: { params: Promise<{ number: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const { number } = await ctx.params;
  const order = await getOrderByNumber(number);
  if (!order) return Response.json({ error: "Order not found" }, { status: 404 });
  const body = (await req.json().catch(() => ({}))) as { reference?: string };
  const ref = (body.reference ?? "").trim().slice(0, 40) || `manual-${order.number}`;
  const { order: updated, alreadyPaid } = await markPaid(order.id, "manual", ref);
  return Response.json({ ok: true, alreadyPaid, status: updated?.status });
}

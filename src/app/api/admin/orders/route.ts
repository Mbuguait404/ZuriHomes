import { requireAdmin } from "@/lib/admin";
import { listOrders } from "@/lib/orders";
export const runtime = "nodejs";
export async function GET(req: Request) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  return Response.json({ orders: await listOrders() });
}

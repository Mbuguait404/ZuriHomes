import "server-only";
import { safeEqual } from "@/lib/tokens";

/** Bearer-token guard for the tiny owner API. No dashboard UI, by design. */
export function requireAdmin(req: Request): Response | null {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return Response.json({ error: "Admin API is not configured (set ADMIN_TOKEN)." }, { status: 503 });
  const given = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!given || !safeEqual(given, expected)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

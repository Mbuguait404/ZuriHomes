import { requireAdmin } from "@/lib/admin";
import { listEnquiries } from "@/lib/enquiries";
export const runtime = "nodejs";
export async function GET(req: Request) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  return Response.json({ enquiries: await listEnquiries() });
}

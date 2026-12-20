import { promises as fs } from "fs";
import path from "path";
import { consumeDownload, getOrder } from "@/lib/orders";
import { getPlan } from "@/content/plans";
import { verifyToken } from "@/lib/tokens";

export const runtime = "nodejs";
const types: Record<string, string> = {
  ".pdf": "application/pdf",
  ".zip": "application/zip",
  ".dwg": "application/acad",
  ".txt": "text/plain; charset=utf-8",
};

type Payload = { o: string; s: string; k: string; i: number };

export async function GET(_req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const t = verifyToken<Payload>(decodeURIComponent(token));
  if (!t) return new Response("This download link is invalid or has expired.", { status: 410 });

  const order = await getOrder(t.o);
  // Entitlement is read from the database record: never from the link alone or a redirect.
  if (!order || order.status !== "PAID") return new Response("Payment not confirmed.", { status: 403 });
  if (!order.items.some((i) => i.planSlug === t.s && i.packageId === t.k)) return new Response("Not part of this order.", { status: 403 });

  const file = getPlan(t.s)?.packages.find((p) => p.id === t.k)?.files[t.i];
  if (!file) return new Response("File not found.", { status: 404 });

  const root = path.resolve(process.env.PRIVATE_FILES_DIR || path.join(process.cwd(), "private-files"));
  const abs = path.resolve(root, file.path);
  if (!abs.startsWith(root + path.sep)) return new Response("Forbidden", { status: 403 });

  let data: Buffer;
  try {
    data = await fs.readFile(abs);
  } catch {
    return new Response("File is not available yet. Please contact us.", { status: 404 });
  }
  if (!(await consumeDownload(order.id, `${t.s}:${t.k}:${t.i}`))) {
    return new Response("Download limit reached. Please contact us.", { status: 429 });
  }
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": types[path.extname(file.name).toLowerCase()] ?? "application/octet-stream",
      "Content-Disposition": `attachment; filename="${file.name.replace(/[^\w.\-]/g, "_")}"`,
      "Cache-Control": "private, no-store",
    },
  });
}

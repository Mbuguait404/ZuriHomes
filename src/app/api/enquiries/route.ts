import { clientIp, rateLimit } from "@/lib/rate-limit";
import { saveEnquiry } from "@/lib/enquiries";
import { enquiryCategories, enquirySchema } from "@/lib/validations";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`enq:${ip}`, 5, 10 * 60_000)) {
    return Response.json({ error: "Too many enquiries. Please wait a few minutes or message us on WhatsApp." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Please check the form and try again.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  // Honeypot: pretend success so bots learn nothing.
  if (parsed.data.website) return Response.json({ ok: true, reference: "ENQ-000000", whatsappUrl: null });

  try {
    const rec = await saveEnquiry(parsed.data, ip);
    const cat = enquiryCategories.find((c) => c.value === rec.category)?.label ?? rec.category;
    const lines = [
      `Hello, I have just sent an enquiry (${rec.reference}).`,
      `Category: ${cat}`,
      rec.planReference ? `Plan: ${rec.planReference}` : "",
      rec.machine ? `Machine: ${rec.machine}` : "",
      rec.hireStart ? `Hire start: ${rec.hireStart}${rec.hireDays ? ` for ${rec.hireDays} days` : ""}` : "",
      rec.siteLocation ? `Site: ${rec.siteLocation}` : "",
      `Name: ${rec.fullName}`,
    ].filter(Boolean);
    return Response.json({ ok: true, reference: rec.reference, whatsappUrl: buildWhatsAppUrl(lines.join("\n")) });
  } catch (e) {
    console.error("enquiry save failed", e);
    return Response.json({ error: "We could not record your enquiry right now. Please use WhatsApp, call or email instead." }, { status: 500 });
  }
}

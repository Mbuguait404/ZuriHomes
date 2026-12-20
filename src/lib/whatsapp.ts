import { site } from "@/content/site";

/**
 * Build a wa.me link with a pre-filled message.
 * Returns null when no WhatsApp number is configured, so callers can fall
 * back to the enquiry form instead of linking to an invented number.
 */
export function buildWhatsAppUrl(message: string, number = site.contact.whatsappNumber) {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function planEnquiryMessage(plan: { reference: string; title?: string }) {
  const name = plan.title ? ` (${plan.title})` : "";
  return `Hello, I am interested in House Plan ${plan.reference}${name}. Could you please share more information about pricing and availability?`;
}

export function hireEnquiryMessage(machineName: string) {
  return `Hello, I would like to enquire about hiring a ${machineName}. Could you please share availability, rates and delivery options?`;
}

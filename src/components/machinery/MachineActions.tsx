import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Real, working contact actions for an enquiry. The shared quote form joins
 * these once the enquiry backend lands; until then nothing here is decorative.
 */
export function ContactActions({
  message,
  tone = "light",
  quoteHref,
  className,
}: {
  message: string;
  tone?: "light" | "dark";
  quoteHref?: string;
  className?: string;
}) {
  const wa = buildWhatsAppUrl(message);
  const tel = `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;
  const subject = encodeURIComponent("Enquiry");
  const body = encodeURIComponent(message);
  return (
    <div className={className ?? "flex flex-col gap-3 sm:flex-row sm:flex-wrap"}>
      {quoteHref && (
        <ButtonLink href={quoteHref} tone={tone} variant="solid">
          Request a quote
        </ButtonLink>
      )}
      {wa && (
        <ButtonLink href={wa} external tone={tone} variant={quoteHref ? "outline" : "solid"}>
          WhatsApp us
        </ButtonLink>
      )}
      <ButtonLink href={tel} tone={tone} variant={wa || quoteHref ? "outline" : "solid"}>
        Call {site.contact.phone}
      </ButtonLink>
      <ButtonLink href={`mailto:${site.contact.email}?subject=${subject}&body=${body}`} tone={tone} variant="outline">
        Email
      </ButtonLink>
    </div>
  );
}

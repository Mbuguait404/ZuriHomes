/**
 * Single source of truth for company details.
 *
 * EVERY value here is a PLACEHOLDER until the client confirms it.
 * Real values are supplied through environment variables so nothing
 * needs to be edited in code at launch (see .env.example).
 */
/**
 * NOTE: Next.js only inlines NEXT_PUBLIC_* into client bundles when they are
 * referenced as literal `process.env.NEXT_PUBLIC_X`. Dynamic lookups (process.env[key])
 * resolve on the server but fall back to placeholders in the browser, causing
 * hydration mismatches. Always pass the literal value into pick().
 */
const pick = (value: string | undefined, fallback: string) => value?.trim() || fallback;

export const site = {
  /** Temporary brand name. Replace via NEXT_PUBLIC_SITE_NAME once confirmed. */
  name: pick(process.env.NEXT_PUBLIC_SITE_NAME, "Practice Name"),
  /** Short form used in the wordmark where space is tight. */
  shortName: pick(process.env.NEXT_PUBLIC_SITE_SHORT_NAME, pick(process.env.NEXT_PUBLIC_SITE_NAME, "Practice Name")),
  descriptor: pick(process.env.NEXT_PUBLIC_SITE_DESCRIPTOR, "Architecture & Construction"),
  /** Tagline supplied in the client brief (provisional, confirm wording). */
  tagline: "Building Dreams. Providing Machinery. Creating Designs.",
  url: pick(process.env.NEXT_PUBLIC_SITE_URL, "http://localhost:3000"),
  description:
    "Architectural design, house plans and construction guidance. Explore thoughtfully crafted plans and discuss your project with us.",

  contact: {
    /** International format, digits only, e.g. 254700000000. Empty = not configured. */
    whatsappNumber: pick(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, ""),
    phone: pick(process.env.NEXT_PUBLIC_CONTACT_PHONE, "+000 000 000 000"),
    email: pick(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "hello@example.com"),
    address: pick(process.env.NEXT_PUBLIC_CONTACT_ADDRESS, "Studio address to be confirmed"),
    hours: pick(process.env.NEXT_PUBLIC_BUSINESS_HOURS, "Business hours to be confirmed"),
  },

  /** Social profiles render only when a URL is supplied. Never invent handles. */
  socials: [
    { label: "Facebook", href: pick(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK, "") },
    { label: "Instagram", href: pick(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM, "") },
    { label: "TikTok", href: pick(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK, "") },
    { label: "YouTube", href: pick(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE, "") },
  ].filter((s) => s.href),

  /** True while any identity or contact value is still a placeholder. */
  get isPlaceholder() {
    return (
      this.name === "Practice Name" ||
      !this.contact.whatsappNumber ||
      this.contact.email === "hello@example.com"
    );
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "House Plans", href: "/house-plans" },
  { label: "Machinery Hire", href: "/machinery-hire" },
  { label: "3D Designs", href: "/3d-designs" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

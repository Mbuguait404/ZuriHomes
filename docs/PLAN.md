# Premium Architecture & Construction Website: Phase 1 Plan

Status: working document. All company details are placeholders until confirmed by the client.

## 1. Environment audit

- Project directory `/home/claude` was empty (no existing code to preserve). Project lives in `/home/claude/arch-site`.
- Node 22, npm 10, pnpm available. npm registry reachable. Chrome + Playwright available for visual inspection.
- `psql` client present, no local Postgres server. Database-dependent flows (catalogue queries, enquiries, orders) need a `DATABASE_URL`. Until one is supplied, the catalogue reads from typed seed data through the same repository interface, so the UI is fully reviewable without a database.
- Versions confirmed against the registry: Next 16.5, React 19.3, Tailwind 4.3, Zod 4.6, React Hook Form 7.93, Prisma 7.x (the registry `latest` tag is an 8.0 release candidate; we pin to 7.x stable), Resend 6.x, Framer Motion (`motion`), Lucide React.

## 2. Project summary

A premium editorial website for a new architecture and construction practice, doubling as a house-plan discovery and sales platform. Three conversion channels: contextual WhatsApp, persisted enquiry forms with email, and online purchase with verified payment and expiring signed downloads. No customer accounts, no admin dashboard. Content (services, projects, articles) is code/MDX; only plans, enquiries, and orders live in PostgreSQL.

## 3. Design direction: "Contemporary Architectural Elegance"

Reference language: architecture monographs and studio portfolios, not construction templates.

- **Composition.** 12-column grid with deliberate asymmetry. Images at varied proportions (tall 4:5, wide 16:9, square, panoramic 21:9). Text offset against images, never centred in a box.
- **Type.** Cormorant Garamond for display (light weights, large optical sizes, tight tracking), Manrope for body, small uppercase labels with 0.16em tracking for metadata (reference numbers, areas, categories). Numerals in plan specs use tabular figures.
- **Colour.** Charcoal `#222725` ground for dark sections, ivory `#F5F2EB` page, terracotta used sparingly as the single accent. Refinements for accessibility: terracotta `#A66E50` on ivory is about 3.6:1, so it is used for large text, rules and icons only. A deeper `#8A5638` (about 5.4:1) is used for small text and links. Stone `#B9B6AC` is for hairlines and muted surfaces, never body text.
- **Surfaces.** Square or near-square corners (2px max), hairline 1px borders instead of shadows, almost no shadow. No gradients except a functional image scrim.
- **Motion.** Opacity/translate reveals under 700ms, one slow hero image settle, image hover scale of 1.03. All gated behind `prefers-reduced-motion`.
- **Imagery.** Placeholder system: clearly labelled "Placeholder: replace with client render" frames with architectural-line SVG compositions, so nothing is passed off as real project work. Slots are defined per section with intended aspect ratio and alt-text pattern. Licensed photography (client-supplied, or Unsplash/Pexels reviewed individually) swaps in via Cloudinary IDs without code changes.
- **Anti-patterns avoided.** No three-equal-card rows, no icon-in-circle feature grids, no stat counters, no gradient hero, no glass.

## 4. Sitemap

```
/                          Home
/about
/services                  Landing (editorial index)
/services/[slug]           Per-service page (deliverables, method, related projects, CTA)
/house-plans               Catalogue (search, filters, sort, load more)
/house-plans/[slug]        Plan detail (gallery, drawings lightbox, packages, 3 actions)
/projects                  Portfolio
/projects/[slug]
/resources                 Article index
/resources/[slug]          Article (MDX)
/contact
/cart                      Cart (client state)
/checkout                  Customer details, provider handoff
/order/[token]             Signed-token order status + downloads
/legal/privacy, /legal/terms, /legal/refunds   Required before taking payments (templates, need client review)
/api/enquiries             POST
/api/checkout              POST create order + payment session
/api/webhooks/[provider]   POST verified webhook
/api/downloads/[token]     GET: validates entitlement, redirects to short-lived signed URL
sitemap.xml, robots.txt
```

## 5. Component architecture

```
src/
  app/
    (website)/ layout.tsx, page.tsx, about, services, house-plans, projects, resources, contact
    checkout/, cart/, order/[token]/
    api/ enquiries/, checkout/, downloads/[token]/, webhooks/[provider]/
    sitemap.ts, robots.ts, not-found.tsx, error.tsx
  components/
    ui/          shadcn primitives (button, input, select, dialog, sheet, checkbox, slider)
    brand/       Wordmark (single swappable file), Label, Rule, SectionIndex
    layout/      SiteHeader, MobileNav, SiteFooter, StickyCta, PageTransition
    media/       ArchImage (next/image + placeholder fallback), PlaceholderFrame, Lightbox
    home/        Hero, Introduction, FeaturedPlans, ServicesIndex, SelectedProjects, Philosophy, Process, ConsultationCta
    house-plans/ PlanCard, PlanGrid, PlanFilters (client), PlanSearch, PlanSpecs, PlanGallery, DrawingLightbox, PackagePicker, PlanActions, RelatedPlans
    forms/       EnquiryForm (RHF + Zod, shared schema), Honeypot
    checkout/    CartProvider, CartDrawer, CheckoutForm, OrderSummary
  content/       site.ts (name, contact, whatsapp, hours: all env/placeholder driven), services/, projects/, articles/*.mdx
  lib/
    db.ts, env.ts (Zod-validated env), whatsapp.ts, rate-limit.ts, tokens.ts
    payments/    provider.ts (interface), paystack.ts, flutterwave.ts, mpesa.ts, index.ts, mock-guard.ts
    storage/     private-storage.ts (S3-compatible: R2/S3/Supabase), signed-url.ts
    email/       resend.ts, templates/
    validations/ enquiry.ts, checkout.ts, catalogue-query.ts
  repositories/  plans.ts (Prisma impl + seed impl behind one interface), orders.ts
  hooks/ types/
prisma/ schema.prisma, seed.ts
```

Server Components by default. Client components only for: filters/search, gallery/lightbox, forms, cart, motion wrappers, header menu.

Catalogue filtering is URL-driven (`searchParams`) and executed on the server (shareable URLs, SEO-friendly, minimal JS); the filter UI is a client island that updates the query string.

## 6. Database schema (Prisma, PostgreSQL)

```prisma
enum PlanStatus   { DRAFT PUBLISHED ARCHIVED }
enum PriceMode    { FIXED ENQUIRY_ONLY }
enum EnquiryStatus{ NEW IN_PROGRESS CLOSED }
enum OrderStatus  { PENDING PAID FAILED REFUNDED CANCELLED }
enum PaymentStatus{ INITIATED SUCCEEDED FAILED }

model PlanCategory {           // configurable categories
  id String @id @default(cuid())
  slug String @unique
  name String
  sortOrder Int @default(0)
  plans HousePlan[]
}

model HousePlan {
  id String @id @default(cuid())
  slug String @unique
  reference String @unique        // e.g. HP001
  title String
  summary String
  description String
  status PlanStatus @default(DRAFT)
  featured Boolean @default(false)
  categoryId String
  category PlanCategory @relation(fields: [categoryId], references: [id])
  style String?                   // architectural style
  bedrooms Int
  bathrooms Int
  floors Int
  floorAreaSqm Int
  minPlotWidthM Decimal? @db.Decimal(6,2)
  minPlotDepthM Decimal? @db.Decimal(6,2)
  priceMode PriceMode @default(ENQUIRY_ONLY)
  coverImageId String             // Cloudinary public ID
  images PlanImage[]
  packages PlanPackage[]
  publishedAt DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  enquiries Enquiry[]
  @@index([status, publishedAt])
  @@index([categoryId])
  @@index([bedrooms, bathrooms, floors])
}

model PlanImage {
  id String @id @default(cuid())
  planId String
  plan HousePlan @relation(fields: [planId], references: [id], onDelete: Cascade)
  kind String                     // RENDER | FLOOR_PLAN | ELEVATION | INTERIOR
  cloudinaryId String
  alt String
  caption String?
  sortOrder Int @default(0)
}

model PlanPackage {
  id String @id @default(cuid())
  planId String
  plan HousePlan @relation(fields: [planId], references: [id], onDelete: Cascade)
  name String                     // e.g. "Architectural drawings (PDF)"
  description String
  priceMinor Int?                 // minor units; null = enquiry only
  currency String @default("KES")
  active Boolean @default(true)
  files PackageFile[]
  orderItems OrderItem[]
}

model PackageFile {                // private storage objects
  id String @id @default(cuid())
  packageId String
  package PlanPackage @relation(fields: [packageId], references: [id], onDelete: Cascade)
  storageKey String                // object key in PRIVATE bucket, never public
  fileName String
  sizeBytes Int
  contentType String
}

model Enquiry {
  id String @id @default(cuid())
  fullName String
  email String
  phone String
  category String
  message String
  planId String?
  plan HousePlan? @relation(fields: [planId], references: [id])
  status EnquiryStatus @default(NEW)
  ipHash String?
  createdAt DateTime @default(now())
  @@index([status, createdAt])
}

model Order {
  id String @id @default(cuid())
  number String @unique           // human-readable
  accessTokenHash String @unique  // hash of the signed order-access token
  email String
  fullName String
  phone String?
  currency String
  totalMinor Int
  status OrderStatus @default(PENDING)
  paidAt DateTime?
  items OrderItem[]
  payments PaymentTransaction[]
  entitlements DownloadEntitlement[]
  createdAt DateTime @default(now())
  @@index([email])
}

model OrderItem {
  id String @id @default(cuid())
  orderId String
  order Order @relation(fields: [orderId], references: [id], onDelete: Cascade)
  packageId String
  package PlanPackage @relation(fields: [packageId], references: [id])
  titleSnapshot String
  unitMinor Int                   // price snapshot at purchase time
}

model PaymentTransaction {
  id String @id @default(cuid())
  orderId String
  order Order @relation(fields: [orderId], references: [id])
  provider String
  providerRef String
  status PaymentStatus @default(INITIATED)
  amountMinor Int
  currency String
  rawVerification Json?
  createdAt DateTime @default(now())
  @@unique([provider, providerRef])   // idempotency: no duplicate processing
}

model WebhookEvent {                 // dedupe + audit
  id String @id @default(cuid())
  provider String
  eventId String
  receivedAt DateTime @default(now())
  @@unique([provider, eventId])
}

model DownloadEntitlement {
  id String @id @default(cuid())
  orderId String
  order Order @relation(fields: [orderId], references: [id], onDelete: Cascade)
  packageFileId String
  maxDownloads Int @default(5)
  downloadCount Int @default(0)
  expiresAt DateTime
  createdAt DateTime @default(now())
  @@unique([orderId, packageFileId])
}
```

Payment flow: the cart sends package IDs only; the server prices from the database, creates a PENDING order, initiates a provider session. Entitlements are created **only** inside the verified-webhook / server-side verification path, inside one transaction guarded by the unique constraints above. The `/order/[token]` page reads state from the database, never from redirect query params.

## 7. Missing client information

Blocking for launch:
1. Company/brand name, logo (or approval to keep the wordmark), domain.
2. Merchant country and payout method; this decides the payment provider (Paystack, Flutterwave, Daraja/M-Pesa). Merchant account eligibility.
3. WhatsApp business number, phone, email, address/location, business hours.
4. Real plan catalogue: drawings, renders, floor areas, rooms, plot requirements, packages, prices, and which are enquiry-only.
5. Who is the qualified professional behind the drawings (registration body and number) and the approvals/liability wording for purchased plans.
6. Legal: privacy policy, terms of sale, refund policy for digital goods.

Content for credibility (the site will not invent these):
7. Confirmed service list and deliverables.
8. Real portfolio projects with photography and permissions.
9. Team bios and credentials; testimonials with consent.
10. The earlier ChatGPT notes the client mentioned (to be evaluated against scope when received).

Infrastructure accounts: Vercel, PostgreSQL host (Neon/Supabase), Cloudinary, Resend with verified sending domain, private storage bucket.

## 8. Assumptions

- Currency defaults to a configurable value (`KES` in seed data only because M-Pesa was listed; confirm).
- Cloudinary public images only; if no Cloudinary credentials exist, local placeholder frames render.
- Seed plans are **demo content**, flagged `isDemo` in the UI and never presented as real work.
- Rate limiting uses Upstash-style KV when configured, otherwise an in-memory limiter (documented as per-instance only).

## 9. Phased plan

| Phase | Output | Gate |
|---|---|---|
| 1 | This plan, environment audit | Done |
| 2 | Scaffold, tokens, fonts, Wordmark, Header/Footer, buttons, image/placeholder system, motion primitives | Renders cleanly |
| 3 | Homepage, all sections | Screenshots at 390 / 768 / 1440 / 1920, then iterate |
| 4 | About, Services, Catalogue + detail, Projects, Resources, Contact | Visual QA per page |
| 5 | Prisma, repositories, enquiry API + email, cart, checkout, provider abstraction, webhook, signed downloads | Integration tests |
| 6 | tsc, ESLint, build, unit tests (validation, webhook idempotency, entitlements), responsive checks, Lighthouse (measured) | All green |
| 7 | Env docs, migrations, deploy and domain guide, handover notes | Review |

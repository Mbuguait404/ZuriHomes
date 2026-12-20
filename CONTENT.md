# Replacing sample content with real content

Everything customer-facing below is SAMPLE data. Swap it file by file; no component changes needed.

| What | File | Notes |
| --- | --- | --- |
| Name, phone, email, WhatsApp, address, hours, socials | `.env.local` (see `.env.example`) | `NEXT_PUBLIC_*` values are baked in at build time: rebuild after changing |
| House plans, packages, prices | `src/content/plans.ts` | Set `isDemo: false` for real plans. `priceKes: null` = enquiry only |
| Purchased drawing files | `private-files/<plan>/...` | List them in the plan's package `files`. Never put them in `public/` |
| Machinery and specs | `src/content/machinery.ts` | Replace sample specs; remove machines the client does not have |
| Projects | `src/content/projects.ts` | Also update `demoProjects` in `src/content/demo.ts` (homepage) |
| 3D portfolio | `src/content/designs3d.ts` | Add `videoUrl` for walkthroughs |
| Services | `src/content/services.ts` | |
| Articles | `src/content/articles.ts` | Have a professional review before launch |
| Legal text | `src/app/(website)/legal/[doc]/page.tsx` | Template: needs legal review |
| About page text | `src/app/(website)/about/page.tsx` | Sample copy |

Real photography replaces the placeholder drawings by swapping `PlaceholderFrame` for `next/image`
(allowed hosts are set in `next.config.ts`; add the client's image host or put files in `public/images`).

Before launch: set `APP_SECRET` and `ADMIN_TOKEN`, remove `DEMO_CHECKOUT`, and confirm no "Demo" or
"Placeholder" labels remain.

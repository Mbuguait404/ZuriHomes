# Zuri Homes & Plant Hire website (local test build)

Requires Node.js 20+ (built on 22).

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000
```
Production check:
```bash
npm run build && npm start
```

`.env.local` is included with the client's provisional contact details and DEV-ONLY secrets.
Change `APP_SECRET` and `ADMIN_TOKEN` before any deployment, and remove `DEMO_CHECKOUT=true`.

## Try the flows
- **Enquiry:** /get-a-quote (saved to `.data/enquiries.json`, then offers a WhatsApp handoff)
- **Buy a plan:** open "Modern Maisonette" (HP001) -> Add to cart -> Checkout -> Place order
- **Confirm payment (owner step):**
  ```bash
  curl -X POST -H "Authorization: Bearer local-admin-token-change-me" \
    -H "Content-Type: application/json" -d '{"reference":"TEST123"}' \
    http://localhost:3000/api/admin/orders/<ORDER-NUMBER>/mark-paid
  ```
  Reload the order page: download links appear (demo file only).
- **View saved data:** `GET /api/admin/enquiries` and `/api/admin/orders` with the same Bearer token.

## Notes
- All plans, projects, 3D items and machinery specs are SAMPLE data. See `CONTENT.md`.
- Data is stored in `.data/` (delete the folder to reset). Needs a Node host with a persistent disk.
- Full planning and requirements: `docs/PLAN.md`.

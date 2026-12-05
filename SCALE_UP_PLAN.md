# Wedding Invitation Platform — Scale-Up Plan

## Vision

Turn the single hardcoded wedding invitation site into a commercial, multi-tenant SaaS
where any couple can pay, pick a theme + color + music, fill in their details, and
publish their own shareable invitation URL under `weddinginvitation.in/<slug>`.

## URL Strategy (v1 — path-based, not subdomains)

Use path-based URLs first; defer subdomains/custom domains to later phases.

```
weddinginvitation.in/                       -> marketing landing + pricing
weddinginvitation.in/builder                 -> theme picker + form + pay
weddinginvitation.in/preview/<token>         -> unpaid draft (noindex, watermarked, 14-day expiry)
weddinginvitation.in/<slug>                  -> published live invitation (e.g. rabiya-weds-suhail)
```

- Slug claimed only after successful payment.
- Later upsell: custom domain (e.g. `rabiyaandsuhail.com`) -> platform.
- One clean link for WhatsApp sharing + QR code on printed cards.

## How the product works

1. Landing page -> pick a theme (current design = `Heritage` theme #1)
2. Pick color + music from the licensed library
3. Fill in the form: couple names, dates, events (Haldi / Mehndi / Nikah / Walima), venues + map links, photos, closing message
4. Pay -> publish -> share `/slug`

## Technical changes required

### Data layer
- Move `lib/wedding.ts` (currently one hardcoded wedding) into a database (Postgres via Supabase/Neon).
- One row per wedding: `slug, theme, color, musicId, events[], couple, venues, photos, ...`

### Routing
- Convert `app/page.tsx` -> `app/[slug]/page.tsx` (dynamic route; one component set renders all weddings with different data)
- Add sandbox preview route: `app/preview/[token]/page.tsx` for unpaid drafts
- Add `app/builder/page.tsx` for the creation flow

### Theming
- Convert colors/fonts/patterns into CSS variables so one component set powers 5-10 themes

### Music
- Host 20-30 licensed tracks in R2/S3
- Users pick from the library only (no arbitrary uploads) -> avoid copyright risk

### Payments
- Razorpay for India-first checkout
- Webhook flips draft -> published and issues the slug

### Performance
- Per-wedding caching at the CDN edge
- Image optimization via Next.js `Image` + sharp

## Pricing (India-first, one-time, not monthly)

Weddings are a one-time event, so avoid long subscriptions for couples.

| Tier | Price | Includes |
|------|-------|----------|
| Free | ₹0 | Sandbox draft, watermark, 14-day expiry |
| Basic | ₹999 one-time | Publish 90 days, custom slug, 1 theme, music from library |
| Premium | ₹2,999 one-time | No watermark, all themes, RSVP panel, photo gallery, 1 year + stats |
| Planners | ₹9,999/year | Manage 20 weddings (subscription fits agencies, not couples) |

## Roadmap

### Phase 1 — MVP
- Landing page + pricing
- Builder (theme picker + form + pay)
- Razorpay integration + webhook
- Dynamic `/[slug]` pages
- Preview sandbox `/preview/<token>`

### Phase 2 — Growth
- Themes library (5-10 themes)
- RSVP dashboard
- WhatsApp share + QR code generation
- View analytics per wedding

### Phase 3 — Scale
- Planner / agency accounts
- Custom domain support
- Guest-facing companion app
- Multi-language (Urdu, Hindi, etc.)

## Open questions
- Hosting: Vercel (fastest to ship) vs self-host on a VPS for cost control at scale
- Auth: Clerk vs Supabase Auth vs NextAuth
- DB: Supabase vs Neon
- Music licensing source / library curation
- Refund policy for drafts vs published weddings
- Data retention after wedding date (GDPR-ish + storage cost)

## Notes
- Current app: Next.js 16, React 19, GSAP animations, single hardcoded wedding in `lib/wedding.ts`
- Do NOT allow user-uploaded audio in v1 — copyright risk
- Keep the existing `Heritage` theme as the flagship first theme

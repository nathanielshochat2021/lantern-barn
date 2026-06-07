# Lantern Barn 🏮

Marketing + community website for **Lantern Barn** — a restored post-and-beam
barn and community gathering space on the Ottauquechee River in Bridgewater,
Vermont. Coffee, riverside seating, events, games, and a shelf of goods from
local makers.

The site is built to **drive the things that keep the barn running**: community
/ email signups, event attendance, and sales.

- **Stack:** Next.js 14 (App Router, JavaScript/JSX) · Tailwind CSS · deploy on Vercel
- **CMS:** Sanity (owner edits events, photos, and text — no code)
- **Store:** Square checkout links per product (synced to QuickBooks Online), with a stub for a future on-site cart
- **Email:** Resend for the contact form (optional)

> **It runs with zero configuration.** With no environment variables set, the
> site renders fully using built-in **sample content**, so you can deploy and
> see the finished design immediately. The moment Sanity env vars are added,
> real content takes over automatically — no code changes.

---

## Quick start (local)

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
```

No `.env` is required. To connect services locally, copy `.env.example` to
`.env.local` and fill in what you need.

---

## Routes

| Route | Type | Notes |
|---|---|---|
| `/` | Static | Home: hero, welcome, features, 3 events, visit card, 3 products, gallery, newsletter |
| `/events` | Static | Upcoming + recent events |
| `/events/[slug]` | SSG | Individual event with RSVP / "ask about this event" |
| `/shop` | Static | Product grid |
| `/shop/[slug]` | SSG | Product detail: Square "Buy now" / "ask to order" / sold-out |
| `/visit` | Static | Hours, embedded map, parking, dog-friendly, wifi, accessibility |
| `/about` | Static | The barn's story + gallery + CTA |
| `/contact` | Static | Inquiry form (topic selector, `?topic=` prefill) |
| `/api/contact` | Dynamic | Validates + emails via Resend (or logs) |
| `/api/subscribe` | Dynamic | Newsletter signup (logs; provider TODO) |
| `/sitemap.xml`, `/robots.txt` | Static | SEO |
| Custom `404` | Static | On-brand not-found page |

Run `npm run build` to regenerate this list — it currently builds **23 routes**
with all pages passing.

---

## Project structure

```
src/
  app/                     # App Router pages, API routes, sitemap, robots, 404
  components/              # Header, Footer, Logo, cards, forms, gallery, etc.
  lib/
    content.js             # ← single content layer (Sanity OR sample content)
    sample-content.js      # realistic built-in sample data (events, products, settings)
    format.js              # date/price helpers
    square.js              # stub for a future on-site Square cart
  sanity/
    client.js              # env-gated Sanity client (off unless PROJECT_ID set)
    image.js               # image URL helper (Sanity images AND {url} samples)
    queries.js             # GROQ queries
studio/                    # Sanity Studio schemas + setup guide for the owner
.env.example               # all env vars (none required)
```

### How content works (important)

Every page imports from `src/lib/content.js`. That module checks whether Sanity
is configured (`NEXT_PUBLIC_SANITY_PROJECT_ID`):

- **Not set →** returns built-in sample content. Whole site looks complete.
- **Set →** fetches live data from Sanity, revalidating every ~60s, and falls
  back to sample content if a request ever fails.

No component knows or cares where the data came from, so connecting the CMS
later requires **no code changes** — just environment variables.

### Design system

Crunchy, cabin-y, woodcut **folk-art** direction. Earthy Vermont palette in
`tailwind.config.js`: `cream` (aged paper), `sand`, `pine`, `moss`, `sage`,
`river`, `lantern`, `ochre`, `clay`, `rust`, `bark`, `ink`. Fonts via
`next/font/google` — **Fraunces** (display serif), **Caveat** (hand-lettered
accents/eyebrows), and **Inter** (body). Paper-grain background texture,
framed-print cards (inked borders + flat "stamped" shadows, not floaty), folk
botanical line illustrations drawn in code (`src/components/Botanical.js` —
ferns, sun, pines, mushrooms, lantern), woodcut dividers, amber focus rings.
The home page is a compact **signpost hub** (short hero → big tap-tiles →
"this week" strip → newsletter) to minimize scrolling.

### Swapping the logo

The placeholder lantern mark lives in `src/components/Logo.js`. Replace the
`<svg>` (or the whole component) with the owner's real artwork when it's ready —
it's used in the header, footer, and 404.

---

# 🚀 LAUNCH CHECKLIST

Do these in order. Steps **a** and **b** get the site live on a real domain.
**c/d/e** connect the owner's content, store, and email — each is independent and
the site keeps working without them.

## a) Deploy on Vercel

1. Go to <https://vercel.com> and sign in with the **nathanielshochat2021**
   GitHub account.
2. **Add New… → Project**, and select the personal team **"Nate S's projects."**
3. **Import** the `nathanielshochat2021/lantern-barn` repository.
4. Framework is auto-detected as **Next.js** — leave Build & Output settings at
   their defaults (no env vars needed for the first deploy).
5. Click **Deploy**. In ~1–2 minutes you'll get a live URL like
   `lantern-barn.vercel.app`.
6. Done. **Every push to `main` now auto-deploys.** Pull requests get preview
   URLs automatically.

## b) Custom domain via Cloudflare

1. **Register the domain** at **Cloudflare Registrar**: <https://dash.cloudflare.com>
   → **Domain Registration → Register Domains** → search **`lanternbarn.com`**
   (or `lanternbarnvt.com`) → purchase. (Registering at Cloudflare creates the
   DNS zone automatically.)
2. In **Vercel** → your project → **Settings → Domains** → add
   `lanternbarn.com` **and** `www.lanternbarn.com`. Vercel will show the exact
   DNS records to create.
3. In **Cloudflare** → your domain → **DNS → Records**, add what Vercel showed:
   - Apex `lanternbarn.com` → **A** record to Vercel's IP (`76.76.21.21`), **or**
     the `CNAME`/`ALIAS` Vercel specifies.
   - `www` → **CNAME** to `cname.vercel-dns.com`.
   - Set each record's proxy status to **DNS only (grey cloud)** — *not* the
     orange cloud — so **Vercel manages SSL**. (Cloudflare proxy + Vercel SSL
     can fight; grey cloud avoids it.)
4. Back in Vercel, wait for the domain to verify (✅). Vercel auto-provisions a
   Let's Encrypt certificate.
5. Visit `https://lanternbarn.com` and confirm **HTTPS** works and `www`
   redirects to the apex (or vice-versa — Vercel handles the redirect).
6. *(Recommended)* Add `NEXT_PUBLIC_SITE_URL=https://lanternbarn.com` in Vercel
   env vars so canonical URLs, the sitemap, and OG tags use the real domain,
   then redeploy.

## c) Sanity CMS (so the owner edits content)

Full walkthrough in [`studio/README.md`](studio/README.md). Short version:

1. On your machine, outside this repo:
   ```bash
   npm create sanity@latest
   ```
   Log in, create the **"Lantern Barn"** project, **production** dataset,
   **JavaScript**. Note the **Project ID**.
2. Copy the schema files from this repo's `studio/schemas/` into the new Studio
   and wire them up (config snippet is in `studio/README.md`, including making
   **Site Settings** a singleton).
3. Deploy the hosted editor:
   ```bash
   npx sanity deploy        # → e.g. https://lanternbarn.sanity.studio
   npx sanity invite        # invite the owner as an Editor
   ```
4. In **Vercel → Settings → Environment Variables** add:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID = <your project id>
   NEXT_PUBLIC_SANITY_DATASET    = production
   ```
   **Redeploy.** The site now shows live content; the owner's edits appear
   within ~60 seconds. (Uploaded photos work immediately — `cdn.sanity.io` is
   already allow-listed.)

## d) Square + QuickBooks Online (store)

1. Create a free **Square Online** site (<https://squareup.com>) and add the
   items (mugs, candles, coffee, etc.) with photos and prices.
2. In **QuickBooks Online**, connect the official **"Sync with Square"** app
   (QuickBooks **Apps** menu → search *Square*). Sales and payouts — both online
   and in-person — now flow into the books automatically. *(Square is the
   storefront/POS; QuickBooks is just accounting — exactly as decided.)*
3. For each product in **Sanity**, paste that item's **Square link** into the
   product's **Square checkout link** field. "Buy now" lights up instantly;
   items without a link show "Ask to order," and you can toggle "Sold out."
4. In the barn, ring up walk-in sales on a **Square reader** — same items, same
   QuickBooks sync.

> A future on-site cart (Square Checkout API) has a clean stub at
> `src/lib/square.js` and reserved env vars in `.env.example`. Not needed for
> launch.

## e) Contact email (Resend)

1. Sign up free at <https://resend.com>.
2. **Verify your domain** (`lanternbarn.com`) in Resend (add the DNS records it
   gives you in Cloudflare). This lets email come *from* your domain.
3. In **Vercel → Environment Variables** add:
   ```
   RESEND_API_KEY  = <from Resend>
   CONTACT_TO_EMAIL = where inquiries should land (e.g. the owner's inbox)
   # optional once domain is verified:
   # CONTACT_FROM_EMAIL = Lantern Barn <hello@lanternbarn.com>
   ```
   **Redeploy.** Until this is set, the contact form still works — it just logs
   submissions instead of emailing.

### Newsletter (optional, later)

`/api/subscribe` currently validates and logs signups. To actually collect a
list, pick a provider (Mailchimp / Buttondown / ConvertKit / Resend Audiences) —
there are copy-paste instructions in `src/app/api/subscribe/route.js`.

---

## Who does what

- **The owner (non-technical):** edits everything at the hosted Sanity Studio
  URL — events, products, photos, hours, hero text, gallery. Changes go live in
  ~60s. Rings up in-person sales on the Square reader.
- **You (Nate):** one-time setup of the domain (b), Sanity project (c), Square +
  QuickBooks (d), and Resend (e). After that it runs itself; pushes to `main`
  auto-deploy.

## Notes

- **Security:** uses the latest patched **Next.js 14.2.35**. `npm audit` reports
  two advisories inside Next's *own bundled* `postcss`; the only upstream fix is
  Next 16 (a breaking major), so they remain until a Next 14.x patch or a
  planned major upgrade. No app dependency is affected.
- **Accessibility:** semantic landmarks, skip link, labeled form fields, alt
  text throughout, and visible amber focus rings.
- **Performance:** mobile-first, `next/image` everywhere, light client JS
  (~87–102 kB First Load).

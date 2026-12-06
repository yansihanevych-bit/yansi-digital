# yan-si.io

A Next.js 16 (App Router) rebuild of the yan-si.io performance-marketing / AI / web / blockchain studio site. Fully bilingual (English default, Ukrainian at `/uk/...`), statically generated, with a real working contact-form backend and three interactive lead-gen tools.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **next-intl** for locale routing only (`en` unprefixed, `uk` under `/uk`) — content itself lives in plain TypeScript modules under `src/content/`, not ICU message catalogs
- Self-hosted fonts via `next/font/local` (Inter, Unbounded, Manrope, JetBrains Mono — see `src/fonts/LICENSE`)
- No CSS framework — hand-written CSS under `src/styles/`, imported globally
- No database — the contact form logs submissions and optionally forwards them to Telegram and/or email (see below)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The Ukrainian version is at http://localhost:3000/uk.

```bash
npm run build   # production build — statically generates every page in both locales
npm run start   # serve the production build
npm run lint    # ESLint (flat config, eslint-config-next)
```

## Project structure

```
src/
  app/
    [locale]/            # every page, nested under the locale segment
      services/[slug]/   # 10 marketing service pages
      industries/[slug]/ # 7 industry pages
      web-development-services/[slug]/  # 4 platform pages (WordPress, Shopify, ...)
      blog/[slug]/        # 3 articles
      calculator/ utm-generator/ google-ads-generator/  # interactive tools
      cases/ contact/ policies/ services/
    api/contact/route.ts  # contact form + book-a-call backend
    sitemap.ts robots.ts
  components/              # shared UI (Header, Footer, DetailPageTemplate, the 3 tools, ...)
  content/                 # all copy, EN+UK, as plain TS objects — the actual source of truth
  i18n/                    # next-intl routing/navigation config
  lib/                     # detail-route factory, JSON-LD helpers
  styles/                  # hand-written CSS, one file per site area
```

Bilingual content is modeled as `{ en: string, uk: string }` pairs (see `src/content/detail-types.ts`), resolved at render time with `bt(value, locale)`. This keeps every string's two language versions next to each other in the source, which made it straightforward to verify translations against the original site during the rebuild.

## Contact form & lead capture

Every contact form on the site (the footer form on every page, the calculator's final step, and the "Book a call" modal) posts to `POST /api/contact` (`src/app/api/contact/route.ts`). Out of the box, submissions are validated and **logged to the server console** — nothing is silently lost, but nothing is delivered anywhere either. To actually receive leads, configure one or both integrations below.

Create a `.env.local` file (not committed) with whichever of these you want to enable:

```bash
# Telegram — send new leads to a chat/channel
TELEGRAM_BOT_TOKEN=123456:ABC-your-bot-token
TELEGRAM_CHAT_ID=123456789

# Email — send new leads via Resend (https://resend.com)
RESEND_API_KEY=re_your_api_key
CONTACT_TO_EMAIL=you@yourdomain.com
CONTACT_FROM_EMAIL=leads@yan-si.io   # optional, defaults to leads@yan-si.io
```

Notes:

- Both integrations are independent and optional — enable Telegram, email, both, or neither.
- The Telegram integration only needs `fetch` (already used in the route) — no extra package to install.
- The email integration calls the Resend HTTP API directly, also with plain `fetch` — no SDK dependency required. If you'd rather use their SDK, `npm install resend` and swap in `new Resend(process.env.RESEND_API_KEY).emails.send(...)`.
- To get a `TELEGRAM_CHAT_ID`, message your bot once, then visit `https://api.telegram.org/bot<token>/getUpdates` and read the chat id back from the response.

## Known placeholders / TODO before launch

- **Founder photo**: the About section on the homepage currently shows a styled "YS" monogram (`.about-placeholder` in `src/styles/home.css`) in place of a real photo — the original site's image asset (`yan-photo.jpg`) wasn't included in the source handoff. Replace `src/app/[locale]/page.tsx`'s placeholder block with an `<Image>` once a real photo is available.
- **Contact form delivery**: configure `TELEGRAM_BOT_TOKEN`/`TELEGRAM_CHAT_ID` and/or `RESEND_API_KEY`/`CONTACT_TO_EMAIL` per the section above — until then, submissions only reach the server logs.
- **Domain-dependent constants**: `https://yan-si.io` is hardcoded as the canonical domain in `src/app/sitemap.ts`, `src/lib/json-ld.ts`, and each page's `generateMetadata` (`metadataBase` in `src/app/[locale]/layout.tsx`). Update these if the production domain changes.
- **Policies page content** (`src/content/policies.ts`) is a good-faith placeholder Privacy Policy / Terms of Service carried over from the original site's own placeholder text — have it reviewed by counsel before relying on it for a real launch.

## Deployment

Any Next.js hosting target works (Vercel, a Node server, Docker, etc.) — this project uses no platform-specific APIs. `npm run build && npm run start` is a standard Node deployment; static pages are pre-rendered at build time via `generateStaticParams`, so most of the site is served as static HTML regardless of host.

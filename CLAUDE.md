# CLAUDE.md — Zorvique Concept and Solutions website

Persistent project memory. Read this first in every session; update it after every significant milestone.
The latest owner instructions take priority over older decisions here (security rules always apply).

## Project
Marketing website for **Zorvique Concept and Solutions** — a US-focused software/app/AI/eCommerce development company that also offers custom business signs.
Priority markets: **Texas, California, Florida** (remote work — never claim offices there).
Audience: founders, SMBs, enterprise teams; technical and non-technical readers.

## Hard rules
- **JavaScript only.** No `.ts`/`.tsx` files, no TypeScript config.
- **Pages in scope (phase 1):** Home `/`, About `/about`, Case Studies `/case-studies`, Contact `/contact`.
- **Services = navigation mega-menu only.** No service pages, no services landing page. Service links go to `/contact?service=<Category>&detail=<Item>`, which pre-fills the form.
- **Never invent** company history, offices, client names, awards, certifications, testimonials, statistics, or results.
- Stock images are illustrative; never present them as staff, offices, clients, or delivered projects.
- Only backend feature: the contact form API. No auth, dashboards, CMS, payments.
- Secrets stay in `.env.local` (gitignored). Never commit credentials.
- **Search indexing is OFF (noindex, nofollow) until the owner launches.** Controlled only by `NEXT_PUBLIC_ALLOW_INDEXING` (default false). Do not turn it on without the owner asking.
- **Copy must not imply an existing client base or track record** (no "our clients", "many clients", "we know these markets well", "questions we hear a lot", "trusted by"). Say "businesses", describe what we *do*, not what we *have done*. Case-study scenarios must always carry the "Representative scenario" label (detail page and Home cards).
- **US-only presentation:** nothing Pakistan-specific anywhere (text, formats, currency, time zones, metadata). Strip EXIF/GPS from any new image (the WebP script already does).
- **No copyright/trademark risk in any section:** images must show no third-party logos, app icons, branded UI, book/magazine covers or artwork. Only licensed sources (Unsplash License etc.) recorded in the manifest. Original copy and icons only.

## Stack (as installed)
Next.js 16.5 (App Router, Turbopack) · React 19.3 · Tailwind CSS 4.3 · Radix Dialog · Zod 4 · React Hook Form 7 + @hookform/resolvers · Axios · Mongoose 9 · sonner · nextjs-toploader · cva / clsx / tailwind-merge · Sharp (dev, for the WebP script).

**Deliberately not installed** (no real value for a 4-page mostly-static site; add only if a concrete need appears):
Redux Toolkit / react-redux / redux-persist (no global client state), Three.js / R3F / drei (heavy; the hero uses a photo + CSS),
GSAP / Lenis (CSS keyframes + one IntersectionObserver cover all motion), full shadcn/ui CLI (a shadcn-style `Button` with cva is used instead).

Next 16 notes: `images.qualities` is required (set to `[75, 80]`); ESLint uses flat config (`eslint.config.mjs`); `next lint` was removed — use `npm run lint`. Version-specific docs ship in `node_modules/next/dist/docs/`.

## Structure
```
public/images/originals/   source images (never modified by scripts)
public/images/webp/        generated WebP (npm run images:webp)
public/images/image-manifest.json   source URL, creator, license for every stock photo
scripts/convert-images-to-webp.mjs
src/app/layout.js          fonts, global metadata, Organization/WebSite JSON-LD, top loader
src/app/(website)/         layout (header/footer/reveal) + page.js, about/, case-studies/, contact/
src/app/api/contact/route.js
src/app/{sitemap,robots,manifest,opengraph-image,twitter-image,not-found}.js, icon.svg, apple-icon.png
src/components/layout/     site-header (client), site-footer
src/components/navigation/ services-mega-menu (desktop, client), mobile-nav (Radix Dialog drawer)
src/components/sections/   page-hero, section-heading, process-steps, case-study-card, cta-band, faq, ai-showcase (+ ai-typing-demo, client)
src/components/forms/      contact-form (client)
src/components/ui/         button, icon (inline SVG set), logo (vector Z-ring mark), reveal
src/components/seo/        json-ld
src/config/                site.js, services.js, images.js, case-studies.js  ← edit content here
src/lib/                   db/mongoose.js, validations/contact.js, utils/{cn,seo,rate-limit}.js
src/models/Inquiry.js
```

## Design system (src/app/globals.css `@theme`)
- Palette from the logo: ink `#0a0c10`, chrome scale `chrome-50…400`, paper `#f7f7f5`, cobalt accent `#2f5bea` (actions/focus; also the mega-menu sidebar, per owner screenshots).
- Fonts (next/font): Instrument Serif (display headings), Manrope (body/UI), Cinzel (wordmark only).
- Utilities: `container-page`, `eyebrow`, `display-xl/lg/md`, `text-chrome`, `text-chrome-dark`, `bg-grid-dark`.
- Motion: `animate-rise` for above-the-fold; `data-reveal` (+ optional `--reveal-delay`) for scroll reveals. `<html class="js">` is set by an inline script; a 2.5 s CSS fallback prevents hidden content if JS fails. `prefers-reduced-motion` disables motion.

## Services data (src/config/services.js)
Software (18), Mobile (12), AI (12), eCommerce (Magento, WooCommerce, BigCommerce, Shopify) match the owner's screenshots exactly.
Custom Signs (18) added later — see below.
**Owner decisions (2026-12-18):** 5 categories — Software, Mobile, AI, eCommerce, Custom Signs. Game, Blockchain and Wearable were removed entirely (code and their icons deleted) — do not re-add unless the owner asks.
Home services heading count, services grid "Not sure?" card span, and footer are computed from `serviceCategories.length`, so enabling/disabling a category needs no other edits.

## Contact API (POST /api/contact)
JSON only (415 otherwise), 16 KB body cap (413), honeypot field `website` + minimum 3 s fill time (silent 201 for bots),
in-memory rate limit 5 / 15 min per IP (429 + Retry-After; per-instance — use Redis if deployed multi-instance),
shared Zod schema client+server (400 with `fieldErrors`), 503 if `MONGODB_URI` missing, generic 500 on DB errors (no stack traces).
Mongoose model is `strict: 'throw'`; stores a salted SHA-256 hash of the IP, not the IP itself. Collection: `inquiries`.

## Env vars (.env.example)
`MONGODB_URI` (server only), `NEXT_PUBLIC_ALLOW_INDEXING` (default false → noindex/nofollow meta + `X-Robots-Tag` header, sitemap hidden from robots.txt), `NEXT_PUBLIC_SITE_URL` (canonical/sitemap/OG — **must be set in production**, defaults to localhost), `IP_HASH_SALT`.

## Owner to confirm / provide
1. Real domain → `NEXT_PUBLIC_SITE_URL`. At launch set `NEXT_PUBLIC_ALLOW_INDEXING=true` and rebuild.
2. Public email/phone/social links → `src/config/site.js` (hidden while null).
3. Process commitments stated on the site: weekly demos, client owns code & accounts, NDAs on request, "usually reply within one business day", fixed-scope proposals, budget ranges in the form.
   AI section guardrails: data stays in client accounts, human approval on customer-facing output, tested on the client's own examples before launch, usage/spend tracked from day one.
4. Case studies are **representative scenarios** (labelled on-page). Replace with client-approved studies when available (`src/config/case-studies.js`).
5. Replace temporary Unsplash photos with brand assets (see README → Images).
6. MongoDB password in `.env.local`, plus Atlas network access for the host.

## Progress log
### 2026-12-18 — Initial build (phases 1–8)
- Scaffolded Next 16 JS project manually (repo previously only had README). Tailwind 4 tokens, fonts, UI primitives.
- Built Home, About, Case Studies, Contact, desktop mega-menu, mobile drawer, footer, 404.
- Contact API + Zod + Mongoose + rate limit + honeypot.
- SEO: per-page metadata + canonical, OG/Twitter image (next/og), sitemap, robots, manifest, icons, JSON-LD (ProfessionalService w/ areaServed TX/CA/FL, WebSite, BreadcrumbList, FAQPage).
- 12 Unsplash photos (non-premium, Unsplash License) downloaded at 2400 px, converted to WebP (4.6 MB → 1.7 MB).
- **Tests run:** `npm run lint` clean; `npm run build` passes (all pages static, API dynamic); all routes 200 / unknown 404;
  API: 415, 400 (bad JSON, array, invalid fields, `{$gt}` object rejected), silent 201 (honeypot, too fast), 503 (no DB), 429 on 6th request, 405 on GET;
  Mongoose model validated offline (normalisation, max length, unknown-field rejection);
  puppeteer + Edge at 320/375/430/768/1024/1280/1440/1920 on all 4 pages: no horizontal overflow, exactly one h1, no touch target < 24 px, no console errors;
  form: client errors render, submission reaches API, toast shown; mega-menu keyboard (Enter, arrows, Esc + focus return) verified; service pre-fill from URL verified.
  WebP script: conversion, skip-existing, corrupt-file handling verified.
- **Not yet tested:** a real write to MongoDB Atlas (no password available; local `mongod` could not run on this machine).
- Bug fixed during QA: hovering then clicking "Services" closed the menu.

### 2026-12-18 — Development Process timeline (owner request, reference: 8ration.com)
- Replaced the dark 4-card `ProcessSteps` with an original zig-zag vertical timeline (used on Home and About):
  6 steps (Discovery & Planning, UX & UI Design, Prototype & Validation, Agile Development, Testing & QA, Launch & Ongoing Support),
  centre spine that fills with the accent colour on scroll, numbered markers that activate when reached, text/image alternating sides; on mobile the spine sits left and steps stack.
- Files: `src/components/sections/process-steps.js` (server), `timeline-progress.js` (tiny client scroll driver, writes `--progress` + `data-active` to the DOM, no re-renders).
- 3 new Unsplash images in `public/images/originals/process/` (+ WebP, manifest now 15 entries). A Figma-branded phone photo was rejected.
- Made services count/grid/footer adaptive after owner disabled 3 categories.
- Tests: lint clean, build passes, 8-viewport QA on all pages (no overflow, no console errors), timeline progress/markers verified at 1440 and 375.

### 2026-12-18 — Services cleanup
- Owner chose to keep only Software, Mobile, AI, eCommerce. Removed the commented-out Game/Blockchain/Wearable blocks from `src/config/services.js` and the unused `gamepad`, `blocks`, `watch` icons from `icon.js`.

### 2026-12-18 — Copyright audit + indexing off (owner request)
- Audited every image: replaced `process/app-prototype-phone` (Figma & Sketch app logos visible) with `process/paper-prototype`, and `contact/desk-setup` (KINFOLK magazine cover visible) with `contact/desk-flatlay`. Remaining 13 photos: no logos/branded artwork. Manifest updated (15 entries).
- Other sections checked: all copy original; icons hand-drawn inline SVG; fonts are Google Fonts (SIL OFL, self-hosted via next/font); logo is the owner's; brand names (Shopify, Magento, etc.) appear only as plain-text service names.
- Indexing: `robots` + `googlebot` meta = noindex, nofollow (+ nocache / noimageindex), `X-Robots-Tag` header on all responses incl. images. robots.txt still allows crawling so the noindex is seen; sitemap omitted from robots.txt while off.
- Verified: served HTML on all 4 pages + headers; switch tested with `NEXT_PUBLIC_ALLOW_INDEXING=true` (→ index, follow, no header) and rebuilt back to off. Lint clean, build passes.

### 2026-12-18 — Content verification (owner request)
- Originality: compared all page text against 8ration.com (home, /process, /about-us), nadeem-marble.vercel.app/en and zeoton.online using 5/6/8-word shingles. Only shared phrase = owner-supplied service names in the menu; zero shared 8-word runs. No web-wide plagiarism scan was run.
- Fixed claims implying clients/history: Home ("most of the businesses we talk to", "many of our conversations", "we know these markets well", "Questions we hear a lot", "Representative projects", FAQ "clients across the US"), About ("Many clients begin…", "30-minute call is usually enough", "for clients across the US"), footer ("working with clients…"), Case Studies meta ("real business problems"), Contact ("or a referral").
- Added "Representative scenario" badge to Home case-study cards (was only on the Case Studies page).
- Consistency: Agile step now says "working software every week" to match the hero promise ("A working demo every week") and About meta ("weekly demos").
- Softened absolute guarantees: "Tested, secure, stable releases" → "Thoroughly tested releases"; "caught long before customers see them" → "most problems are caught…"; Shopify case title "without losing" → "while protecting" search traffic.
- Accuracy: Texas spans Central & Mountain, Florida Eastern & Central time zones — labels and FAQ/contact copy corrected; time-zone label now sits under the state name.
- Form label "Work email" → "Email" (founders often use personal addresses).
- Verified: lint clean, build passes, 8-viewport QA on all pages clean.
- Open for owner: brand name spelling — site uses "Zorvique Concept and Solutions" (per brief) but the logo artwork reads "Concepts and Solutions"; wordmark shows "Concepts & Solutions".

### 2026-12-18 — Vercel staging hardening, image sharpness, origin audit (owner request)
- Staging must not be crawled or indexed: `robots.txt` now `Disallow: /` while `NEXT_PUBLIC_ALLOW_INDEXING` ≠ "true" (plus existing noindex/nofollow meta + `X-Robots-Tag` on every response). Verified on all routes incl. images and sitemap. Recommended to owner: Vercel Deployment Protection.
- `siteConfig.url` falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` so staging canonicals/OG never point at localhost.
- `vercel.json`: functions pinned to `iad1` (US East).
- Pixelation root cause (measured with a DPR-2 script comparing delivered px vs painted px): `object-cover` in boxes taller than the 3:2 photos painted images ~2× larger than downloaded. Fixes: Case Studies box 4:5 → 3:2 (sticky kept); Home whiteboard 4:5 → 4:3; corrected `sizes` on hero, About image, CTA band, page hero; hero re-sourced at 3840 px (`public/images/*/hero/chrome-curves`). Converter: `hero/` folder defaults to 3840 px. Result: every image ≥ 0.94 of needed resolution at 375/1440/1920 @2x.
- Pakistan / origin audit: no Pakistan-related text, phone codes, currency, time zones, locale or personal data in code/config/docs; site is `en-US` / `en_US` / USD; all served WebP images carry no EXIF/GPS/XMP metadata (originals only have ICC colour profiles). Images show no location-identifying content.
- Rule: never add PK-specific content (phone formats, PKR, PKT, Urdu, local addresses) — the site targets the US.
- Tests: lint clean, build passes, 8-viewport QA clean, no console errors.

### 2026-12-18 — Image/text balance (owner request: long text, small images)
- Measured image height vs text-column height per section at 1440 (DPR 2). Fixed sections where images were much shorter than their text:
  - Case Studies: sticky image box now fills the viewport on desktop (`lg:h-[min(calc(100svh-9rem),48rem)]`), 346 → ~756 px; `sizes` 1150px.
  - Home "Not technical? Good.": image stretches to the text height (`lg:items-stretch`, `lg:h-full`, `min-h 30rem`), 405 → ~668 px.
  - PageHero (About, Case Studies, Contact heroes): image stretches with the text (`lg:min-h-[28rem]`), About 382 → ~638 px.
  - Contact: desk photo grows to fill the column next to the form (`lg:flex-1`).
- `sizes` updated so the stretched images stay sharp (all ≥ 0.94 of needed resolution except the clinic photo, 0.88, in the tall sticky box — source-resolution limit).
- Tests: lint clean, build passes, 8-viewport QA clean, viewport screenshots reviewed.

### 2026-12-18 — AI look & feel (owner request: "AI wali feel", trend-based)
- Researched 2026 AI-site design trends (dark panels with glow/aurora, gradient accents, animated mesh, but sources also advise restraint and trust). Kept the chrome/cobalt brand and added a restrained AI layer.
- globals.css: `.ai-aurora` (slow drifting cobalt/violet/cyan glow), `text-ai` / `text-ai-dark` gradient text, `.ai-border` (animated conic gradient border via `@property --ai-angle`, fill via `--ai-fill`), `bg-dots-dark`, `.ai-caret`, `.ai-pulse`, `.ai-flow` (moving dashes on SVG paths). All disabled by prefers-reduced-motion.
- Icons added: sparkles, document, search, flow, chart.
- Home hero: aurora glow, "AI-ready software for US businesses" pill, gradient "actually", animated-border "Your first month" card.
- New Home section after services: `AiShowcase` — 4 AI use cases (link to /contact with AI service pre-filled), guardrails, decorative network SVG, and `AiTypingDemo` (client): typing chat demo cycling 2 fictional scenarios, clearly labelled "Illustrative example" + "Sample data for illustration". Runs only while visible; static final state with reduced motion; fixed min-height (no layout shift).
- Tests: lint clean, build passes, 8-viewport QA on all pages clean (no overflow, one h1, no console errors), desktop + mobile screenshots reviewed.

### 2026-12-18 — Shrinking header on scroll (owner request, reference: webinventix.com)
- Measured the reference: full-width transparent header that turns into a centred floating pill on scroll (rounded, translucent, blur, thin border).
- `site-header.js`: outer row keeps full width and a fixed height (72/80 px, so the page never jumps); after 24 px of scroll the inner bar animates to a centred pill — max-width 1160 → 992 px (62rem), height 80 → 64 px (56 on mobile), `bg-paper/90` + blur + border + soft shadow. Nav links stay visible (unlike the reference) because Services is the main navigation.
- `services-mega-menu.js`: panel is now centred on the bar with `w-[min(1180px,calc(100vw-5rem))]` — the pill's backdrop-filter would otherwise make it the containing block and squeeze the menu. Verified: menu is 1180 px wide in both states.
- Tests: lint clean, build passes, 8-viewport QA clean, header/menu measured and screenshotted at 1440 and 375.

### 2026-12-18 — Custom Signs services (owner request: "we offer all of them")
- Read the sign types listed on customsignsmakers.com (22 menu entries + 2 category pages), removed duplicates/alias names, and added one category `signs` / "Custom Signs" with 18 items: LED, LED Neon, Channel Letter, Lightbox, Backlit & Halo-Lit, 3D Front & Backlit, Acrylic Backlit, Push-Through, Raceway (illuminated); Custom Metal, Acrylic Logo, 3D Acrylic, Blade (non-illuminated); Storefront, Acrylic Storefront, Outdoor Business, Interior Office, Building (by location).
- Only generic industry names were used; the summary text is original (no copy from the reference). New original `sign` icon.
- The category automatically appears in the mega-menu, mobile menu, Home grid ("Five ways…", grid layout adapts), footer, contact form options and JSON-LD `knowsAbout`. Service lists in copy updated: site description, Home meta, About intro, footer blurb.
- Tests: lint clean, build passes, mega-menu tab + 18 links, Home grid, contact pre-fill ("Custom Signs") verified, 8-viewport QA clean.
- Owner to confirm: whether signs include design/installation/shipping across the US (copy currently says only "made to order").

### 2026-12-18 — MongoDB Atlas connected (live insert verified)
- Contact form returned the generic 500. Cause: `bad auth` — the brief's username `zorviqueconceptsubscription_db_user` does not exist in Atlas; the real database user is **`zorviqueconceptsolution`** (readWriteAnyDatabase). Fixed in `.env.local` and `.env.example`.
- `.env.local` created (gitignored) with MONGODB_URI, NEXT_PUBLIC_SITE_URL (empty → fallback), NEXT_PUBLIC_ALLOW_INDEXING=false, random IP_HASH_SALT.
- Verified end to end: POST /api/contact → 201 → document present in `zorvique_db.inquiries` (status "new", IP stored only as `meta.ipHash`). Test record deleted afterwards.
- Vercel still needs the same env vars set in Project Settings, and Atlas IP Access List must allow Vercel (0.0.0.0/0).

## Pending / next
- Owner items above. (Live Atlas insert verified locally on 2026-12-18; still to verify on Vercel.)
- Optional: email notification on new inquiry (needs owner approval + provider), Lighthouse run on deployed URL.

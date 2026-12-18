# Zorvique Concept and Solutions — Website

Marketing site for Zorvique Concept and Solutions: Home, About, Case Studies, Contact, plus a services mega-menu.
Built with Next.js 16 (App Router, JavaScript only), Tailwind CSS 4, and a MongoDB-backed contact form.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (flat config) |
| `npm run images:webp` | Convert source images to WebP |

Requires Node.js 20.9+.

## Environment variables

| Name | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes (for the contact form) | MongoDB Atlas connection string. Server-side only. Without it the form returns a friendly 503. |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Public site URL, e.g. `https://www.yourdomain.com`. Used for canonical URLs, sitemap, and Open Graph. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | No (default `false`) | `false` = every page is `noindex, nofollow` (meta tags + `X-Robots-Tag` header). Set to `true` at launch and rebuild. |
| `IP_HASH_SALT` | Recommended | Random string used to hash visitor IPs stored with inquiries. |

`.env.local` is gitignored. Never commit real credentials.

## Deploying to Vercel (staging)

1. Import the repo in Vercel (framework: Next.js — no extra settings needed).
2. Add environment variables in **Project → Settings → Environment Variables**:
   `MONGODB_URI`, `IP_HASH_SALT`. Leave `NEXT_PUBLIC_ALLOW_INDEXING` unset (or `false`).
   `NEXT_PUBLIC_SITE_URL` is optional on staging — the Vercel domain is used automatically.
3. In MongoDB Atlas → Network Access, allow Vercel to connect (Vercel uses dynamic IPs, so `0.0.0.0/0` with a strong password, or Atlas's Vercel integration).
4. `vercel.json` pins server functions to `iad1` (Washington, D.C.), close to US visitors.

**While indexing is off** the site is hidden from search engines in three layers:
`robots.txt` → `Disallow: /` · every page → `<meta name="robots" content="noindex, nofollow">` · every response (pages, images, files) → `X-Robots-Tag: noindex, nofollow`.
For a staging link only your team can open, also turn on **Settings → Deployment Protection → Vercel Authentication** (or password protection).

**At launch:** set `NEXT_PUBLIC_ALLOW_INDEXING=true` and `NEXT_PUBLIC_SITE_URL=https://your-domain` for Production, then redeploy.

## Editing content

All copy that changes often lives in `src/config/`:

- `site.js` — company name, contact email/phone, social links (hidden until set)
- `services.js` — mega-menu categories and sub-services
- `case-studies.js` — case study content
- `images.js` — every image path and alt text used on the site

## Images

Temporary photos are from [Unsplash](https://unsplash.com/license) (free for commercial use). Source, photographer, and license for each one are in `public/images/image-manifest.json`. They are illustrative only.

To replace an image:

1. Put the new file in `public/images/originals/<folder>/` (JPG, PNG, or TIFF, max 250 MB).
2. Run `npm run images:webp` (add `-- --overwrite` to regenerate existing files).
3. Update the path, size, and alt text in `src/config/images.js`.

Converter options:

```bash
npm run images:webp -- --quality=75 --max-width=1920 --max-height=1600 --overwrite
npm run images:webp -- --src=public/images/originals/home --out=public/images/webp/home
```

Images in a `hero/` folder default to 3840 px wide (full-screen backgrounds need it); everything else defaults to 2400 px. Originals are never modified, subfolders are mirrored, existing outputs are skipped unless you pass `--overwrite`, and files over 250 MB are rejected. If an output would exceed 250 MB, quality and then dimensions are reduced step by step. The script prints processed / skipped / failed counts and the size saved per file. Keep SVGs as SVG. They don't need converting.

## Contact form

`POST /api/contact` validates with the same Zod schema as the client (`src/lib/validations/contact.js`) and stores to the `inquiries` collection (`src/models/Inquiry.js`). Protections: JSON-only, 16 KB body limit, honeypot + minimum fill time, per-IP rate limit (5 per 15 minutes, in-memory), strict schema, generic error messages.

> The rate limiter is in-memory, so each server instance keeps its own count. On multi-instance hosting, move it to a shared store such as Redis.

## Project memory

See `CLAUDE.md` for architecture decisions, progress, test results, and open items for the owner.

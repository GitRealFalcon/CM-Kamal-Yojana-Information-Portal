# CM Kamal Yojana — Independent Information Portal (`upkamalyojana.online`)

An independent, bilingual (**Hindi primary**, **English secondary**) editorial information portal for **CM Kamal Yojana** (*Mukhyamantri Karmasheel Atmanirbhar Mahila Labh Yojana*), built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4** as a static export (`output: 'export'`, `trailingSlash: true`).

> **Disclaimer:** This is an independent information website — **NOT** an official Government of Uttar Pradesh website. We never impersonate government agencies, accept applications, or collect Aadhaar numbers, bank details, or OTPs.

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export to `out/`)
- **UI:** React 19, TypeScript (strict), Tailwind CSS 4, Lucide icons
- **Typography:** `Noto Sans Devanagari` (Hindi) + `Inter` (English) via `next/font/google`
- **Content Layer:** Local MDX articles + structured JSON validated with **Zod** (`scripts/validate-content.ts`)
- **CMS:** Decap CMS (`public/admin/`) with GitHub editorial workflow
- **Testing:** Vitest + React Testing Library + GitHub Actions CI
- **Hosting:** Vercel (static export)

## Local Commands

```bash
npm install
npm run dev              # Start local development server
npm run validate:content # Validate JSON/MDX schemas and source verification rules
npm run typecheck        # TypeScript check
npm run lint             # ESLint
npm test                 # Vitest unit & component tests
npm run build            # Validate content + static export to ./out
```

## Content & Verification Rules

Every claim carries one of four verification statuses:
1. **Verified** — Supported by an authoritative source (`government_order`, `official_portal`, `cm_office`, `department_notice`, or `press_release`).
2. **Reported** — Reported by established news sources; awaiting final Government Order.
3. **Awaiting confirmation** — No authoritative official document available yet.
4. **Outdated** — Superseded by a newer announcement.

`scripts/validate-content.ts` runs automatically before every build (`prebuild`) and **fails the build** if an article, category, update, or financial step is labeled `verified` without an authoritative source ID in `content/sources.json`.

## Deployment Checklist (GitHub → Vercel)

1. Push this repository to GitHub (`main` branch) and enable branch protection rules.
2. Import the repository into **Vercel** (auto-detected Next.js, output directory `out`, build command `npm run build`).
3. Add custom domain **`upkamalyojana.online`** in Vercel Project Settings.
4. **Inspect existing DNS records before changing anything.** Preserve all `MX`, `SPF`, `DKIM`, and `DMARC` email records.
5. Configure the `A` / `CNAME` records exactly as shown by Vercel.
6. Verify HTTPS, canonical URLs, `sitemap.xml`, `robots.txt`, and `/hi/` ↔ `/en/` switching.
7. Submit `https://upkamalyojana.online/sitemap.xml` to Google Search Console.
8. To enable Decap CMS login securely at `/admin/`, configure a GitHub OAuth proxy and set `repo` and `base_url` in `public/admin/config.yml`. **Never expose a GitHub Personal Access Token in frontend code.**
9. To enable AdSense placeholders after approval, replace the Publisher ID in `public/ads.txt` and set `NEXT_PUBLIC_ADSENSE_ENABLED=true`.

## Optional Future Supabase Schema

No database is connected in v1. A reference PostgreSQL + RLS migration schema is prepared at [`docs/supabase-schema.sql`](docs/supabase-schema.sql).

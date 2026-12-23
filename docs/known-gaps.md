# Known gaps — House of Tent

🔴 must fix before taking bookings/payments · 🟠 fix soon · 🟡 nice to have. Fix gaps you touch; log new ones.

| # | Gap | Where | Impact | Fix | Sev |
|---|---|---|---|---|---|
| G-01 | All photos are AI-made (wired 2026-12-22, labelled "Illustrative image"); listing cards S01–S05 show AI tents, not ours | `lib/content/photos.ts` | Guests can't see the real tent; AI tent pictures must not be taken as ours | Photograph real units (image-prompts §10), swap the S01–S05 files in the optimise MAP, set `illustrative: false` | 🔴 before bookings |
| G-02 | No server consent ledger | `lib/consent/*` | Optional cookies/trackers and phase-2 sign-up can't be proven | Build `consent_records` (append-only) + `POST /api/consent` before any optional tracker or form; `check:legal` blocks trackers until then | 🟠 |
| G-03 | No Refund & Cancellation Policy | `lib/legal/notices/` | Required before any advance/online payment | Owner sets terms (PRD Q4) → lawyer → add notice EN+HI | 🔴 before first payment |
| G-04 | Landing page is English only (notices are EN+HI) | `app/page.tsx`, `lib/content/home.ts` | Many guests prefer Hindi | Add `/hi` landing with the content in `lib/content/hi/` (pattern: Magh Mela `app/[lang]`) | 🟠 |
| G-05 | CSP allows `'unsafe-inline'` scripts (static-page trade-off, same as Magh Mela G-32) | `lib/security/headers.ts` | Weaker XSS defence-in-depth | Hash-based CSP once Next supports it for static pages | 🟡 |
| G-06 | Fonts from `next/font/google` (self-hosted at build), not trimmed subsets | `app/layout.tsx` | Extra font bytes | Self-host trimmed WOFF2 (web-performance rule), add uncovered-character check | 🟡 |
| G-07 | All listings `confirmed: false`, prices and capacity null | `lib/content/stays.ts` | Page shows "Price on request" and a note | Owner data (PRD Q3, Q4) | 🔴 |
| G-08 | No CI workflow run yet (file added, repo has no remote checks) | `.github/workflows/ci.yml` | Gates not enforced | Push to GitHub, protect `main`/`master`, make jobs required | 🟠 |
| G-09 | No Lighthouse CI / RUM | — | Performance regressions not caught | Add LHCI on `/` once the hero photo exists; RUM endpoint later (consent-free, no personal data) | 🟡 |
| G-10 | Hindi pages render inside `<html lang="en">` (content wrapper has `lang="hi"`) | `app/hi/legal/*` | Minor a11y/SEO | Move to a `[lang]` root layout when the Hindi landing (G-04) is built | 🟡 |
| G-11 | Logo is in place (2026-12-23) but the master is a **raster** image (1600×800 PNG, AI-made); no vector | `docs/brand/source/` | Large print (banners, signboards, tent flags) will blur; logo line unreadable below ~160 px | Have a designer redraw it as SVG/AI (same design), drop it in as master, re-run the kit (docs/features/brand-identity.md) | 🟠 |
| G-12 | ~~Open Graph image has no logo~~ Fixed 2026-12-23: logo over HT-G01 under a maroon scrim | `app/opengraph-image.jpg` | — | — | ✅ |
| G-14 | Logo is AI-generated artwork; no trademark search done; logo line "Extraordinary experiences" conflicts with the voice rules | `docs/brand/trademark/`, DESIGN.md §1 | Ownership/registrability unclear; tone mismatch | Trademark attorney: search + filing (TRADEMARK.md checklist); owner decides on the logo line | 🟠 |
| G-15 | Logo palette (maroon + gold) differs from the site UI palette (terracotta + marigold) | `lib/brand.ts` vs `app/globals.css` | Two reds side by side (header tile, footer) | Owner decides: keep, or shift `brand-deep` towards maroon (re-measure contrast) | 🟡 |
| G-13 | Image originals in `assets/images/` are git-ignored: only on this PC | `assets/images/` | Lost if the disk fails | Back them up (drive / cloud) | 🟠 |

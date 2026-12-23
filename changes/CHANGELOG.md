# Change log — House of Tent

Newest first. Never rewrite old entries.

## 2026-12-23 — Brand kit from the owner's logo (gold tent + lotus on maroon)

**What**
- Master: the owner's transparent PNG (`docs/brand/source/house-of-tent-logo.png`, trimmed from
  `…-transparent-original.png`). The on-maroon JPG is kept as the backdrop source. No redrawing.
- Brand kit (brand-identity-kit skill), colours fixed to the artwork (maroon `#450409`, amber
  `#E8962C`), symbol/name split at 439 px: 67 files in `public/brand/` (logo, reverse, mono
  white/dark/black, wordmark, stacked, 1200/600/300 widths, symbol in 5 colours, favicons, PWA
  any/maskable/monochrome, Schema.org/publisher logos, OG, avatars, X/Facebook/YouTube/LinkedIn
  covers, App/Play Store icons, Android adaptive + notification) and `docs/brand/` (BRAND.md,
  preview, trademark kit: wordmark/logomark/composite B&W + colour JPG at 300 dpi, hi-res PNG,
  word-mark.txt, TRADEMARK.md).
- Wired in: `app/favicon.ico` (was Next default), `app/icon.png`, `app/apple-icon.png`,
  `app/manifest.ts` (new), `lib/brand.ts` (paths + sizes), `components/site/logo.tsx` (header:
  gold symbol on a maroon tile + live name; footer: full gold logo), JSON-LD `logo` + `image` in
  `lib/seo.ts`.
- Open Graph/Twitter card `app/opengraph-image.jpg` now shows the logo over the HT-G01 camp photo
  under a maroon scrim (65 KB). Fixes G-12.
- Maroon backdrops without the logo, plus logo cards (landscape/portrait/square WebP) in
  `public/brand/backdrop/` from `scripts/brand/make-backdrops.py`.
- Guard: `pnpm check:content` checks the `lib/brand.ts` files, their PNG sizes and the manifest icons.
- Docs: `docs/features/brand-identity.md`, DESIGN.md §3.8.

**Threat model:** static images and a manifest only. No new personal data, tracker, embed or
processor, so notices and the cookie registry are unchanged. Images are served from `'self'` (CSP unchanged, `manifest-src 'self'` already set).
The manifest has no `related_applications` and no external URLs.

**Verified**
- `pnpm typecheck` ✔ · `pnpm lint` ✔ · `pnpm check` 23/23 ✔ (new brand test) · `pnpm build` ✔
  (`/manifest.webmanifest`, `/icon.png`, `/apple-icon.png`, `/opengraph-image.jpg` static).
- `pnpm start` + headless Chrome: head has favicon (48), icon (192), apple-touch-icon (180),
  manifest, og/twitter image 1200×630 with alt. Header at 1440 px light + dark and 390 px, footer
  at 1440 + 390 px: logo renders, nothing clipped.
- Not verified: real devices (home-screen icon), Lighthouse before/after (the header symbol adds
  one small image request; the footer logo is below the fold and lazy).

## 2026-12-22 — River flow component (Triveni Sangam at night)

**What**
- `components/home/river-flow.tsx` + `app/river.css`: a CSS-only river scene placed between
  "A day here" and "How to book" (DESIGN.md §4.6a). Layers: sky, moon, far bank of tent
  silhouettes with twinkling lights, mist, two-coloured water with a confluence seam, 9 seamless
  ripple/trough/streak layers with depth (far slow, near fast), moonlight shimmer column, 6
  drifting diyas (bob, flicker, glow, reflection), lapping foam, shore fading into the page.
- Only `transform`/`opacity` animate. Time-based loop → pause button (WCAG 2.2.2), paused off
  screen (IntersectionObserver), static with reduced motion. Copy in `river` (home.ts).

**Verified**
- `pnpm typecheck` ✔ · `pnpm lint` ✔ · `pnpm check` 22/22 ✔ · `pnpm build` ✔.
- Headless Chrome, motion on, at 1440 / 390 / 320 px: frames 1.5 s apart show the diyas and
  ripples moving; after pressing pause the diyas stay put; no horizontal overflow. Layout fixed
  after the first check (caption crossed the horizon; moon under the pause button; ripples in
  the phone sky).
- Not verified: frame rate on a low-end phone, Safari.

## 2026-12-22 — All landing sections redesigned with modern graphics and scroll animation

**What** (details: DESIGN.md §4, §7)
- Promise strip: gradient icon tiles (pop in, tilt on hover), self-drawing accent rules.
- The experience: layered photo collage with two scroll speeds, "Live alongside Kalpvasis" badge
  with a scroll-turning dotted ring, glass "Kalpvas month" chip, sun glow.
- New `WordRibbon`: two crossing tilted bands of words sliding with the scroll (decorative).
- Tents & pandals: jhalar (tent valance) top edge, canvas-stripe texture (HT-B04 tile, 15 KB),
  numbered cards with outlined numerals, glass kind chip, hover gradient border + image zoom,
  price panel, button shine.
- A day here: jhalar edge. How to book: self-drawing timeline + popping step badges; safety
  advice as a split card with the HT-G04 still life and rule pills. Ways: bento grid with a
  textured "What to bring" card. FAQ: rounded cards, +/× toggle, answer fade, sticky help card.
  Enquire: split card with texture, scroll-linked lantern glow, glass "how we work" cards.
  Closing title scales in. Footer: jhalar edge.
- The enquiry glow was an endless loop; it now follows the scroll (no autoplaying motion).
- All motion is CSS (transform/opacity) inside the reduced-motion + `@supports` guards.

**Verified**
- `pnpm typecheck` ✔ · `pnpm lint` ✔ · `pnpm check` 22/22 ✔ · `pnpm build` ✔.
- Headless Chrome, motion on: every section screenshotted at 1440 px (light) and 390 px (dark);
  collage at 390 and 320 px (chip moved lower on small phones after the check). No horizontal overflow.
- Not verified: Safari/Firefox (static fallback), real devices, Lighthouse.

## 2026-12-22 — Hero redesigned as a modern carousel

**What**
- `components/home/hero-carousel.tsx` (client) behind the server-rendered copy in `hero.tsx`:
  4 full-bleed slides (`hero.slides`), 1 s cross-fade + 9 s settle-zoom, labelled tabs with
  progress bars (CSS `ht-fill`, in step with the JS timer, which resumes with the time left after
  a pause), glass pause/prev/next buttons, desktop "Up next" card with the next photo, phone
  swipe, ← → keys, live region for manual changes.
- Autoplay off with reduced motion, paused while pointer/focus is on the controls; pause button (WCAG 2.2.2).
- LCP unchanged: slide 1 server-rendered and preloaded per media query; slides 2–4 after `load`.
- Phone hero height = screen − header − enquiry bar, so the controls are never covered.
- New masters: HT-G01 (slide 3), HT-G02 (slide 2), HT-G03 (slide 3 phone), HT-W02 (closing
  banner, which no longer repeats the slide-4 photo). All AI → "Illustrative image" shown in the hero caption.

**Verified**
- `pnpm typecheck` ✔ · `pnpm lint` ✔ · `pnpm check` 22/22 ✔ · `pnpm build` ✔.
- Headless Chrome (DevTools protocol, motion on) at 1440 and 390 px: slide 1 at 3.5 s, autoplay
  moved to slide 2 by 8.5 s, clicking tab 3 showed slide 3; slide 1 `fetchpriority="high"`; no
  horizontal overflow at 390 and 320 px. Screenshots checked.
- Not verified: real touch swipe on a phone, Safari, Lighthouse LCP.

## 2026-12-22 — "A day here" is now a pinned scroll story (like "A day at the Mela")

**What**
- Ported the Magh Mela site's "A day at the Mela" to `components/home/day-section.tsx` + `ht-day-*`
  rules in `app/motion.css`: a 460vh section with a sticky full-screen stage; five moments
  cross-fade with a settle-zoom, captions ("01 / 05", icon, time, title, text) rise in and out,
  a marigold line fills from dawn to night. CSS only, no JavaScript.
- Static fallback (reduced motion / no `animation-timeline`): 1/2/3-column card grid.
- Stage height leaves room for the phone enquiry bar. "Illustrative images" note under the intro.
- Day photo masters raised 900 → 1254 px (full source) for full-screen use (0.96 MB for five).
- Removed the unused `ht-line` timeline effect.

**Verified**
- `pnpm typecheck` ✔ · `pnpm lint` ✔ · `pnpm check` 22/22 ✔ · `pnpm build` ✔.
- Headless Chrome via DevTools protocol, motion on: pinned stage at 5 %, 50 %, 95 % (1440 px) and
  30 % (390 px) shows moments 01, 03, 05 and 02 with captions and progress line; reduced-motion
  screenshot shows the card grid.
- Not verified: Safari/Firefox (they get the grid), real phones.

## 2026-12-22 — Generated images wired into the landing page

**What**
- Matched the owner's 27 generated images (`assets/images/`) to their prompt IDs; the optimise
  script now maps original file names → slots (originals keep their names).
- Built 15 web masters in `assets/photos/` (WebP q85, 66–210 KB each, 2.27 MB total, metadata
  stripped) and imported them in `lib/content/photos.ts` with alt text matching each picture. All
  stay `illustrative: true` (AI-made), so the page labels them "Illustrative image".
- `deviceSizes` top trimmed 1920 → 1672 (= widest master), so srcsets never list widths above the source.
- Open Graph / Twitter image from the G01 background: `app/opengraph-image.jpg` 1200×630, 103 KB, with alt text.
- Checked every original for visible AI watermarks in the corners: none.

**Verified**
- `pnpm typecheck` ✔ · `pnpm lint` ✔ · `pnpm check` 22/22 ✔ · `pnpm build` ✔.
- Headless screenshots 1440 px and 390 px (light): hero, experience, all five cards and the day photos render; hero text readable on the scrim.
- Not verified: Lighthouse LCP on a throttled phone.

## 2026-12-22 — Project set up like the Magh Mela site; PRD, design doc, image prompts, landing page

**What**
- Set up the fresh Next.js 16 app with the Magh Mela site's foundations: security headers + CSP
  (`lib/security/headers.ts`), site config from env with visible placeholders, theme switch,
  Hugeicons free, Libre Caslon + Mukta fonts, CSS-only motion (`app/motion.css`), check scripts
  (`pnpm check:legal|content|security`), project rules in `AGENTS.md`.
- **DPDP foundation first:** Privacy Notice, Terms, Cookie Policy, Grievance page in English and
  Hindi (`lib/legal/notices/*`, drafts for lawyer review), `/legal`, `/hi/legal`, `/api/legal`,
  cookie registry + consent store + preferences dialog + footer "Cookie preferences". No trackers.
- **Landing page** (`app/page.tsx`): hero, promises, the experience, tents & pandals listing
  (`lib/content/stays.ts`, all `confirmed: false`, prices "on request"), a day here, how to book +
  anti-fraud, guest customs + packing, FAQ, enquiry (WhatsApp/phone from env), closing banner,
  mobile enquiry bar. Photo slots show a canvas placeholder until images exist.
- Docs: `docs/plan/PRD.md`, `docs/design/DESIGN.md`, `docs/design/image-prompts.md`,
  `scripts/images/optimise-photos.py`, feature docs, known gaps, owner TODO, `.env.example`.

**Threat model (phase 1)**
- Assets: guests' money and trust, our name. Actors: impostors selling fake tents, scrapers,
  attackers on the site. Entry points: static pages only, no forms, no write endpoints.
- Abuse cases and layer that stops them: fake sellers → anti-fraud copy + written-confirmation
  rule (prevent); malformed/foreign numbers in env → validated to `+91` mobiles (prevent, tested);
  XSS via content → React escaping + inline formatter with allow-listed links (prevent, tested);
  third-party script injection → CSP `'self'` only (prevent, tested); a future write endpoint
  without limits → `check:security` fails on any POST/PUT/PATCH/DELETE route (enforce).

**Verified**
- `pnpm typecheck` ✔ · `pnpm lint` ✔ · `pnpm check:legal` 11/11 ✔ · `pnpm check:content` 5/5 ✔ ·
  `pnpm check:security` 6/6 ✔ · `pnpm build` ✔ (all routes static).
- Headless screenshots at 1440 px (dark) and 320 px (light): renders, no sideways scroll at 320 px.
- Not verified: Lighthouse numbers (no photos yet), real devices, screen reader pass.

# Change log — House of Tent

Newest first. Never rewrite old entries.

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

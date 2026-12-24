# House of Tent — Design Document (v1)

| | |
|---|---|
| **Status** | v1, 2026-12-22 — landing page built from this spec |
| **Sister project** | Magh Mela site (`../maaghmela`) — same stack, structure, motion rules and quality bars |
| **Stack** | Next.js 16.5 (App Router) · React 19.3 · Tailwind CSS 4.3 · TypeScript |
| **Icons** | Hugeicons free set only (`@hugeicons/react` + `@hugeicons/core-free-icons`) |
| **Product** | [PRD](../plan/PRD.md) |

## 1. Product, audience, voice

House of Tent rents its own tents and pandals inside the Magh Mela so visitors can live
alongside Kalpvasis for a few nights. Audience and personas: PRD §4.

**Feel:** a warm canvas tent at dawn and a lantern-lit tent at night. Honest and simple — never a
resort. Mood words: *canvas, geru, marigold, mist, lantern, river, rhythm.*

**Voice rules**
- Invite guests to live **alongside** Kalpvasis. Never "become a Kalpvasi", never sell the vow.
- Plain words, short sentences, no superlatives. Words we use: *stay, camp, simple, rhythm,
  canvas, alongside, customs*. Words we avoid: *luxury, glamping, package, exclusive, spiritual tourism*.
- Every business fact (prices, sizes, inclusions, dates) comes from data and is marked
  unconfirmed until the owner checks it. All copy lives in `lib/content/home.ts`.

## 2. Information architecture

Phase 1 is one landing page with in-page anchors, plus legal pages.

| Route | Content |
|---|---|
| `/` | Landing page (§4) |
| `/#stays`, `/#experience`, `/#a-day-here`, `/#how-to-book`, `/#questions`, `/#enquire` | Sections, used by header/footer nav |
| `/legal`, `/legal/{privacy,terms,cookies,grievance}` | English notices |
| `/hi/legal`, `/hi/legal/{…}` | Hindi notices |
| `/api/legal`, `/api/legal/{slug}` | Notices as JSON (one source for a future app) |

Phase 2 adds `/stays/[slug]` (detail), `/book` (request form), `/account`, `/admin` (PRD §6).

## 3. Visual language

### 3.1 Palette idea
"Canvas & Geru": canvas-ivory paper, **terracotta geru** for actions (the red border of a
Kalpvasi tent), **marigold** as the small accent, **night indigo** for the "day/night" band.
Related to the Magh Mela site (warm ivory, editorial serif) but its own colour, so the two
brands are never confused.

### 3.2 Colour tokens (measured WCAG contrast)

| Token | Light | Dark ("lantern night") | Use | Contrast (light / dark) |
|---|---|---|---|---|
| `paper` | `#FBF6EE` | `#14100D` | Page background | — |
| `paper-raised` | `#FFFCF7` | `#1E1813` | Cards | — |
| `sand` | `#F4E8D6` | `#2A2019` | Soft bands, notes | — |
| `line` | `#E6D7C2` | `#3B2E24` | Borders | — |
| `ink` | `#2A1A10` | `#F3E9DC` | Headings, text | 15.6 : 1 / 15.8 : 1 on paper |
| `ink-muted` | `#5B4433` | `#BBA893` | Body | 8.4 / 8.2 on paper; 7.5 / 6.9 on sand |
| `ink-subtle` | `#765F4E` | `#A5917D` | Captions | 5.6 / 6.3 on paper; 4.9 / 5.3 on sand |
| `brand` | `#8C3A14` | `#A8481A` | Primary buttons | white on it 7.7 / 5.8 |
| `brand-deep` | `#5C240F` | `#4A1D0C` | Footer, enquiry card, packing card | white 12.3 / 14.3; `brand-ink` 10.0 / 11.7 |
| `brand-ink` | `#F6E6D2` | `#F6E6D2` | Text on brand-deep | see above |
| `accent` | `#E0912F` | `#F0A043` | Decorative only (progress bar, dots, icons on dark bands) | not for text on paper |
| `accent-icon` | `#B4621F` | `#EDA552` | Icons on paper | 4.2 / 9.1 (≥ 3 : 1 ✓) |
| `accent-text` | `#97491A` | `#EFAD5E` | Eyebrows, taglines | 5.9 / 9.7 on paper; 5.3 / 8.2 on sand |
| `night` | `#1D2836` | `#141C27` | "A day here" band, hero fallback | white 14.9 / 17.1 |

Rule: bright `accent` is never text on paper. Text over photos always sits on a scrim.

### 3.3 Dark mode
Follows the device; the sun/moon button overrides it (`<html data-theme>`, stored in
`localStorage` `ht_theme` only while it differs from the device). Use the `dark:` variant only.

### 3.4 Typography
Same pairing as the Magh Mela site: **Libre Caslon Text** (headings, 400/700) and **Mukta**
(body/UI, 400/500/600). Devanagari: Tiro Devanagari Hindi (headings) + Mukta Devanagari, not
preloaded, used only on Hindi pages. Fluid sizes with `clamp()`: display `2.5–4rem`,
h2 `1.875–2.75rem`, card titles `1.375–1.5rem`, eyebrow `0.75rem / 0.25em / uppercase`, body
`0.9375–1rem`. Hindi gets +line-height and no eyebrow tracking.

### 3.5 Layout
- Container `container-camp`: max 1320 px; padding 20 / 32 / 56 px.
- Section rhythm 56 px mobile, 80 px desktop. Bands (stays, day, ways, footer) are full-bleed.
- Radius: cards `rounded-xl` (12 px), buttons `rounded-lg` (8 px). **No pill buttons.** Icon-only
  buttons and dots are circles.
- Elevation: flat; image cards `shadow-[0_8px_24px_-14px_rgb(42_26_16/.35)]`.

### 3.6 Imagery
- Warm documentary photos: canvas, straw, durries, lanterns, mist, river at dawn.
- **Listing photos must be real** before bookings; AI images are labelled "Illustrative image".
- No identifiable real people without a signed release; no one photographed while bathing.
- Every photo slot has a fixed aspect ratio (no CLS). Until a photo exists, the slot shows the
  `canvas-motif` gradient (and its prompt ID in development). Prompts and sizes: [image-prompts.md](image-prompts.md).

### 3.7 Icons (Hugeicons free, stroke rounded, 1.5 px)

| Use | Icon |
|---|---|
| Tent / logo stand-in | `TentIcon` |
| Simple living | `Leaf01Icon` |
| Dawn / dusk | `SunriseIcon` / `SunsetIcon` |
| Night, quiet | `Moon02Icon` |
| Puja (tulsi, barley) | `Plant02Icon` |
| Katha / kirtan | `MusicNote01Icon` |
| Written confirmation | `CheckmarkBadge01Icon` |
| Message / WhatsApp / call | `Message01Icon` / `WhatsappIcon` / `Call02Icon` |
| Arrive | `HandPrayerIcon` |
| Safety | `Shield01Icon` |
| Fire rule | `Fire02Icon` |
| Packing | `Backpack01Icon` |
| Inclusions | `CheckmarkCircle02Icon` |
| Capacity | `UserGroupIcon` |

### 3.8 Logo
Gold tent + lotus on maroon (owner's artwork, 2026-12-23). Full rules, files and backdrops:
[brand-identity.md](../features/brand-identity.md) and [docs/brand/BRAND.md](../brand/BRAND.md).
Header (paper): gold symbol on a maroon tile + the name in Libre Caslon. Footer (brand-deep): full
gold lockup. The full gold logo goes only on dark backgrounds; on light ones use `logo-mono-dark`.
Logo colours (`lib/brand.ts`): maroon `#450409`, gold `#F9C764`, amber `#E8962C`, cream `#FAE7B2`.
They are not UI tokens.

## 4. Landing page — section by section

| § | Section | Component | Notes |
|---|---|---|---|
| 4.1 | **Header** (64 px, sticky, blur) | `SiteHeader` | Logo · anchor nav (≥ 1024 px) · theme toggle · **Enquire** button · menu (`<dialog>`) on phones |
| 4.2 | **Hero carousel** (redesigned 2026-12-22) | `Hero` (server copy) + `HeroCarousel` (client) | Full-bleed photo carousel behind fixed copy (eyebrow, H1 "Live the Mela the way Kalpvasis do", subtitle, two buttons). **4 slides** from `hero.slides` (Dawn in the camp · The view from your tent · Tents by the river · Lanterns at dusk), each optionally art-directed with a portrait phone crop. Slide 1 server-rendered + preloaded per media query = LCP; slides 2–4 render after `load`. Cross-fade 1 s + slow 9 s settle-zoom (8 % → 0). **Controls:** a row of labelled tabs ("01 Dawn in the camp") with a 3 px bar each — done = full, current fills over 7 s, upcoming empty; glass pause / previous / next buttons; on desktop a glass **"Up next"** card with the next photo's thumbnail. Phones: bars without labels + the current label above them, swipe left/right, pause button (arrows hidden < 640 px). Keyboard ← →. Autoplay 7 s, pauses while the pointer is over the controls or focus is inside, off with reduced motion; the timer resumes with the time left so it stays in step with the bar. Phone height = one screen minus header and enquiry bar, so controls are never covered. Scrims: left + bottom (desktop), bottom (phone). Fallback with no photos: night-canvas gradient |
| 4.3 | **Promise strip** | `PromiseStrip` | 4 items, 2 × 2 on phones, 4 columns ≥ 1024 px, hairline dividers. Gradient icon tiles pop in, an accent rule draws along each top, tiles tilt on hover |
| 4.4 | **The experience** | `ExperienceSection` | Text (Kalpvas explained, "alongside", 3 checkmarks as small cards) + a layered **collage**: tent photo (4:5, back) and river photo (3:4, front, paper ring) moving at two scroll speeds; round brand badge "Live alongside Kalpvasis" with a dotted ring (`ht-ring`) that turns with the scroll; glass chip "The Kalpvas month — Paush Purnima to Maghi Purnima"; soft sun glow behind |
| 4.4a | **Word ribbon** (new) | `WordRibbon` | Two crossing tilted bands: deep geru with big serif words (every other one outlined), marigold behind with small caps; they slide in opposite directions with the scroll. Decorative, `aria-hidden`; words in `ribbon.words` |
| 4.5 | **Our tents & pandals** | `StaysSection` | Sand band with a **jhalar** (scalloped tent-valance) top edge and the canvas-stripe texture fading down. Intro + unconfirmed note (side by side ≥ 1024 px). Group headings with a count chip and a line that draws in. Cards: numbered with outlined "01", glass kind chip, image zoom + gradient-border glow on hover, price panel, shine on the button. Groups "Tents" and "Pandals". Cards: 4:3 photo with kind chip, name, tagline, description, inclusions, price or "Price on request", availability, capacity, one action. Phones: swipe row (84 % cards); 2 cols ≥ 768; 3 cols ≥ 1280 |
| 4.6 | **A day here** (pinned scroll story) | `DaySection` | Ported from the Magh Mela site's "A day at the Mela". Night band with eyebrow, H2, intro and an "Illustrative images" note, then a 460vh section whose stage sticks to the screen (`100dvh`, minus the enquiry bar below `lg`). Each of the 5 moments (before dawn → night) gets 20 % of the scroll: its full-bleed photo fades in over the previous one and settles from a 1.12 zoom, its caption ("01 / 05", icon, time, h3, text) rises in and out, and a marigold line fills along the bottom. **Without motion** (reduced motion / no scroll timelines) the same markup is a 1 / 2 / 3-column grid of 16:10 photo cards. Photos decorative (`alt=""`); text in `home.day` |
| 4.6a | **River flow** (new) | `RiverFlow` (client: pause + off-screen pause) + `app/river.css` | Full-bleed band between "A day here" and "How to book": the **Triveni Sangam at night**, drawn in CSS gradients only (no images/SVG). Sky warming to the horizon, moon, far bank of tent silhouettes with twinkling camp lights, drifting mist; water darker (Yamuna) on the left meeting paler (Ganga) on the right at a soft seam; 9 ripple/trough/streak layers moving with the current — far layers small and slow, near layers big and fast, each looping by exactly one tile (seamless); shimmering moonlight column; 6 floating diyas (bob, flame flicker, glow and reflection) drifting across at perspective sizes; foam lapping at the shore, which fades into `--paper`. Caption in the sky: eyebrow "Triveni Sangam" + h2 "Where the Ganga, the Yamuna and the unseen Saraswati meet" (`river` in home.ts). It is a time-based loop, so: **pause button** (WCAG 2.2.2), paused while off screen (IntersectionObserver), still picture with reduced motion (button hidden). Phones: taller sky (horizon 52 %), moon in the corner |
| 4.6b | **River flow — cinematic look** (`RIVER_VARIANT=photo`) | `RiverPhoto` + `lib/river/water-gl.ts` | Same band, same caption and buttons. The twilight camp photo (HT-R01, cut at the tents' base line) above the bank; below it a WebGL river: water shader (mirrored tents/sky, perspective waves, streaks, glints), emissive light (lantern flicker, fire light, diya reflection streaks + light pools), particles in one draw call (fire sparks, golden dust) + GPU diyas, bloom at ¼ res and colour grading (filmic curve, split toning, vignette, grain), bank mist. Starts when near the screen, renders only while visible and playing, adaptive resolution. Fallback: HTML still picture (photo + blurred mirror) with CSS diyas and mist. Both looks have the **river sound** button (off by default; synthesised, or `RIVER_AUDIO_SRC`). Details: docs/features/river-section.md |
| 4.6c | **River flow — 3D look** (`RIVER_VARIANT=3d`) | `River3D` + `lib/river/scene-3d.ts` (Three.js, lazy chunk) | Same band, caption and buttons. Real-time 3D: procedural Kalpvasi tents (instanced walls/roofs/doors, canvas-drawn cloth with border + valance), PBR cloth/sand, dusk sun with shadow mapping, mirror river with flowing waves and sun glints, lanterns, campfire + embers, drifting diyas, waving flags, far bridge/city lights, procedural sky, bloom + grading, slow camera drift. Loads near the screen only; dusk gradient while loading; illustrated CSS look if WebGL fails. Details: docs/features/river-section.md |
| 4.7 | **How to book** | `BookingSection` | Header + one-line promise; a **timeline**: icon badges that pop in on a line that draws itself (horizontal ≥ 1024 px, vertical on phones), "Step 01–04". Then "Keep your money safe" as a split card: still-life photo (HT-G04, drifting) + three rule pills + the 1930 / cybercrime.gov.in text |
| 4.8 | **Living by the Mela's ways** | `WaysSection` | **Bento grid**: intro + four custom cards (gradient icon tiles, hover lift/glow) on the left two columns; a tall "What to bring" card on `brand-deep` with the canvas texture, a scroll-linked lantern glow and numbered items |
| 4.9 | **Questions** | `FaqSection` | Native `<details>` as rounded cards (number, question, round + that turns into × and fills brand), answer eases in. Sticky intro with a "Still have a question?" card (≥ 1024 px). No JS |
| 4.10 | **Footer** | `SiteFooter` | Jhalar top edge. `brand-deep`. Logo, mission, "Your stay" + "Trust & privacy" columns, Hindi notices link, © + org name, **Cookie preferences**, independence disclaimer |
| 4.11 | **Enquire** | `EnquireSection` | `brand-deep` split card with canvas texture and a lantern glow that brightens with the scroll. Left: WhatsApp + Call buttons, hours, privacy line ("Enquiries open soon" when numbers are unset). Right: three glass "how we work" cards (WhatsApp · a personal reply · in writing), stepped in on desktop |
| 4.12 | **Closing banner** | `ClosingBanner` | Full-bleed sunrise-tents photo (HT-W02), scrim, big title "Come for the river. Stay for the rhythm." that scales in as it arrives, CTA |
| — | **Mobile enquiry bar** | `MobileEnquiryBar` | Fixed bottom bar < 1024 px: WhatsApp + Call, or "See our tents & pandals" |

Page order: hero → promises → experience → stays → day → how to book → ways → FAQ → enquire →
closing banner → footer. One `h1` (hero); every section has an `h2`.

## 5. Components

| Component | Kind |
|---|---|
| `ButtonLink` (`primary`, `secondary`, `inverse`, `ghost-inverse`; `sm`/`md`) | Server |
| `Eyebrow`, `SplitWords`, `InlineText`, `Icon` | Server |
| `Photo` + `IllustrativeTag` (slot → image or placeholder) | Server |
| `ThemeToggle`, `MobileNav` | Client |
| `ConsentProvider`, `CookieBanner`, `CookiePreferencesDialog`, `CookiePreferencesButton` | Client |
| `LegalDocument`, `LegalIndex` | Server |

Only the hero carousel, theme toggle, menu and consent UI ship JavaScript; everything else is server HTML.

## 6. Responsive

| Width | Changes |
|---|---|
| 320–639 | Menu dialog; hero 80svh with portrait crop; promises 2 × 2; stays swipe row; day timeline; bottom enquiry bar |
| ≥ 640 | Wider stays cards (60 %) |
| ≥ 768 | Stays 2 columns; booking steps 2 columns |
| ≥ 1024 | Full header nav; promises 4 columns; experience/ways/FAQ side by side; day 5 columns; no bottom bar |
| ≥ 1280 | Stays 3 columns; booking steps 4 columns |

Works at 320 px with no page-level horizontal scroll (checked 2026-12-22).

## 7. Motion (CSS only — `app/motion.css`, `ht-*` classes)

Same rules as the Magh Mela site: only `transform`/`opacity`; everything inside
`prefers-reduced-motion: no-preference` **and** `@supports (animation-timeline: view())`; the page
is complete without it. Effects: hero load-in (once), hero depth (copy rises, photo drifts),
scroll progress bar, section titles word by word, eyebrow rules drawing, card rise/tilt, icon
hops, photos drifting inside frames, the pinned "A day here" story (§4.6, the one pinned section
on the page), closing-banner parallax and title scale-in, collage depth layers (`ht-depth-slow/fast`),
the turning badge ring (`ht-spin`), the word ribbon (`ht-ribbon`), self-drawing lines
(`ht-draw-x/y`), popping icon tiles (`ht-pop`), the scroll-linked lantern glow (`ht-glow`), the FAQ
answer fade. **Time-based loops only with a pause button:** the hero carousel and the river flow
(§4.6a, also paused off screen).
Static graphics in `app/globals.css`: jhalar edge (`ht-jhalar`), canvas texture (`ht-pattern`,
HT-B04 tile 15 KB), hover gradient border (`ht-card-glow`), button shine (`ht-shine`), outlined
text (`ht-outline-text`). No JS animation library, no scroll hijacking.

## 8. Accessibility (WCAG 2.2 AA)
Contrast pairs from §3.2 only; landmarks; skip link; visible focus ring (`accent-icon`);
44 px targets; icon-only buttons labelled; decorative images `alt=""`; `lang="hi"` on Hindi
content; FAQ with native `<details>`; menu and cookie dialog on native `<dialog>`.

## 9. Compliance in the design (DPDP)
Cookie banner (only when an optional category exists — today none) with **Reject all = Accept
all**; **Cookie preferences** in the footer on every page; legal pages in an editorial reading
layout with version/date and a sticky table of contents; EN + HI. No trackers, embeds or
third-party requests. Phase 2 forms: unticked consent checkbox, server-validated.

## 10. Performance budget
LCP ≤ 2.5 s (hero photo; text-only LCP today), INP ≤ 200 ms, CLS ≤ 0.1, initial JS ≤ 170 KB,
first render ≤ ~1,000 DOM nodes; below-the-fold bands use `content-visibility: auto`
(`defer-render`); `deviceSizes` capped at 1920 (widest master); AVIF/WebP via `next/image`.

## 11. Content model

| Entity | File | Fields |
|---|---|---|
| Season | `lib/content/season.ts` | year, start/end (official only), source, enquiriesOpen |
| Stay | `lib/content/stays.ts` | slug, kind, name, tagline, description, includes, sleeps, pricePerNightPaise, availability, photo, confirmed |
| Photo slot | `lib/content/photos.ts` | id (prompt ID), src, alt, illustrative |
| Copy | `lib/content/home.ts` | every section's text |
| Notices | `lib/legal/notices/*` | EN + HI, version, date, status |
| Cookies | `lib/consent/cookie-registry.ts` | every storage key |

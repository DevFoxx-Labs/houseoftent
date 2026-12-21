# Landing page

**What it does:** one page that explains the House of Tent stay, shows our tents and pandals,
and gets the visitor to call or WhatsApp us. Phase 1 of the [PRD](../plan/PRD.md).

**Who uses it:** visitors (on phones, mostly), and the owner, who changes text and photos.

## Flow

```mermaid
flowchart TD
  A[Visitor opens /] --> B[Hero: what this is] --> C[Promises + the experience]
  C --> D[Tents & pandals listing] --> E{Interested?}
  E -->|Ask about this| F[WhatsApp with the tent named]
  E -->|reads on| G[A day here → how to book → customs → FAQ] --> H[Enquire: WhatsApp / Call]
  F & H --> I[Booking desk replies, confirms in writing — outside the website]
```

Sections in order (spec: [DESIGN.md §4](../design/DESIGN.md)): header · hero · promises · the
experience · tents & pandals · a day here · how to book (+ keep your money safe) · living by the
Mela's ways (+ what to bring) · questions · enquire · closing banner · footer · phone bottom bar.

**Hero** is a 4-photo carousel behind the headline: photos change every 7 seconds with a fade and
a slow zoom; labelled tabs at the bottom show which photo is on and fill up as it plays; an
"Up next" card (desktop) shows the next one. Visitors can tap a tab, swipe (phones), use the
arrow keys or press pause. With reduced motion it doesn't play by itself. Slides and their
labels: `hero.slides` in `lib/content/home.ts`.

**"A day here"** is a pinned scroll story (like "A day at the Mela" on the Magh Mela site): while
you scroll, the screen holds still and the five moments from before dawn to night replace each
other full-screen, with a marigold line filling along the bottom. With reduced motion, or in
browsers without scroll-driven animations (older Safari/Firefox), it is a simple grid of photo cards.

**River flow** is a living picture of the Triveni Sangam at night between "A day here" and "How
to book": ripples moving with the current, diyas drifting across, moonlight shimmering, camp
lights twinkling on the far bank. It is drawn with CSS only (no image download). It has a pause
button, stops while you are not looking at it, and is a still picture with reduced motion.

## Where things live
| What | File |
|---|---|
| All text | `lib/content/home.ts` |
| Listings | `lib/content/stays.ts` (see [stays-listing.md](stays-listing.md)) |
| Photos | `lib/content/photos.ts` (slot IDs = prompt IDs in `docs/design/image-prompts.md`) |
| Season year / dates | `lib/content/season.ts` (official dates only) |
| Sections | `components/home/*` · page: `app/page.tsx` |
| Colours, fonts, motion | `app/globals.css`, `app/motion.css`, `app/layout.tsx` |

**Adding a photo:** image-prompts.md §2 (save as `assets/images/<ID>.png` → `python -I scripts/images/optimise-photos.py` → import in `photos.ts`). AI photos are labelled "Illustrative image" automatically.

## Switches
- `ENQUIRY_WHATSAPP`, `ENQUIRY_PHONE`, `ENQUIRY_HOURS` — show the enquiry buttons. Unset: "Enquiries open soon", bottom bar links to the listing.
- `SITE_ORG_NAME` — footer name; also turns on the LodgingBusiness structured data.
- `SITE_URL` (https) without `SITE_NOINDEX=true` — search engines may index; otherwise `noindex`.
- `FEATURE_BOOKING` — reserved for phase 2; off.

## Data stored
None by the website. Theme choice stays on the device (`ht_theme`). Enquiries happen in WhatsApp/phone (Privacy Notice covers them).

## Test by hand
- [ ] 320 px phone: no sideways scroll; menu opens/closes; bottom bar visible and not covering the footer.
- [ ] 1440 px: header nav anchors scroll to each section (not hidden under the sticky header).
- [ ] Light and dark (sun/moon button); reload keeps the choice.
- [ ] With `ENQUIRY_*` unset: "Enquiries open soon", no dead buttons. With them set: WhatsApp opens with the tent named.
- [ ] Hero: photos change every 7 s and the tab bar fills in step; hovering the controls pauses; pause button stops it; tabs, arrows, ← → keys and swipe change photos; on a phone the bars sit above the bottom bar.
- [ ] River: water and diyas move; pause button stops everything and play restarts it; scroll away and back (it pauses off screen); on a phone the caption stays in the sky.
- [ ] Reduced motion on: nothing animates, nothing hidden; "A day here" is a card grid.
- [ ] Chrome, motion on: "A day here" pins; 5 moments change while scrolling; captions never sit under the phone bottom bar.
- [ ] Footer: legal links, Hindi notices, Cookie preferences opens the dialog.

## Known limits
G-01 (no real photos), G-04 (English only), G-07 (listings unconfirmed), G-11 (placeholder logo) — [known-gaps.md](../known-gaps.md).

History: [CHANGELOG 2026-12-22](../../changes/CHANGELOG.md).

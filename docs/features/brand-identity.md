# Brand identity — logo, icons, social images, backdrops

**Last updated:** 2026-12-23 · History: [change log 2026-12-23](../../changes/CHANGELOG.md)

## What it is

The House of Tent logo is a **gold tent with a lotus on water**, the name in gold serif capitals
and the line "Temporary spaces. Extraordinary experiences." It is made to sit on **deep maroon**.
Every logo version, favicon, app icon, social image and trademark file is cut from the owner's
artwork. Nothing is redrawn. The full file list with sizes is in [docs/brand/BRAND.md](../brand/BRAND.md)
and `public/brand/brand.json`. The contact sheet is `docs/brand/preview.png`.

## Where it shows on the site

| Place | What appears | Why |
|---|---|---|
| Header (ivory paper, light and dark theme) | The gold tent symbol on a small maroon tile, with the name in the site serif | Gold lettering on ivory is too faint to read. The tile keeps the gold on maroon, the way it is drawn |
| Footer (dark geru band) | The full gold logo | Dark background, so it reads as drawn |
| Browser tab, home screen, PWA | Gold tent on a maroon tile (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, `app/manifest.ts`) | — |
| Link previews (WhatsApp, Facebook, X) | `app/opengraph-image.jpg`: the gold logo over the tents-at-dusk photo (HT-G01) under a maroon scrim | Replaces the photo-only card (gap G-12) |
| Search engines (JSON-LD) | `logo` = `seo/organization-logo-512.png`, `image` = `social/og-default-1200x630.png`. Only published once `SITE_ORG_NAME` is set | — |

The paths and sizes the code uses live in `lib/brand.ts`. `pnpm check:content` fails if a file is
missing or its size no longer matches.

## Logo rules (short)

- **Full gold logo: dark backgrounds only** (maroon `#450409`, the footer geru, night indigo, dark photos under a scrim).
- **On white or ivory**, use `logo-mono-dark` (one maroon colour) or the symbol on a maroon tile.
  Never put the gold logo on white: the logo line almost disappears.
- Minimum size: full logo 160 px wide (the logo line is unreadable below that). Under that size, use the wordmark or the symbol.
- Don't recolour, stretch, add shadows or place it on busy photos without a scrim.

## The maroon backdrop (from the artwork, without the logo)

The owner asked whether the maroon logo image can be used as a background. **Yes, as a backdrop for
brand material, not as a section background on the website.**

| File (`public/brand/backdrop/`) | Size | Use it for |
|---|---|---|
| `…-plain-landscape-1920x1080.webp` | 8 KB | Slides, video title cards, YouTube end screens, behind text |
| `…-plain-portrait-1080x1920.webp` | 9 KB | Instagram/WhatsApp stories, reels intro |
| `…-plain-square-1080.webp` | 4 KB | Instagram posts with text on top |
| `…-logo-{landscape,portrait,square}.webp` | 41–76 KB | Ready-made logo cards: intro/outro of reels, WhatsApp status, printed signboard drafts, desk standee |

Why not on the website sections: the site's palette is "Canvas & Geru" (ivory paper, terracotta,
marigold; DESIGN.md §3). A full maroon velvet band would bring a second, heavier palette and pull
the site towards a "luxury" feel, which DESIGN.md §1 asks us to avoid. It can work in one place:
a thin maroon band behind the footer logo or a future "Book with us" banner. That is a design
decision for the owner (see "Open decisions").

The backdrops are rebuilt by `scripts/brand/make-backdrops.py` (the logo is filled in from the
surrounding maroon, only the soft light and vignette are kept, and the real grain is added back).

## How to regenerate

1. Put a new master in `docs/brand/source/house-of-tent-logo.png` (transparent PNG, ideally a vector export).
2. `node ~/.claude/skills/brand-identity-kit/scripts/generate.mjs` from the project root. Settings
   are in `docs/brand/brand.config.json`: maroon/amber colours, the split line between the symbol
   and the name (`split.at` = 439 px in the trimmed logo), and icon tiles in maroon.
   The kit also writes `app/opengraph-image.png` + `app/twitter-image.png`. **Delete those two.**
   This site uses the photo card `app/opengraph-image.jpg`, and Next.js can't have both.
3. `python -I scripts/brand/make-backdrops.py docs/brand/source/house-of-tent-logo-on-maroon.jpg docs/brand/source/house-of-tent-logo.png <tmp> assets/photos/HT-G01.webp`,
   then copy the backdrops and `opengraph-image.jpg` (also as `twitter-image.jpg`) into place.
4. If sizes changed, update `lib/brand.ts`. Run `pnpm check:content`.

## Test by hand

- [ ] Browser tab shows the gold tent on maroon (hard refresh).
- [ ] Header in light and dark theme, 360 px and 1440 px: tile + name, nothing clipped.
- [ ] Footer shows the full gold logo, logo line readable.
- [ ] Paste the live URL into WhatsApp / the Facebook sharing debugger: the logo card appears.
- [ ] "Add to home screen" on Android shows the maroon tent icon.

## Open decisions and gaps

- **Logo line vs voice:** "Temporary spaces. Extraordinary experiences." conflicts with DESIGN.md §1
  (no superlatives, "never a resort"). Options: keep it as artwork only, or have the lockup redrawn
  without that line or with a new one. Owner decision.
- **Two palettes:** logo maroon + gold vs site terracotta + marigold. They sit well together in the
  footer, but the owner should confirm, or ask us to move the site's `brand-deep` towards maroon.
- G-11 (no vector master), G-14 (raster AI artwork, trademark search) in [known gaps](../known-gaps.md).

## Key files

`lib/brand.ts` · `components/site/logo.tsx` · `app/manifest.ts` · `app/{favicon.ico,icon.png,apple-icon.png,opengraph-image.jpg,twitter-image.jpg}` ·
`lib/seo.ts` (JSON-LD logo) · `public/brand/**` · `docs/brand/**` · `scripts/brand/make-backdrops.py` · `scripts/check-content.ts` (brand test)

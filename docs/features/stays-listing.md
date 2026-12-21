# Tents & pandals listing + enquiry

**What it does:** shows every tent and pandal type we rent, honestly, and lets the visitor ask
about one in a single tap.

## How a listing is shown
Each entry in `lib/content/stays.ts` becomes a card: photo (4:3) with a Tent/Pandal chip, name,
tagline, description, inclusions, then price and availability, capacity, and one button.

| Field | Rule |
|---|---|
| `pricePerNightPaise` | Integer paise. `null` → "Price on request" |
| `sleeps` | `null` → capacity hidden (never guessed) |
| `availability` | `enquire` → "Ask for dates" (until live availability in phase 2) |
| `confirmed` | Any `false` → a note above the cards: details confirmed on enquiry |
| `photo` | A key in `lib/content/photos.ts`; real photo required before bookings |

Cards are grouped Tents → Pandals. Phones: sideways swipe row; tablets 2 columns; desktop 3.

## Enquiry
```mermaid
flowchart LR
  A[Ask about this] -->|ENQUIRY_WHATSAPP set| B["wa.me/91…?text=Namaste! … about the Kalpvasi Kutir …"]
  A -->|not set| C[#enquire section: 'Enquiries open soon']
  D[Enquire section / bottom bar] --> B & E[tel:+91…]
```
- Numbers come from env and must be exactly `+91` + a 10-digit mobile (`lib/contact.ts`, tested).
- The WhatsApp message carries only the stay name and season — no personal data. The visitor edits it before sending.
- The website stores nothing about the visitor. The booking desk keeps the register (PRD §7.4).

## Rules / who may do what
Only the owner changes listing facts. Engineers never fill prices, sizes or inclusions themselves.

## Test by hand
- [ ] Each card's button opens WhatsApp with that tent's name (when the number is set).
- [ ] Without numbers, buttons go to the enquiry section, which says enquiries open soon.
- [ ] Set a price (e.g. `250000`) → shows "₹2,500 per night"; set `sleeps` → "Sleeps 2–4".
- [ ] `pnpm check:content` passes.

## Next (phase 2)
Detail pages, live availability, booking request form with consent + OTP, admin panel — PRD §6.

Files: `lib/content/stays.ts`, `lib/contact.ts`, `components/home/stays-section.tsx`, `components/home/enquire-section.tsx`, `components/site/mobile-enquiry-bar.tsx`. History: [CHANGELOG 2026-12-22](../../changes/CHANGELOG.md).

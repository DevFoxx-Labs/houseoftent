# House of Tent — Product Requirements Document (PRD)

| | |
|---|---|
| **Product** | House of Tent (working name — owner to confirm) |
| **What** | Rent our tents and pandals inside the Magh Mela area, Prayagraj, so visitors can live the Mela the way Kalpvasis do |
| **Status** | v1.0 draft, 2026-12-22 |
| **Owner** | Business owner (DevFoxx Labs builds it) |
| **Season in scope** | Magh Mela 2027 (January–February 2027), then every Magh Mela after it |
| **Related docs** | [DESIGN.md](../design/DESIGN.md) · [image-prompts.md](../design/image-prompts.md) · [features/](../features/README.md) · [known-gaps.md](../known-gaps.md) · [owner-todo.md](../owner-todo.md) |

> **Not legal advice.** The compliance parts below (DPDP, consumer protection, GST, guest
> registration, Mela permissions) are what we must check, not answers. A lawyer and a
> chartered accountant must confirm them before we take payments.

---

## 1. Summary

Every Magh Mela, thousands of **Kalpvasi** families live for a month in simple tents on the
Sangam sands: they bathe before dawn, eat simple food, and spend their days in prayer, katha and
satsang. Visitors who are not Kalpvasis — city families, NRIs, young seekers, travellers —
usually see this only for a few hours, from outside, and sleep in a city hotel.

House of Tent owns tents and pandals in the Mela area. We rent them to these visitors so they
can **stay inside the Mela and live alongside the Kalpvasis for a few nights**: same canvas,
same rhythm, same customs, without having to take the vow. Pandals are also rented to groups for
satsang, group stays and bhandaras.

The website shows our tents and pandals, explains the experience honestly, and turns interest
into a **confirmed, written booking** — safely, in a market where fake tent sellers are common.

## 2. Problem and opportunity

| Problem | Who has it | What we do |
|---|---|---|
| "I want to experience the real Mela, not just visit for a dip." | Urban families, NRIs, seekers | Stays inside a Kalpvasi camp, with the day explained |
| Hotels are far from the Sangam; on snan days roads close and people walk kilometres | Anyone visiting on a bathing day | A bed a short walk from the river (location to be confirmed per season) |
| Kalpvasi stays are arranged through family purohits; outsiders don't know how to get in | First-timers | A simple, public way to book a simple tent |
| Fake websites and WhatsApp sellers take advance money for tents that don't exist | All online bookers | Our numbers only on our website, written confirmation, payment only to our business account |
| Groups need a covered space for katha, kirtan, a group stay or a bhandara | Satsang mandalis, village sangats, families | Pandals for rent |
| Visitors don't know the customs and may disturb people keeping a vow | Guests and their Kalpvasi neighbours | Clear guest customs before booking; respectful framing everywhere |

**Why now:** the 2027 Mela starts in January 2027 — weeks from today. Phase 1 must go live
immediately, with a phone/WhatsApp booking flow that needs no new systems.

## 3. Goals, non-goals and success measures

### 3.1 Goals
1. **G1 — Fill our inventory** for the 2027 season through direct enquiries.
2. **G2 — Build trust**: every booking is confirmed in writing and paid to our business account;
   zero guests lost to impostors using our name.
3. **G3 — An honest, respectful experience**: guests know before booking that it is simple living,
   not a resort; Kalpvasi neighbours are not disturbed.
4. **G4 — Compliance from day one**: DPDP-ready notices, no trackers without consent, data kept
   only as long as needed.
5. **G5 — A base for later seasons**: online booking requests, availability, payments and an
   admin panel in phases 2–3.

### 3.2 Non-goals (for now)
- Not a marketplace for other operators' tents (we list **only our own** inventory).
- Not luxury glamping. No promises of heaters, attached bathrooms or hotel services unless the
  owner confirms the tent really has them.
- Not a religious service provider: we do not sell vows, rituals or "darshan packages". If guided
  snan, katha or purohit services are ever offered, they are separate, clearly described and
  provided by the people who actually perform them (open question Q7).
- No online payments in phase 1.
- No app in phase 1 (the website works on any phone).

### 3.3 Success measures (2027 season)

| Measure | Target (owner to set) | How we measure |
|---|---|---|
| Occupancy: booked tent-nights ÷ available tent-nights | e.g. ≥ 60 % overall, ≥ 90 % on main snan days | Booking register (phase 1 spreadsheet, phase 2 admin) |
| Enquiry → confirmed booking | e.g. ≥ 25 % | Enquiry log |
| Average reply time to an enquiry | ≤ 2 hours during the day | Enquiry log |
| Guests cheated by impostors using our name | 0 | Complaints, reports |
| Guest satisfaction | ≥ 4.5 / 5, ≥ 50 % reply rate | Short feedback form after the stay (phase 2) |
| Landing page performance | LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms (mobile p75) | Lighthouse CI + RUM |
| Complaints about guest behaviour from neighbours | 0 serious | Camp manager log |

Measurement must respect consent: no analytics script until the visitor opts in (§10).

## 4. Users

### 4.1 Guests (people who stay)

| Persona | Who | Needs | Worries |
|---|---|---|---|
| **The heritage family** | Parents 35–55 from Delhi, Lucknow, Mumbai, Bengaluru, with teenagers or elderly parents | 2–4 nights inside the Mela, around a snan day; simple but clean | Cold, toilets, safety, elders walking on sand, being cheated |
| **The returning NRI** | Indians abroad visiting family in January | A meaningful, "real" experience to share with children | Trust in an unknown seller; paying from abroad; language |
| **The seeker** | 22–40, solo or with a friend | A few days of simplicity, satsang, early mornings | Being a tourist among pilgrims; doing something wrong |
| **The elder's child** | Adult child booking for parents who want to do Kalpvas-like days | A safe tent near the river, someone on site | Health, cold, crowds on snan days |
| **The traveller / photographer** | Indian or international traveller | Stay close to the action at dawn | Rules on photography, foreign-guest formalities |
| **The group organiser** | Satsang mandali, village sangat, family hosting a bhandara | A pandal for a programme, a group stay, or a meal | Space, timings, permissions, cost |

### 4.2 Internal users
- **Owner** — sets inventory, prices and rules; sees bookings and money.
- **Camp manager** (on site) — checks guests in and out, allocates tents, handles problems.
- **Booking desk** (phone/WhatsApp) — answers enquiries, confirms bookings, takes payments.
- Later: **accountant** (read-only finance), **field staff** (housekeeping, security).

## 5. The offering

### 5.1 Inventory

Inventory is the owner's fact; the website lists it from `lib/content/stays.ts`. Current draft
types (all marked *unconfirmed* on the page until the owner checks them):

| Type | Kind | For | Draft inclusions (owner to confirm) |
|---|---|---|---|
| Kalpvasi Kutir | Tent | 1–2 guests wanting the most authentic stay | Straw + durrie floor, floor bedding, quilts, lantern, tulsi pot; shared washrooms |
| Parivar Tent | Tent | Families, elders | Wooden takhts with mattresses, quilts, sitting space; shared washrooms |
| Satsang Pandal | Pandal | Katha, kirtan, satsang programmes | Durrie seating, raised manch, lighting |
| Sangat Pandal | Pandal | A group staying together | Straw + durries in rows, quilts |
| Bhandara Pandal | Pandal | Community meals | Seating mats, covered serving area |

For each type the owner must give: number of units, size, capacity (sleeps / seats), exact
inclusions, washroom arrangement (shared/attached, distance, hot water), what is **not**
included, minimum nights, prices per night (normal and snan-day), photos of the real unit.

### 5.2 The experience around the stay
What the guest gets in every booking (owner to confirm each line):
- A written welcome: the Kalpvasi day, the camp customs, what to bring, emergency contacts.
- A short orientation on arrival from the camp manager.
- Directions to the camp for normal days **and** for snan days (when vehicles stop far away).

Optional extras (phase 2+, only if the owner provides them): sattvik meals, a guide for the
first dawn bath, invitation to katha/satsang in partner camps, luggage help from the parking
point, extra quilts.

### 5.3 Season and dates
- Season dates come **only** from the Mela administration's official notice (`lib/content/season.ts`);
  until then the site says "dates as notified by the Mela administration".
- Kalpvas traditionally runs **Paush Purnima → Maghi Purnima**. Main snan days are peak demand.
- Peak-day rules (owner decision): minimum stay around snan days, check-in a day before, price.

### 5.4 Pricing (owner decision; site shows "Price on request" until set)
- Per unit per night; snan-day rate; group/pandal rate per day; extra-guest rate.
- Money stored as integer **paise**, never floats. Taxes shown separately on the invoice (GST, §9.3).
- Advance + balance model (e.g. advance to confirm, balance on arrival) — terms in the Refund &
  Cancellation Policy (§9.2), which must exist before the first payment.

## 6. Product scope by phase

### Phase 1 — Landing + enquiry (now, before the 2027 Mela) ✅ built 2026-12-22

The goal is to go live this week with nothing that can break.

| ID | Requirement | Status |
|---|---|---|
| P1-01 | One landing page: hero, promises, "the experience", **tents & pandals listing**, "a day here", how to book, guest customs, FAQ, enquiry block, closing banner | Built |
| P1-02 | Listing cards show name, kind, tagline, description, inclusions, capacity (when known), price or "Price on request", availability label, one action | Built |
| P1-03 | Enquiry by **WhatsApp** (pre-filled message naming the tent) and **phone**, numbers from config; "Enquiries open soon" when unset — no dead buttons | Built |
| P1-04 | Anti-fraud block: our numbers only, written confirmation, pay only our business account; 1930 / cybercrime.gov.in | Built |
| P1-05 | DPDP foundation: Privacy Notice, Terms, Cookie Policy, Grievance page (EN + HI), cookie preferences, no trackers | Built (texts draft, lawyer review pending) |
| P1-06 | Light/dark theme, mobile bottom enquiry bar, 320 px support, reduced-motion support | Built |
| P1-07 | SEO: titles/descriptions, canonical, sitemap, robots (noindex until https SITE_URL), LodgingBusiness schema once the business name is set | Built |
| P1-08 | Real photos of the real tents (S01–S05) before taking bookings | **Owner** |
| P1-09 | Booking register (shared spreadsheet): enquiry → confirmation → payment → arrival, per unit and night | **Owner** (template in §7.4) |
| P1-10 | Hindi landing page | Gap G-04 |

**Phase-1 booking flow (offline, through the website's numbers):**

```mermaid
flowchart LR
  A[Visitor reads landing page] --> B{Picks a tent / pandal}
  B --> C[Taps WhatsApp or Call]
  C --> D[Booking desk checks the register for those nights]
  D -->|free| E[Written confirmation: unit, dates, guests, amount, payment details in business name]
  D -->|full| F[Offer other dates or unit]
  E --> G[Guest pays advance to business account]
  G --> H[Desk records payment, sends receipt + welcome note]
  H --> I[Arrival: camp manager checks in, orientation]
  I --> J[Departure: balance, feedback]
```

### Phase 2 — Booking requests, availability and admin (target: during/after the 2027 season)

| ID | Requirement |
|---|---|
| P2-01 | **Listing detail page** per type (`/stays/[slug]`): gallery, inclusions/exclusions, washrooms, capacity, rules, map pin to the camp gate (consent-gated or static image), FAQ |
| P2-02 | **Availability calendar** per type, read from the database (available / few left / full by night) |
| P2-03 | **Booking request form**: dates, unit type, guests (adults/children/seniors), name, phone (OTP-verified), optional notes (diet, mobility). Unticked consent checkbox (Terms + Privacy) validated on the server. Creates a *request*, not a booking |
| P2-04 | **Admin panel** (shadcn layout per the owner's admin-panel standard): dashboard work queue (new requests, today's arrivals/departures), inventory, calendar, bookings, guests, payments, settings, audit log |
| P2-05 | **Confirm / decline** a request in admin → guest gets WhatsApp/SMS/email with the written confirmation and payment details |
| P2-06 | **No double booking**: one allocation per unit per night enforced by a UNIQUE constraint + row lock |
| P2-07 | **Consent ledger** (append-only) for every sign-up and optional consent; "Your consents" for the guest |
| P2-08 | Notifications: new request alert to the desk; reminders to guests 3 days and 1 day before arrival |
| P2-09 | Guest feedback form after departure |
| P2-10 | Hindi for every guest-facing page and message |

### Phase 3 — Payments, accounts, operations (target: before the 2028 season)

| ID | Requirement |
|---|---|
| P3-01 | **Online advance payment** through a payment gateway (amount computed on the server, signature-verified webhook, idempotent, row-locked) |
| P3-02 | **Refund & Cancellation Policy** wired to refunds in admin (velocity limits, two-person approval above a threshold) |
| P3-03 | **GST invoices** and receipts (owner's accountant to confirm rates and format) |
| P3-04 | **Guest account** via OTP: my bookings, invoices, consents, download my data, delete account |
| P3-05 | **Check-in register** on the camp manager's phone: arrival/departure, ID details **only** if the law/authority requires (with a separate notice), foreign-guest formalities (§9.4) |
| P3-06 | Housekeeping/maintenance board per unit (kanban) |
| P3-07 | Reports: occupancy by night, revenue, cancellations, reply times |
| P3-08 | Optional: Flutter app for the camp team (check-in offline-first) |

## 7. Functional requirements (detail)

### 7.1 Landing page (phase 1)
- Section order and visual spec: [DESIGN.md §4](../design/DESIGN.md).
- All copy in `lib/content/home.ts`; listings in `lib/content/stays.ts`; photo slots in
  `lib/content/photos.ts`; season in `lib/content/season.ts`. No copy in components.
- Every listing card ends in exactly one action (WhatsApp with the stay named; or the enquiry
  section when no number is configured).
- If any listing is unconfirmed, a visible note says details are confirmed on enquiry.
- AI-made photos are labelled "Illustrative image" automatically.

### 7.2 Enquiry (phase 1)
- `ENQUIRY_PHONE`, `ENQUIRY_WHATSAPP` (exactly `+91` + 10-digit mobile, validated), `ENQUIRY_HOURS`.
- Pre-filled WhatsApp text names only the stay and season, never personal data; the guest edits it.
- The website itself stores nothing about the enquirer.

### 7.3 Booking request (phase 2)
- Fields: check-in, check-out (within season), stay type, units, adults, children, seniors (60+),
  lead guest name, mobile (OTP), email (optional), notes (500 chars, optional).
- Server validates everything (allow-list, Zod); price is **computed on the server** from the rate
  card; the client never sends amounts.
- States: `requested → confirmed → advance_paid → checked_in → checked_out` and
  `requested → declined`, `confirmed → expired` (unpaid after N hours), `* → cancelled`.
- A request holds nothing; a confirmation creates allocations (unit × night) in one transaction.
- Throttles: per IP and per phone, daily caps; OTP rules (random, hashed, single-use, 5 min, 5 attempts).

### 7.4 Booking register (phase 1 spreadsheet → phase 2 database)
Columns: booking no., created at, channel (WhatsApp/phone/walk-in), lead guest, phone, unit type,
unit no., check-in, check-out, nights, guests (A/C/S), amount, advance, paid at, payment ref,
balance, status, confirmed by, notes. Keep it in a shared drive with access only for the desk,
camp manager and owner; delete enquiries without a booking after 12 months (Privacy Notice).

### 7.5 Admin (phase 2)
- Roles: `owner`, `desk`, `camp_manager`, `accountant` (read-only). MFA for every role.
- Every action that changes a booking, price or payment is written to an audit log (who, what, when).
- Destructive actions use a confirmation dialog; never a native `confirm()`.

## 8. Data model (phase 2)

```mermaid
erDiagram
  SEASON ||--o{ RATE_CARD : has
  STAY_TYPE ||--o{ UNIT : has
  STAY_TYPE ||--o{ RATE_CARD : priced_by
  BOOKING ||--o{ ALLOCATION : reserves
  UNIT ||--o{ ALLOCATION : "one per night"
  GUEST ||--o{ BOOKING : makes
  BOOKING ||--o{ PAYMENT : receives
  PAYMENT ||--o{ REFUND : may_have
  GUEST ||--o{ CONSENT_RECORD : gives
  ADMIN_USER ||--o{ AUDIT_LOG : writes
```

| Entity | Key fields | Integrity rules |
|---|---|---|
| `season` | year, start_date, end_date, source_notice, source_url | dates only with source |
| `stay_type` | slug, kind (tent/pandal), name, capacity_min/max, inclusions, active | UNIQUE slug |
| `unit` | stay_type_id, code (e.g. K-12), active | UNIQUE code |
| `rate_card` | season_id, stay_type_id, night_type (normal/snan), price_paise | UNIQUE (season, type, night_type); price > 0 |
| `guest` | name, phone (verified), email, created_at | phone UNIQUE among active guests |
| `booking` | guest_id, stay_type_id, check_in, check_out, guests, status, total_paise, idempotency_key | CHECK check_out > check_in; UNIQUE idempotency_key |
| `allocation` | booking_id, unit_id, night | **UNIQUE (unit_id, night)** — no double booking |
| `payment` | booking_id, gateway_id, amount_paise, status, paid_at | UNIQUE gateway_id |
| `refund` | payment_id, amount_paise, reason, approved_by | ≤ paid amount |
| `consent_records` | user_id, purpose, status, method, source, notice_version, ip (masked), user_agent, created_at | append-only (trigger refuses UPDATE/DELETE) |
| `audit_log` | actor_id, action, target, detail, ip_masked, created_at | append-only |

All times UTC in the database, shown in IST. Money in paise. Migrations additive and reversible.

## 9. Compliance (to be confirmed by a lawyer / CA)

### 9.1 Data protection — DPDP Act 2023 + Rules 2025
- Phase 1 collects **no personal data on the website**; the Privacy Notice also covers enquiries
  by phone/WhatsApp and booking records. Built: EN + HI notices, cookie policy, grievance page.
- Phase 2 adds: booking form, OTP, consent checkbox (unticked, server-validated), consent ledger,
  "Your consents", rights requests (access, correction, erasure, nomination), retention jobs.
- Retention (proposed): server logs 90 days; enquiries without booking 12 months; booking/tax
  records 8 years; consent records as long as needed to prove consent.
- Breach runbook: inform the Data Protection Board and affected guests without delay; detailed
  report within 72 hours.

### 9.2 Consumer protection
- Online sale of services: show business name, address, grievance officer, prices with taxes,
  cancellation and refund terms **before** payment (Consumer Protection (E-Commerce) Rules 2020 —
  lawyer to confirm applicability).
- **Refund & Cancellation Policy** page must ship before the first advance payment (gap G-03).
- No misleading pictures: listing photos must be real (image-prompts.md).

### 9.3 Tax and accounts
- GST registration, rate for accommodation and pandal rental, invoice format — CA to confirm.

### 9.4 Guests and authorities
- Mela administration: land/plot allotment, fire safety, electricity, sanitation, any rule on
  renting tents to visitors — owner to hold the permissions and show them on request.
- Guest registers / identity checks that local police or the Mela administration may require.
- **Foreign nationals:** accommodation providers in India generally must report foreign guests
  (Form C, within 24 hours) — lawyer to confirm how this applies to tents.
- Any identity data collected for these purposes gets its own notice, minimal fields, restricted
  access and a retention period.

## 10. Non-functional requirements

| Area | Requirement |
|---|---|
| **Performance** | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75 on mobile 4G; initial JS ≤ 170 KB; hero image is the only eager image; Lighthouse CI ≥ 90 |
| **Low network** | Mela networks are congested: pages are static, light, work without JavaScript for reading; enquiry is a plain link |
| **Accessibility** | WCAG 2.2 AA; keyboard; screen reader labels; 44 px tap targets; reduced motion respected |
| **Security** | CSP + security headers (built); no third-party scripts; secrets only in server env; phase 2: server-side authorization, rate limits, OTP rules, signed payment webhooks, audit log, MFA for admins; CI gates: gitleaks, `pnpm audit`, Semgrep |
| **Privacy** | No trackers before consent; analytics (if ever) self-hosted or consent-gated; no personal data in URLs or logs |
| **Reliability** | Static hosting with CDN for phase 1; phase 2 DB backups daily, off-site, tested restore; snan-day load (traffic spikes) handled by static pages |
| **Languages** | English + Hindi (notices done; landing Hindi = gap G-04) |
| **Browsers** | Last 2 versions of Chrome/Android WebView, Safari iOS 16+, Samsung Internet |

## 11. Trust, safety and respect

- **Anti-fraud:** one source of truth for our numbers (this website); never pay a personal account;
  written confirmation always; a public "how to know it's us" FAQ (built); report impostors to
  1930 / cybercrime.gov.in and the platform. Consider a verified WhatsApp Business profile.
- **Guest safety:** fire (no heaters/open flame in tents; extinguishers per Mela rules), cold
  (quilts, advice), crowds on snan days (routes, timings), medical (nearest Mela hospital/first aid
  in the welcome note), lost persons (meeting point; link to the Magh Mela site's Safety Desk),
  women travelling alone (camp manager contact 24 h).
- **Respect for Kalpvasis:** we invite guests to live **alongside**, not to watch. Customs shown
  before booking (sattvik food, quiet after dark, modest dress, ask before photographing, no
  photos of anyone bathing). Camp manager can end a stay for serious breaches (Terms).

## 12. Brand and design
- Look and feel, tokens, sections and motion: [DESIGN.md](../design/DESIGN.md). Same build
  standards as the Magh Mela site (Next.js 16, Tailwind 4, Hugeicons free, CSS-only motion).
- Images and graphics: [image-prompts.md](../design/image-prompts.md).
- Voice: warm, plain, respectful. Words we use: *stay, camp, rhythm, simple, alongside, canvas*.
  Words we avoid: *luxury, glamping, package, exclusive, spiritual tourism, become a Kalpvasi*.

## 13. Analytics (consent-first)
- Phase 1: no analytics. Count enquiries in the booking register (channel + source asked on the call: "How did you find us?").
- Phase 2 option A: privacy-friendly, cookieless, self-hosted counts of page views and enquiry
  taps (lawyer to confirm whether consent is needed). Option B: a consent-gated analytics tool —
  added to the cookie registry, notices and CSP in the same change, off by default.

## 14. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Season starts before the site is trusted/indexed | Few enquiries | Share the link on WhatsApp/Instagram; Google Business Profile; the Magh Mela site (disclosed link, Q9) |
| Impostors copy our photos and name | Guests cheated, reputation | Anti-fraud copy, real photos with watermark on social only, verified WhatsApp Business, report quickly |
| Overbooking on snan days (phone + walk-in) | Angry guests | One register, one person confirms, phase-2 UNIQUE allocation |
| AI photos mistaken for real tents | Complaints, consumer-law risk | Real photos before bookings; "Illustrative image" labels |
| Guests behave like tourists, neighbours upset | Conflict, Mela complaints | Customs before booking, orientation, camp rules in Terms |
| Cold-related health issues for elders | Safety | Clear warnings, extra quilts, medical contacts, suggest Parivar Tent with takhts |
| Mela administration rule changes / plot moves | Ops disruption | Keep permissions current; season data from official sources only |
| Weather (rain, fog) | Cancellations | Clear cancellation policy; weather note in FAQ |
| Personal data leaks from spreadsheets / phones | DPDP breach | Minimal data, access limited, delete on schedule, phase 2 database with audit log |

## 15. Open questions for the owner

| # | Question | Blocks |
|---|---|---|
| Q1 | Final brand name (House of Tent / House of Tents / Hindi name)? Logo? | Logo, domain, SEO |
| Q2 | Business legal name, address, GSTIN, grievance officer name/email/phone | Footer, notices, invoices |
| Q3 | Exact inventory: units per type, capacity, inclusions, washrooms, photos | Listing, booking |
| Q4 | Prices (normal / snan-day / pandal per day), minimum nights, advance %, cancellation terms | Price display, refund policy |
| Q5 | Enquiry numbers and hours; who answers | Enquiry buttons go live |
| Q6 | Camp location(s) for 2027 (sector, nearest bridge) and the snan-day route | Directions, map |
| Q7 | Will we offer meals, guided snan, katha, purohit services? Who provides them? | Experience copy, Terms |
| Q8 | Are foreign nationals accepted? (affects Form C process) | Booking rules |
| Q9 | Link from the Magh Mela site's "Camps & Stays" guide to House of Tent? It currently says it doesn't list operators; any link must be disclosed as our own business | Cross-promotion |
| Q10 | Hosting provider/region and domain | Privacy Notice, SITE_URL |
| Q11 | Children and age rules; pets (likely no) | FAQ, Terms |

## 16. Milestones

| When | Milestone |
|---|---|
| **Now (Dec 2026)** | Phase 1 live: fill env (Q2, Q5, Q10), real listing photos (Q3), prices (Q4) or "on request", lawyer review of notices |
| Season (Jan–Feb 2027) | Run the phone/WhatsApp flow with the shared register; collect feedback; real photos of everything for next year |
| Mar–Jun 2027 | Phase 2: detail pages, availability, booking requests, admin, consent ledger, Hindi landing |
| Jul–Oct 2027 | Phase 3: payments, refund policy, invoices, guest accounts, check-in register |
| Nov 2027 | Pentest of booking/payment/admin flows; load test; go live for the 2028 season |

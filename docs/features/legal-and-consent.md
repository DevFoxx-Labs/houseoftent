# Legal and consent

**What it does:** the DPDP foundation, built before any feature (owner's rule): versioned
notices in English and Hindi, one cookie registry, cookie preferences on every page, no
trackers. Same design as the Magh Mela site.

## Pieces
| Piece | Where |
|---|---|
| Notices (Privacy, Terms, Cookies, Grievance), EN + HI, `version` + `lastUpdated`, `status: draft` | `lib/legal/notices/*` |
| Facts filled at render (org, grievance officer, hosting…) — placeholders until set | `lib/legal/config.ts` ← env |
| Pages | `/legal`, `/legal/[slug]`, `/hi/legal`, `/hi/legal/[slug]` |
| Same text as JSON for a future app | `GET /api/legal`, `GET /api/legal/{slug}` |
| Every cookie / storage key | `lib/consent/cookie-registry.ts` (today: `ht_consent`, `ht_theme`, both strictly necessary) |
| Consent logic + browser store | `lib/consent/consent.ts`, `client-store.ts` |
| Banner, preferences dialog, footer button | `components/consent/*` |

## How consent works
- Optional categories (analytics, marketing) exist but have **no items**, so no banner appears.
- The moment an item is added to an optional category, the banner shows with **Reject all** and
  **Accept all** equally prominent, **Customize** per category, closing = reject, everything off by default.
- Withdrawal clears that category's storage and reloads the page.
- `pnpm check:legal` **fails** if an optional category gets items before the server consent ledger
  exists (gap G-02).

## When you add personal data, a form, a tracker or a processor
1. Add each storage key to the cookie registry (category, purpose, lifetime, EN + HI); bump `COOKIE_POLICY_VERSION`.
2. Update the Privacy Notice (data, purpose, retention, processors) EN + HI; bump `version` + `lastUpdated`.
3. Add any new host to the CSP (`lib/security/headers.ts`) — `check:security` fails until you do it consciously.
4. Forms: unticked consent checkbox validated on the server, ledger row per consent (phase 2).
5. `pnpm check`.

## Test by hand
- [ ] Footer "Cookie preferences" opens the dialog (says only necessary cookies are used); Esc closes it.
- [ ] `/legal/privacy` ↔ "हिन्दी में पढ़ें" ↔ `/hi/legal/privacy`; draft note visible; placeholders read "[… — to be confirmed]".
- [ ] No network request to any other host (DevTools → Network) on `/`.

Known limits: G-02, G-03, G-10. Texts need a lawyer's review and a Hindi translator's review (owner TODO). History: [CHANGELOG 2026-12-22](../../changes/CHANGELOG.md).

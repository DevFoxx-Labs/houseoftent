# Owner TODO — House of Tent

Only the owner can do these. Never tick one off without the owner's confirmation.

## 2026-12-22 — Before the site goes live for the 2027 Mela

- [ ] **Brand name** — "House of Tent", "House of Tents" or another (also Hindi name)? (PRD Q1)
- [ ] **Business facts** in env (`.env.example`): `SITE_ORG_NAME`, `LEGAL_ORG_ADDRESS`, `LEGAL_CONTACT_EMAIL`, `GRIEVANCE_OFFICER_NAME/EMAIL/PHONE`, `LEGAL_JURISDICTION_CITY`.
- [ ] **Hosting + domain**: `SITE_URL` (https), `LEGAL_HOSTING_PROVIDER`, `LEGAL_HOSTING_REGION`. Staging gets `SITE_NOINDEX=true`.
- [ ] **Enquiry numbers**: `ENQUIRY_WHATSAPP`, `ENQUIRY_PHONE` (+91 mobiles), `ENQUIRY_HOURS`. Ideally a verified WhatsApp Business account.
- [ ] **Inventory**: for each tent/pandal type — units, size, sleeps/seats, exact inclusions, washrooms, what is NOT included. Check every word in `lib/content/stays.ts`, then we set `confirmed: true`.
- [ ] **Prices** (normal / snan day / pandal per day), minimum nights, advance %, cancellation and refund terms — or keep "Price on request".
- [ ] **Real photos** of every tent and pandal (brief: `docs/design/image-prompts.md` §10) + signed releases for any identifiable person.
- [ ] Confirm the **guest customs** and **what to bring** lists on the landing page (`lib/content/home.ts` → `ways`).
- [ ] Confirm the promise "pay only to our business account after written confirmation" — and open that business account.
- [ ] **Lawyer review** of the Privacy Notice, Terms, Cookie Policy and Grievance page (EN), and a translator's review of the Hindi. Then set `status: "final"`.
- [ ] **CA**: GST registration/rate and invoice format for tent and pandal rental.
- [ ] Mela administration **permissions** (plot, fire safety, electricity, sanitation) on file; police/guest-register rules; foreign guests (Form C) — PRD §9.4.
- [ ] **Camp location** for 2027 and the snan-day route for guests (PRD Q6).
- [ ] Decide on **meals / guided snan / katha** extras and who provides them (PRD Q7).
- [ ] Decide whether the **Magh Mela site** links to House of Tent (must be disclosed as our own business) (PRD Q9).
- [ ] Set up the **booking register** spreadsheet (PRD §7.4) with access only for the desk, camp manager and you.
- [ ] Pick a **logo** direction (image-prompts §6), have it drawn as vector, then we run the brand kit.
- [ ] Push the repo to GitHub, protect the main branch, make CI jobs required; MFA on GitHub, hosting and domain accounts.

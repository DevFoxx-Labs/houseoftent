<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules (House of Tent)

- Follow the owner's global rules: DPDP compliance first, Hugeicons free set only, security by design, database safety, engineering workflow, feature flow docs, Core Web Vitals, admin panel design (phase 2).
- Before a task, read `docs/plan/PRD.md`, `docs/design/DESIGN.md`, `changes/CHANGELOG.md` and `docs/known-gaps.md`.
- After a task, add a change log entry, update `docs/features/<feature>.md` and the gaps, and put owner-only items in `docs/owner-todo.md`.
- Same stack and patterns as the sister project `../maaghmela` (Magh Mela site): reuse its patterns before inventing new ones.
- **Never invent business or legal facts.** Prices, sizes, inclusions, numbers, addresses, Mela dates come from the owner (`lib/content/stays.ts`, env) or an official source (`lib/content/season.ts`). Unconfirmed listings stay `confirmed: false`; unknown prices stay `null` ("Price on request").
- **Listing photos must be real** before bookings are taken; AI images keep `illustrative: true` (labelled on the page). Prompts: `docs/design/image-prompts.md`.
- All copy lives in `lib/content/*`; components hold no copy. Money in integer paise.
- Adding personal data, a form, a tracker, an embed or a third-party processor: update `lib/consent/cookie-registry.ts`, the notices in `lib/legal/notices/` (EN + HI, bump `version`), the CSP in `lib/security/headers.ts`, and run `pnpm check`. See `docs/features/legal-and-consent.md`.
- Verify before done: `pnpm typecheck && pnpm lint && pnpm check && pnpm build`, and look at the page at 320 px and 1440 px, light and dark.

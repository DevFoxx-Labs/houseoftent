/**
 * Site-wide facts. Legal / contact details come from server-side env vars and fall back to
 * clearly marked placeholders until the owner supplies the real values (docs/owner-todo.md).
 * Never invent these.
 */
const placeholder = (label: string) => `[${label} — to be confirmed]`;

export const siteConfig = {
  /** Working brand name (owner to confirm, docs/owner-todo.md). */
  name: "House of Tent",
  nameHi: "हाउस ऑफ़ टेंट",
  place: "Magh Mela, Prayagraj",
  tagline: "Live the Magh Mela the way Kalpvasis do",
  description:
    "Stay in a real tent or pandal inside the Magh Mela at Prayagraj and live the simple, devoted rhythm of the Kalpvasis: river at dawn, satsang by day, lamps at dusk.",
  /** Public origin, used to make Open Graph / canonical URLs absolute. Owner sets SITE_URL. */
  url: process.env.SITE_URL || "http://localhost:3000",
  /** Indexing only with an https SITE_URL and without SITE_NOINDEX. */
  indexable: (process.env.SITE_URL ?? "").startsWith("https://") && process.env.SITE_NOINDEX !== "true",
  organisationName: process.env.SITE_ORG_NAME || placeholder("Business name"),
  organisationConfigured: Boolean(process.env.SITE_ORG_NAME),
  copyrightYear: 2026,
} as const;

/**
 * Feature flags fail closed: a feature is on only when its env var is exactly "true".
 * Online booking (PRD phase 2) stays off until the consent ledger and database exist.
 */
export const features = {
  booking: process.env.FEATURE_BOOKING === "true",
} as const;

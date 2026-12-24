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

export type RiverVariant = "css" | "photo" | "3d";

/**
 * River section look (docs/features/river-section.md), build-time:
 * - "css"   — illustrated Sangam at night, gradients only (default; also for any unknown value).
 * - "photo" — the twilight camp photo with live WebGL water reflecting the tents.
 * - "3d"    — a real-time Three.js scene: procedural tents, shadows, mirror river (river-3d.tsx).
 * `RIVER_AUDIO_SRC` optionally points at a real recording in /public/audio (e.g. "/audio/sangam.mp3");
 * unset or invalid = the sound is synthesised in the browser. Allow-listed so env can't inject a URL.
 */
export function riverConfig(env: Record<string, string | undefined> = process.env): {
  variant: RiverVariant;
  audioSrc: string | null;
} {
  const v = env.RIVER_VARIANT?.trim().toLowerCase();
  const variant: RiverVariant = v === "photo" || v === "3d" ? v : "css";
  const src = env.RIVER_AUDIO_SRC?.trim() ?? "";
  const audioSrc = /^\/audio\/[a-z0-9-]{1,60}\.(mp3|m4a|ogg|webm)$/.test(src) ? src : null;
  return { variant, audioSrc };
}

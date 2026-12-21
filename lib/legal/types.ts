/**
 * Legal notice model — one source for the website pages and GET /api/legal (future app).
 * Text supports `{{placeholder}}` (filled from config at render time),
 * `**bold**` and `[label](href)` links (href allow-listed, see inline.ts).
 */
export type Lang = "en" | "hi";

export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  /** Expanded from lib/consent/cookie-registry.ts — the policy and the banner share one list. */
  | { type: "cookieTable" }
  /** Web: a button that opens Cookie preferences. API: rendered as text. */
  | { type: "cookiePreferences"; label: string }
  /** Grievance Officer contact card, filled from config. */
  | { type: "contactCard" };

export type Section = { id: string; heading: string; blocks: Block[] };

export type NoticeBody = { title: string; summary: string; sections: Section[] };

export type Notice = {
  slug: "privacy" | "terms" | "cookies" | "grievance";
  /** Date-based version, e.g. "2026-12-22". Bump on every text change. */
  version: string;
  lastUpdated: string; // ISO yyyy-mm-dd
  /** "draft" shows a visible "awaiting legal review" note on the page. */
  status: "draft" | "final";
  en: NoticeBody;
  hi: NoticeBody;
};

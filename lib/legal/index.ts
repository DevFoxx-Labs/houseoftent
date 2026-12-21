/**
 * Legal notices registry — the single source for /legal pages, /hi/legal pages and /api/legal.
 */
import type { Block, Lang, Notice } from "./types.ts";
import { privacyNotice } from "./notices/privacy.ts";
import { termsOfService } from "./notices/terms.ts";
import { cookiePolicy } from "./notices/cookies.ts";
import { grievanceNotice } from "./notices/grievance.ts";
import { cookieCategories } from "../consent/cookie-registry.ts";
import { isSafeHref } from "./inline.ts";
import { legalBase, noticePath } from "./paths.ts";

export const notices: Notice[] = [privacyNotice, termsOfService, cookiePolicy, grievanceNotice];

export const LANGS: Lang[] = ["en", "hi"];

export function getNotice(slug: string): Notice | undefined {
  return notices.find((n) => n.slug === slug);
}

export { legalBase, noticePath };

/** e.g. "privacy@2026-12-22;terms@2026-12-22;…" — stored with every consent ledger row. */
export function noticeVersionString(): string {
  return notices.map((n) => `${n.slug}@${n.version}`).join(";");
}

const PLACEHOLDER = /\{\{(\w+)\}\}/g;
const RAW_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const fillVars = (text: string, vars: Record<string, string>) =>
  text.replace(PLACEHOLDER, (whole, key: string) => vars[key] ?? whole);

/**
 * Fills `{{key}}` placeholders. Links are resolved first: if the filled href is not safe
 * (e.g. an email that is still a "[… — to be confirmed]" placeholder) the link becomes plain text.
 */
export function fill(text: string, vars: Record<string, string>): string {
  const linked = text.replace(RAW_LINK, (_whole, label: string, href: string) => {
    const l = fillVars(label, vars);
    const h = fillVars(href, vars);
    return isSafeHref(h) ? `[${l}](${h})` : l;
  });
  return fillVars(linked, vars);
}

export type ResolvedBlock =
  | Exclude<Block, { type: "cookieTable" } | { type: "contactCard" }>
  | { type: "contact"; name: string; email: string; phone: string; address: string };

const COOKIE_TABLE_HEAD: Record<Lang, string[]> = {
  en: ["Name", "Category", "Set by", "Purpose", "Lifetime"],
  hi: ["नाम", "श्रेणी", "किसके द्वारा", "उद्देश्य", "अवधि"],
};

function cookieTable(lang: Lang): ResolvedBlock {
  const rows = cookieCategories.flatMap((cat) =>
    cat.items.map((item) => [item.name, cat.label[lang], item.provider[lang], item.purpose[lang], item.lifetime[lang]]),
  );
  return { type: "table", head: COOKIE_TABLE_HEAD[lang], rows };
}

export type ResolvedNotice = {
  slug: Notice["slug"];
  lang: Lang;
  version: string;
  lastUpdated: string;
  status: Notice["status"];
  title: string;
  summary: string;
  sections: { id: string; heading: string; blocks: ResolvedBlock[] }[];
};

/** Fills placeholders and expands generated blocks. `vars` comes from legalVars() (server-only env). */
export function resolveNotice(notice: Notice, lang: Lang, vars: Record<string, string>): ResolvedNotice {
  const v: Record<string, string> = { ...vars, legalBase: legalBase(lang) };
  const body = notice[lang];
  const resolveBlock = (b: Block): ResolvedBlock => {
    switch (b.type) {
      case "p":
        return { type: "p", text: fill(b.text, v) };
      case "ul":
        return { type: "ul", items: b.items.map((t) => fill(t, v)) };
      case "table":
        return { type: "table", head: b.head.map((t) => fill(t, v)), rows: b.rows.map((r) => r.map((t) => fill(t, v))) };
      case "cookieTable":
        return cookieTable(lang);
      case "contactCard":
        return { type: "contact", name: v.grievanceName, email: v.grievanceEmail, phone: v.grievancePhone, address: v.orgAddress };
      case "cookiePreferences":
        return b;
    }
  };
  return {
    slug: notice.slug,
    lang,
    version: notice.version,
    lastUpdated: notice.lastUpdated,
    status: notice.status,
    title: body.title,
    summary: fill(body.summary, v),
    sections: body.sections.map((s) => ({ id: s.id, heading: s.heading, blocks: s.blocks.map(resolveBlock) })),
  };
}

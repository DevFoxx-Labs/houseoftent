/**
 * Tiny, safe inline formatter for notice text: `**bold**` and `[label](href)`.
 * Produces tokens (never HTML), so React escapes everything. Links are allow-listed:
 * internal paths, in-page anchors, mailto: and https:. Anything else, or an href that still
 * contains an unfilled placeholder, is rendered as plain text.
 */
export type InlineToken =
  | { type: "text"; value: string }
  | { type: "bold"; value: string }
  | { type: "link"; label: string; href: string };

const SAFE_HREF = /^(\/(?!\/)|#|mailto:[^\s<>"]+$|https:\/\/)/i;

export function isSafeHref(href: string): boolean {
  // Unfilled placeholders ("[… — to be confirmed]", "{{key}}") and whitespace never become links.
  if (/[[\]{}\s<>"]/.test(href)) return false;
  return SAFE_HREF.test(href);
}

const TOKEN = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseInline(text: string): InlineToken[] {
  const out: InlineToken[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ type: "text", value: text.slice(last, i) });
    if (m[1] !== undefined) out.push({ type: "bold", value: m[1] });
    else if (isSafeHref(m[3])) out.push({ type: "link", label: m[2], href: m[3] });
    else out.push({ type: "text", value: m[2] });
    last = i + m[0].length;
  }
  if (last < text.length) out.push({ type: "text", value: text.slice(last) });
  return out;
}

/** Plain text (for the JSON API's `text` fallback and for metadata). */
export function toPlainText(text: string): string {
  return parseInline(text)
    .map((t) => (t.type === "link" ? t.label : t.value))
    .join("");
}

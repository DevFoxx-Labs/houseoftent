/**
 * Pure consent-state logic (no DOM) so it can be checked without a browser.
 * Stored in the strictly necessary `ht_consent` cookie as compact JSON:
 *   { v: policyVersion, t: ISO time, c: { analytics: false, marketing: false } }
 * Optional purposes are OFF unless the visitor turned them on. Silence = off.
 */
import { activeOptionalCategories, COOKIE_POLICY_VERSION, type CookieCategory } from "./cookie-registry.ts";

export type Choices = Partial<Record<CookieCategory["id"], boolean>>;
export type ConsentState = { v: string; t: string; c: Choices };

const OPTIONAL_IDS = new Set(["analytics", "marketing"]);

export function defaultChoices(categories = activeOptionalCategories): Choices {
  return Object.fromEntries(categories.map((c) => [c.id, false]));
}

export function allChoices(value: boolean, categories = activeOptionalCategories): Choices {
  return Object.fromEntries(categories.map((c) => [c.id, value]));
}

/** Parses the cookie value; anything malformed is treated as "no decision". */
export function parseConsent(raw: string | null | undefined): ConsentState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(decodeURIComponent(raw));
    if (typeof data !== "object" || data === null) return null;
    if (typeof data.v !== "string" || typeof data.t !== "string") return null;
    if (typeof data.c !== "object" || data.c === null || Array.isArray(data.c)) return null;
    const c: Choices = {};
    for (const [k, val] of Object.entries(data.c)) {
      if (OPTIONAL_IDS.has(k) && typeof val === "boolean") c[k as keyof Choices] = val;
    }
    return { v: data.v, t: data.t, c };
  } catch {
    return null;
  }
}

export function serializeConsent(state: ConsentState): string {
  return encodeURIComponent(JSON.stringify(state));
}

export function makeConsent(choices: Choices, now = new Date()): ConsentState {
  return { v: COOKIE_POLICY_VERSION, t: now.toISOString(), c: choices };
}

/**
 * The banner must be shown when optional categories exist and the visitor has not decided
 * for the current policy version, or a category was added since they decided.
 */
export function needsDecision(state: ConsentState | null, categories = activeOptionalCategories): boolean {
  if (categories.length === 0) return false;
  if (!state || state.v !== COOKIE_POLICY_VERSION) return true;
  return categories.some((c) => typeof state.c[c.id] !== "boolean");
}

/** True only for an explicit "yes" under the current policy version. */
export function isGranted(state: ConsentState | null, id: CookieCategory["id"]): boolean {
  if (id === "necessary") return true;
  return Boolean(state && state.v === COOKIE_POLICY_VERSION && state.c[id] === true);
}

/** Categories switched from on to off — their storage must be cleared and scripts unloaded. */
export function withdrawnCategories(before: ConsentState | null, after: Choices): CookieCategory["id"][] {
  if (!before) return [];
  return (Object.keys(before.c) as CookieCategory["id"][]).filter((id) => before.c[id] === true && after[id] !== true);
}

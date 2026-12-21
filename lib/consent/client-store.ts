/**
 * Browser-side consent store (used only from client components).
 * Reads/writes the strictly necessary `ht_consent` cookie and notifies subscribers.
 * Withdrawal takes effect immediately: the category's cookies/storage are deleted and the
 * page reloads so any script that was loaded under consent is gone.
 */
import { CONSENT_COOKIE, CONSENT_LEDGER_READY, cookieCategories, type CookieCategory } from "./cookie-registry.ts";
import {
  makeConsent,
  parseConsent,
  serializeConsent,
  withdrawnCategories,
  type Choices,
  type ConsentState,
} from "./consent.ts";

const MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

let cache: ConsentState | null | undefined;
const listeners = new Set<() => void>();

function readCookie(): ConsentState | null {
  const prefix = `${CONSENT_COOKIE}=`;
  const raw = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(prefix));
  return parseConsent(raw?.slice(prefix.length));
}

export function getConsentSnapshot(): ConsentState | null {
  if (cache === undefined) cache = readCookie();
  return cache;
}

/** Server render: consent is unknown, so nothing optional renders and no banner is in the HTML. */
export function getServerConsentSnapshot(): undefined {
  return undefined;
}

export function subscribeConsent(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function expireCookie(name: string) {
  const parts = location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join(".")}`);
  for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d}`;
}

function clearCategoryStorage(ids: CookieCategory["id"][]) {
  for (const cat of cookieCategories.filter((c) => ids.includes(c.id))) {
    for (const item of cat.items) {
      if (item.kind === "cookie") expireCookie(item.name);
      else if (item.kind === "localStorage") localStorage.removeItem(item.name);
      else sessionStorage.removeItem(item.name);
    }
  }
}

export function saveConsent(choices: Choices): void {
  const before = getConsentSnapshot();
  const state = makeConsent(choices);
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${serializeConsent(state)}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
  cache = state;
  listeners.forEach((l) => l());

  if (CONSENT_LEDGER_READY) {
    // G-02: POST { choices, version, method: "cookie_banner" | "preferences" } to /api/consent
    // (append-only ledger). Not built yet; optional categories cannot be enabled until it is.
  }

  const withdrawn = withdrawnCategories(before, choices);
  if (withdrawn.length > 0) {
    clearCategoryStorage(withdrawn);
    location.reload();
  }
}

/**
 * Legal & consent guards — run with `pnpm check:legal` (Node 24, no extra packages) and in CI.
 * Guards: notices complete and in sync (EN/HI), placeholders known, links safe, optional
 * consent off by default, malformed/outdated consent re-asks, no optional cookie category
 * may be enabled before the server consent ledger exists.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { notices, resolveNotice, fill, LANGS } from "../lib/legal/index.ts";
import { parseInline, isSafeHref } from "../lib/legal/inline.ts";
import { legalVars } from "../lib/legal/config.ts";
import {
  activeOptionalCategories,
  cookieCategories,
  COOKIE_POLICY_VERSION,
  CONSENT_LEDGER_READY,
  type CookieCategory,
} from "../lib/consent/cookie-registry.ts";
import {
  allChoices,
  defaultChoices,
  isGranted,
  makeConsent,
  needsDecision,
  parseConsent,
  serializeConsent,
  withdrawnCategories,
} from "../lib/consent/consent.ts";
import type { Block } from "../lib/legal/types.ts";

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const vars = legalVars();
const knownKeys = new Set([...Object.keys(vars), "legalBase"]);

function blockTexts(b: Block): string[] {
  if (b.type === "p") return [b.text];
  if (b.type === "ul") return b.items;
  if (b.type === "table") return [...b.head, ...b.rows.flat()];
  if (b.type === "cookiePreferences") return [b.label];
  return [];
}

test("every notice has version, date, status and both languages", () => {
  const slugs = notices.map((n) => n.slug);
  assert.deepEqual([...new Set(slugs)].sort(), ["cookies", "grievance", "privacy", "terms"]);
  for (const n of notices) {
    assert.match(n.version, ISO, `${n.slug} version`);
    assert.match(n.lastUpdated, ISO, `${n.slug} lastUpdated`);
    assert.ok(["draft", "final"].includes(n.status));
    for (const lang of LANGS) {
      assert.ok(n[lang].title && n[lang].summary, `${n.slug}/${lang} title+summary`);
      assert.ok(n[lang].sections.length > 0, `${n.slug}/${lang} sections`);
    }
  }
});

test("English and Hindi notices have the same sections and block types", () => {
  for (const n of notices) {
    const shape = (lang: "en" | "hi") => n[lang].sections.map((s) => `${s.id}:${s.blocks.map((b) => b.type).join(",")}`);
    assert.deepEqual(shape("hi"), shape("en"), `${n.slug} EN/HI out of sync`);
  }
});

test("Privacy Notice covers what DPDP s.5 and the Rules 2025 require", () => {
  const privacy = notices.find((n) => n.slug === "privacy")!;
  const ids = privacy.en.sections.map((s) => s.id);
  for (const required of [
    "who-we-are",
    "data-we-process",
    "legal-basis",
    "sharing",
    "transfers",
    "your-rights",
    "withdraw-consent",
    "children",
    "security-breach",
    "grievance-officer",
    "data-protection-board",
    "changes",
  ]) {
    assert.ok(ids.includes(required), `privacy notice is missing "${required}"`);
  }
});

test("every {{placeholder}} is a known config key; links are safe", () => {
  for (const n of notices) {
    for (const lang of LANGS) {
      const texts = [n[lang].summary, ...n[lang].sections.flatMap((s) => s.blocks.flatMap(blockTexts))];
      for (const text of texts) {
        for (const m of text.matchAll(/\{\{(\w+)\}\}/g)) assert.ok(knownKeys.has(m[1]), `${n.slug}/${lang}: unknown {{${m[1]}}}`);
        for (const tok of parseInline(fill(text, { ...vars, legalBase: "/legal" }))) {
          if (tok.type === "link") assert.ok(isSafeHref(tok.href), `${n.slug}/${lang}: unsafe link ${tok.href}`);
        }
      }
    }
  }
});

test("unfilled placeholders never become links", () => {
  assert.equal(isSafeHref("mailto:[Contact email — to be confirmed]"), false);
  assert.equal(isSafeHref("javascript:alert(1)"), false);
  assert.equal(isSafeHref("//evil.example"), false);
  assert.equal(isSafeHref("/legal/privacy"), true);
  assert.equal(fill("[Write to us](mailto:{{x}})", { x: "[Email — to be confirmed]" }), "Write to us");
});

test("resolved notices contain no raw {{…}} and expand generated blocks", () => {
  for (const n of notices) {
    for (const lang of LANGS) {
      const r = resolveNotice(n, lang, vars);
      assert.ok(!JSON.stringify(r).includes("{{"), `${n.slug}/${lang} has an unfilled placeholder`);
      assert.ok(!JSON.stringify(r).includes('"cookieTable"'), `${n.slug}/${lang} cookie table not expanded`);
    }
  }
});

test("cookie registry: every item fully described in both languages", () => {
  assert.match(COOKIE_POLICY_VERSION, ISO);
  const names = new Set<string>();
  for (const cat of cookieCategories) {
    for (const lang of LANGS) assert.ok(cat.label[lang] && cat.description[lang], `${cat.id} label/description ${lang}`);
    for (const item of cat.items) {
      assert.ok(!names.has(item.name), `duplicate storage key ${item.name}`);
      names.add(item.name);
      for (const lang of LANGS) {
        assert.ok(item.purpose[lang] && item.lifetime[lang] && item.provider[lang], `${item.name} ${lang}`);
      }
    }
  }
  assert.ok(cookieCategories.find((c) => c.id === "necessary")?.required);
});

test("no optional tracker before the consent ledger exists (gap G-02)", () => {
  if (!CONSENT_LEDGER_READY) {
    assert.equal(activeOptionalCategories.length, 0, "an optional category has items but the ledger is not built");
  }
});

test("optional consent is OFF by default and silence is never consent", () => {
  const cats: CookieCategory[] = [{ id: "analytics", required: false, label: { en: "A", hi: "A" }, description: { en: "A", hi: "A" }, items: [] }];
  assert.deepEqual(defaultChoices(cats), { analytics: false });
  assert.equal(isGranted(null, "analytics"), false);
  assert.equal(needsDecision(null, cats), true);
  assert.equal(needsDecision(null, []), false);
  const granted = makeConsent(allChoices(true, cats));
  assert.equal(isGranted(granted, "analytics"), true);
  assert.equal(isGranted({ ...granted, v: "1999-01-01" }, "analytics"), false, "old policy version must re-ask");
});

test("malformed consent cookies are ignored, round-trip works", () => {
  for (const bad of ["", "%%%", "null", '{"v":1}', '{"v":"x","t":"y","c":[]}']) {
    assert.equal(parseConsent(encodeURIComponent(bad)), null, bad);
  }
  const s = makeConsent({ analytics: true, necessary: true } as never);
  const back = parseConsent(serializeConsent(s))!;
  assert.deepEqual(back.c, { analytics: true }, "unknown/required keys dropped");
});

test("withdrawal is detected so storage gets cleared", () => {
  const before = makeConsent({ analytics: true, marketing: true });
  assert.deepEqual(withdrawnCategories(before, { analytics: false, marketing: true }), ["analytics"]);
  assert.deepEqual(withdrawnCategories(null, {}), []);
});

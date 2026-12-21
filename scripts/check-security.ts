/**
 * Security guards — run with `pnpm check:security` (Node 24, no extra packages) and in CI.
 * Guards: CSP and security headers on every route; no 'unsafe-eval' or third-party sources in
 * production; no secrets in client bundles' env names; no public write endpoint yet without a
 * rate limiter (phase 1 has none at all).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { contentSecurityPolicy, cspDirectives, securityHeaders } from "../lib/security/headers.ts";

const prod = cspDirectives({ dev: false });

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(p);
  }
  return out;
}

test("production CSP locks everything to our own origin", () => {
  assert.deepEqual(prod["default-src"], ["'self'"]);
  assert.deepEqual(prod["object-src"], ["'none'"]);
  assert.deepEqual(prod["frame-ancestors"], ["'none'"]);
  assert.deepEqual(prod["frame-src"], ["'none'"]);
  assert.deepEqual(prod["base-uri"], ["'self'"]);
  assert.deepEqual(prod["form-action"], ["'self'"]);
  assert.deepEqual(prod["connect-src"], ["'self'"], "a new connect-src host needs cookie registry + notices too");
  assert.ok("upgrade-insecure-requests" in prod);
  assert.ok(!prod["script-src"].includes("'unsafe-eval'"), "no 'unsafe-eval' in production");
});

test("CSP has no wildcard, plain-http or third-party sources", () => {
  for (const [name, values] of Object.entries(prod)) {
    for (const v of values) {
      assert.ok(!v.includes("*"), `${name}: wildcard ${v}`);
      assert.ok(!/^https?:/.test(v), `${name}: host ${v} — third parties need the consent + notice update first`);
    }
  }
  assert.ok(!contentSecurityPolicy({ dev: false }).includes("unsafe-eval"));
});

test("every security header is present", () => {
  const keys = securityHeaders({ dev: false }).map((h) => h.key);
  for (const k of [
    "Content-Security-Policy",
    "X-Content-Type-Options",
    "Referrer-Policy",
    "X-Frame-Options",
    "Permissions-Policy",
    "Strict-Transport-Security",
    "Cross-Origin-Opener-Policy",
  ]) {
    assert.ok(keys.includes(k), `missing ${k}`);
  }
});

test("no NEXT_PUBLIC_ env vars (secrets never reach the browser bundle)", () => {
  for (const file of [...walk("app"), ...walk("lib"), ...walk("components")]) {
    assert.ok(!readFileSync(file, "utf8").includes("NEXT_PUBLIC_"), `${file} uses NEXT_PUBLIC_`);
  }
});

test("phase 1 has no write endpoints (no POST/PUT/PATCH/DELETE route handlers)", () => {
  for (const file of walk("app").filter((f) => /route\.ts$/.test(f))) {
    const src = readFileSync(file, "utf8");
    assert.ok(
      !/export\s+(async\s+)?function\s+(POST|PUT|PATCH|DELETE)\b/.test(src),
      `${file} adds a write endpoint: it needs validation, rate limiting and a test before this guard is relaxed`,
    );
  }
});

test("external links open safely", () => {
  for (const file of walk("components")) {
    const src = readFileSync(file, "utf8");
    if (src.includes('target="_blank"') || src.includes("target: \"_blank\"")) {
      assert.ok(src.includes("noopener noreferrer"), `${file}: target=_blank without rel="noopener noreferrer"`);
    }
  }
});

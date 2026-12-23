/**
 * Content guards — run with `pnpm check:content` (Node 24, no extra packages) and in CI.
 * Guards: listing data well-formed (money in integer paise, known photo slots), season dates
 * only with an official source, enquiry numbers validated, every photo slot documented in the
 * image-prompt doc.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stays, formatPrice, capacityLabel } from "../lib/content/stays.ts";
import { season } from "../lib/content/season.ts";
import { enquiryContact, whatsappHref, telHref } from "../lib/contact.ts";

const ISO = /^\d{4}-\d{2}-\d{2}$/;
// photos.ts imports only a type from next/image, so read the slot ids from source text.
const photosSrc = readFileSync("lib/content/photos.ts", "utf8");
const photoKeys = [...photosSrc.matchAll(/^\s{2}(\w+): slot\(\s*"(HT-[A-Z0-9m]+)"/gm)].map((m) => ({ key: m[1], id: m[2] }));

test("listings: unique slugs, short includes, real money or null", () => {
  const slugs = new Set<string>();
  for (const s of stays) {
    assert.match(s.slug, /^[a-z0-9-]+$/, s.slug);
    assert.ok(!slugs.has(s.slug), `duplicate slug ${s.slug}`);
    slugs.add(s.slug);
    assert.ok(["tent", "pandal"].includes(s.kind));
    assert.ok(s.includes.length >= 1 && s.includes.length <= 5, `${s.slug}: 1–5 includes`);
    if (s.pricePerNightPaise !== null) {
      assert.ok(Number.isInteger(s.pricePerNightPaise) && s.pricePerNightPaise > 0, `${s.slug}: price must be integer paise`);
    }
    if (s.sleeps) assert.ok(s.sleeps.min >= 1 && s.sleeps.max >= s.sleeps.min, `${s.slug}: sleeps range`);
    assert.ok(photoKeys.some((p) => p.key === s.photo), `${s.slug}: unknown photo slot ${s.photo}`);
  }
  assert.ok(stays.some((s) => s.kind === "tent") && stays.some((s) => s.kind === "pandal"));
});

test("price and capacity labels never invent numbers", () => {
  assert.equal(formatPrice(null), null);
  assert.equal(formatPrice(250000), "₹2,500");
  assert.equal(capacityLabel({ ...stays[0], sleeps: null }), null);
});

test("season dates come with an official https source, or stay null", () => {
  assert.ok(Number.isInteger(season.year) && season.year >= 2027);
  for (const d of [season.startDate, season.endDate]) if (d !== null) assert.match(d, ISO);
  if (season.startDate || season.endDate) {
    assert.ok(season.sourceNotice && season.sourceUrl?.startsWith("https://"), "dates need the official notice + https link");
    assert.ok(season.startDate && season.endDate && season.startDate < season.endDate);
  }
});

test("enquiry numbers: only +91 mobiles become links; hours are plain text", () => {
  assert.deepEqual(enquiryContact({}), { phone: null, whatsapp: null, hours: null });
  const ok = enquiryContact({ ENQUIRY_PHONE: "+91 98765 43210", ENQUIRY_WHATSAPP: "+919876543210", ENQUIRY_HOURS: "7 am – 9 pm" });
  assert.equal(ok.phone, "+919876543210");
  assert.equal(ok.whatsapp, "+919876543210");
  assert.equal(ok.hours, "7 am – 9 pm");
  for (const bad of ["9876543210", "+1 2025550123", "+91 12345 67890", "+9198765432101", "tel:+919876543210"]) {
    assert.equal(enquiryContact({ ENQUIRY_PHONE: bad }).phone, null, bad);
  }
  assert.equal(enquiryContact({ ENQUIRY_HOURS: "<script>" }).hours, null);
  assert.equal(telHref("+919876543210"), "tel:+919876543210");
  const wa = whatsappHref("+919876543210", "Namaste & hello");
  assert.ok(wa.startsWith("https://wa.me/919876543210?text="));
  assert.ok(!wa.includes("&hello"), "message is URL-encoded");
});

test("every photo slot has a prompt in docs/design/image-prompts.md", () => {
  const doc = readFileSync("docs/design/image-prompts.md", "utf8");
  assert.ok(photoKeys.length >= 10, "photo slots parsed");
  for (const { id } of photoKeys) assert.ok(doc.includes(`#### ${id} `), `no prompt for ${id} in image-prompts.md`);
});

// Brand assets (docs/brand/BRAND.md): every file lib/brand.ts points at exists at the stated size,
// and the manifest icons exist. PNG size is read from the IHDR header (no extra packages).
import { existsSync } from "node:fs";
import { brand } from "../lib/brand.ts";

function pngSize(file: string): { width: number; height: number } {
  const b = readFileSync(file);
  assert.equal(b.toString("ascii", 1, 4), "PNG", `${file} is not a PNG`);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

test("brand: logo files exist at the sizes in lib/brand.ts", () => {
  for (const asset of [brand.logo, brand.logoMonoDark, brand.mark, brand.organizationLogo, brand.ogDefault]) {
    const size = pngSize(`public${asset.src}`);
    assert.deepEqual(size, { width: asset.width, height: asset.height }, asset.src);
  }
  for (const src of Object.values(brand.backdrop)) assert.ok(existsSync(`public${src}`), src);
  const manifestSrc = readFileSync("app/manifest.ts", "utf8");
  const icons = [...manifestSrc.matchAll(/src: "(\/brand\/icons\/[^"]+)", sizes: "(\d+)x(\d+)"/g)];
  assert.ok(icons.length >= 4, "manifest lists the brand icons");
  for (const [, src, w, h] of icons) assert.deepEqual(pngSize(`public${src}`), { width: +w, height: +h }, src);
  for (const f of ["app/favicon.ico", "app/icon.png", "app/apple-icon.png", "app/opengraph-image.jpg", "app/twitter-image.jpg"]) {
    assert.ok(existsSync(f), f);
  }
});

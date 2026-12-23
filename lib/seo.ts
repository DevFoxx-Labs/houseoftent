/**
 * Page metadata + structured data helpers. Indexing is on only with an https SITE_URL and
 * without SITE_NOINDEX (staging/preview never get indexed).
 */
import type { Metadata } from "next";
import { siteConfig } from "./site-config.ts";
import { stays } from "./content/stays.ts";
import { brand } from "./brand.ts";

export function robotsMetadata(): Metadata["robots"] {
  return siteConfig.indexable ? { index: true, follow: true } : { index: false, follow: false };
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  alternates,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  alternates?: Record<string, string>;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(alternates ? { languages: alternates } : {}) },
    openGraph: { title, description, url: path, type: "website", siteName: siteConfig.name, locale: "en_IN" },
    robots: robotsMetadata(),
  };
}

/**
 * schema.org LodgingBusiness for the landing page. Published only once the owner has set the
 * business name (never a placeholder), and without prices or addresses we don't have.
 */
export function lodgingJsonLd(): Record<string, unknown> | null {
  if (!siteConfig.organisationConfigured) return null;
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.name,
    legalName: siteConfig.organisationName,
    url: siteConfig.url,
    logo: new URL(brand.organizationLogo.src, siteConfig.url).href,
    image: new URL(brand.ogDefault.src, siteConfig.url).href,
    description: siteConfig.description,
    areaServed: "Magh Mela, Prayagraj, Uttar Pradesh, India",
    makesOffer: stays.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Accommodation", name: s.name, description: s.tagline },
    })),
  };
}

/** JSON for a <script type="application/ld+json">, with `<` escaped so it can't close the tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

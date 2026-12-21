import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/** Staging / preview / no https SITE_URL: disallow everything (lib/site-config.ts `indexable`). */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}

import type { MetadataRoute } from "next";
import { notices } from "@/lib/legal";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${siteConfig.url}${p}`;
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/legal"), changeFrequency: "yearly", priority: 0.2 },
    ...notices.flatMap((n) => [
      { url: url(`/legal/${n.slug}`), lastModified: n.lastUpdated, changeFrequency: "yearly" as const, priority: 0.2 },
      { url: url(`/hi/legal/${n.slug}`), lastModified: n.lastUpdated, changeFrequency: "yearly" as const, priority: 0.1 },
    ]),
  ];
}

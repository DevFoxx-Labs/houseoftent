import type { NextConfig } from "next";
import { securityHeaders as buildSecurityHeaders } from "./lib/security/headers";

/** Security headers incl. CSP (lib/security/headers.ts; tested by `pnpm check:security`). */
const securityHeaders = buildSecurityHeaders({ dev: process.env.NODE_ENV === "development" });

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 = default; 60 only for photos under a dark scrim (closing banner).
    qualities: [60, 75],
    // Top size = the widest web master (assets/photos/HT-L01 and HT-L04, 1672 px).
    // No widths above it: they would only repeat the same bytes in every srcset (web-performance rule).
    deviceSizes: [640, 828, 1080, 1280, 1672],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // JSON API is for the apps, not search results.
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

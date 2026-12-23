/**
 * Brand assets (docs/brand/BRAND.md). Files are generated from the owner's logo by the
 * brand-identity kit (public/brand/brand.json lists every file); sizes here match that file and
 * are guarded by `pnpm check:content`. Never hand-edit the PNGs — re-run the kit.
 */
export const brand = {
  /** Logo colours, taken from the artwork. Not the site's UI tokens (DESIGN.md §3.2). */
  colors: { maroon: "#450409", gold: "#F9C764", amber: "#E8962C", cream: "#FAE7B2" },
  /** Full lockup (tent + name + logo line), gold. Only on dark backgrounds (maroon, brand-deep, night). */
  logo: { src: "/brand/logo/house-of-tent-logo.png", width: 1155, height: 636 },
  /** Lockup for light backgrounds that need a one-colour logo (print, documents). */
  logoMonoDark: { src: "/brand/logo/house-of-tent-logo-mono-dark.png", width: 1155, height: 636 },
  /** Tent symbol alone, gold. */
  mark: { src: "/brand/mark/house-of-tent-mark.png", width: 1648, height: 878 },
  /** Schema.org Organization.logo (square). */
  organizationLogo: { src: "/brand/seo/organization-logo-512.png", width: 512, height: 512 },
  /** Stable Open Graph fallback (JSON-LD image). The page card itself is app/opengraph-image.jpg. */
  ogDefault: { src: "/brand/social/og-default-1200x630.png", width: 1200, height: 630 },
  /** Maroon "velvet" backdrops from the logo artwork (logo removed), for slides, reels, print. */
  backdrop: {
    plain: "/brand/backdrop/house-of-tent-backdrop-plain-landscape-1920x1080.webp",
    withLogo: "/brand/backdrop/house-of-tent-backdrop-logo-landscape-1920x1080.webp",
  },
} as const;

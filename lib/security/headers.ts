/**
 * Security headers for every response (next.config.ts), kept here so `pnpm check:security`
 * can test them without loading Next.
 *
 * CSP choice (same as the Magh Mela site): a **static** policy, not a per-request nonce.
 * Next 16 can only add nonces to dynamically rendered pages, and that would make every page
 * server-rendered per request (no static shell, no CDN caching). So scripts still allow
 * `'unsafe-inline'` (Next's inline RSC payload needs it without a nonce); everything else is
 * locked to our own origin. Removing `'unsafe-inline'` is gap G-05.
 *
 * Adding a third party (analytics, embed, font, map tiles, payment gateway) means adding its
 * host here **and** to the cookie registry and notices — see docs/features/legal-and-consent.md.
 */

export type Header = { key: string; value: string };

export type CspOptions = { dev: boolean };

export function cspDirectives({ dev }: CspOptions): Record<string, string[]> {
  return {
    "default-src": ["'self'"],
    // 'unsafe-eval' only in development (React's dev tooling); never in production.
    "script-src": ["'self'", "'unsafe-inline'", ...(dev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "font-src": ["'self'"],
    "connect-src": ["'self'"],
    "worker-src": ["'self'"],
    "manifest-src": ["'self'"],
    "media-src": ["'self'"],
    "frame-src": ["'none'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
    // Not in development: it would try to load http://localhost assets over https.
    ...(dev ? {} : { "upgrade-insecure-requests": [] }),
  };
}

export function contentSecurityPolicy(options: CspOptions): string {
  return Object.entries(cspDirectives(options))
    .map(([name, values]) => [name, ...values].join(" "))
    .join("; ");
}

export function securityHeaders(options: CspOptions): Header[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(options) },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
}

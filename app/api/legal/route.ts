import { notices, noticePath, noticeVersionString } from "@/lib/legal";

/**
 * GET /api/legal — index of legal notices for the website and the future app (same source).
 * Static: prerendered at build, no personal data, no input.
 */
export function GET() {
  return Response.json({
    versions: noticeVersionString(),
    notices: notices.map((n) => ({
      slug: n.slug,
      version: n.version,
      lastUpdated: n.lastUpdated,
      status: n.status,
      title: { en: n.en.title, hi: n.hi.title },
      url: { en: noticePath(n.slug, "en"), hi: noticePath(n.slug, "hi") },
      api: `/api/legal/${n.slug}`,
    })),
  });
}

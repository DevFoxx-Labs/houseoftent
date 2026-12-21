import { getNotice, notices, resolveNotice } from "@/lib/legal";
import { legalVars } from "@/lib/legal/config";

export function generateStaticParams() {
  return notices.map((n) => ({ slug: n.slug }));
}

/**
 * GET /api/legal/{slug} — one notice in English and Hindi, placeholders filled, generated
 * blocks (cookie table, contact card) expanded. Text uses **bold** and [label](href) markup.
 */
export async function GET(_req: Request, ctx: RouteContext<"/api/legal/[slug]">) {
  const { slug } = await ctx.params;
  const notice = getNotice(slug);
  if (!notice) return Response.json({ error: "not_found" }, { status: 404 });
  const vars = legalVars();
  return Response.json({ en: resolveNotice(notice, "en", vars), hi: resolveNotice(notice, "hi", vars) });
}

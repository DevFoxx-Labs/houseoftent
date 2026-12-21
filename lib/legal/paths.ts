/** URL helpers for legal pages. Kept separate so client components don't bundle the notice texts. */
import type { Lang } from "./types.ts";

export function legalBase(lang: Lang): string {
  return lang === "hi" ? "/hi/legal" : "/legal";
}

export function noticePath(slug: string, lang: Lang): string {
  return `${legalBase(lang)}/${slug}`;
}

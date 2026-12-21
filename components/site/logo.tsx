import Link from "next/link";
import { TentIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/lib/site-config";

/**
 * Temporary text wordmark until the owner's logo exists (docs/owner-todo.md; prompts in
 * docs/design/image-prompts.md §6). When the logo arrives, run the brand-identity kit and
 * swap this for the generated lockup (colour on light, reverse on dark), as on the Magh Mela site.
 */
export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={`${siteConfig.name} — home`}>
      <span
        className={`grid size-9 place-items-center rounded-lg ${inverse ? "bg-white/10 text-accent" : "bg-brand text-brand-ink"}`}
      >
        <Icon icon={TentIcon} size={22} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.25rem] font-bold ${inverse ? "text-white" : "text-ink"}`}>
          {siteConfig.name}
        </span>
        <span className={`mt-1 text-[0.625rem] font-semibold tracking-[0.2em] uppercase ${inverse ? "text-brand-ink/80" : "text-accent-text"}`}>
          Magh Mela · Prayagraj
        </span>
      </span>
    </Link>
  );
}

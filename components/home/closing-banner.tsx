import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/ui/split-words";
import { closing, photos } from "@/lib/content/home";

/** Full-bleed closing banner (DESIGN.md §4.12). Styled like an h1, marked up as h2. */
export function ClosingBanner() {
  const slot = photos[closing.photo];
  return (
    <section aria-labelledby="closing-title" className="defer-render relative isolate overflow-hidden bg-night text-white">
      {/* Taller than the banner so the photo can move slower than the page (app/motion.css). */}
      <div className="ht-banner-img absolute inset-x-0 -top-[12%] -bottom-[12%] -z-10">
        {/* The light canvas placeholder is dimmed so white text keeps its contrast until the photo exists. */}
        <Photo slot={slot} sizes="100vw" quality={60} decorative className={slot.src ? "" : "opacity-30"} />
      </div>
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[rgb(20_12_6/0.55)]" />
      <div className="container-camp flex min-h-64 flex-col items-center justify-center py-16 text-center md:min-h-80">
        <h2
          id="closing-title"
          className="ht-scale-in max-w-4xl font-serif text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.02] font-bold text-balance"
        >
          <SplitWords text={closing.title} />
        </h2>
        <p className="ht-rise mt-4 max-w-xl text-[1.0625rem] text-white/90" style={{ "--i": 3 } as CSSProperties}>
          {closing.body}
        </p>
        <ButtonLink href={closing.cta.href} variant="ghost-inverse" className="ht-rise mt-7" style={{ "--i": 4 } as CSSProperties}>
          {closing.cta.label}
        </ButtonLink>
      </div>
    </section>
  );
}

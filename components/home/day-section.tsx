import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/ui/split-words";
import { day, photos, SECTION_IDS } from "@/lib/content/home";

/** Full-bleed when pinned; a 1/2/3-column card grid when motion is reduced (static layout). */
const DAY_SIZES =
  "(prefers-reduced-motion: reduce) and (min-width: 1280px) 30vw, (prefers-reduced-motion: reduce) and (min-width: 768px) 48vw, 100vw";

/**
 * "A day here" (DESIGN.md §4.6) — a pinned scroll story from the first dip before dawn to the
 * quiet camp at night, ported from the Magh Mela site's "A day at the Mela".
 *
 * Server component, no JavaScript. With scroll-driven animation support (and no reduced-motion
 * preference) the stage sticks to the screen while five full-bleed moments cross-fade and a
 * dawn-to-dusk line crosses the bottom (app/motion.css, `ht-day-*`). Otherwise the same markup is
 * a plain grid of photo cards. Photos are decorative: each caption says what the moment is.
 */
export function DaySection() {
  const total = String(day.moments.length).padStart(2, "0");
  return (
    <section
      id={SECTION_IDS.day}
      aria-labelledby="day-title"
      style={{ "--jhalar": "var(--night)" } as CSSProperties}
      className="ht-jhalar relative scroll-mt-16 bg-night text-white"
    >
      <div className="container-camp pt-14 pb-8 md:pt-20 md:pb-10">
        <p className="ht-rise eyebrow flex items-center gap-3 text-accent">
          <span>{day.eyebrow}</span>
          <span aria-hidden="true" className="ht-rule h-px w-10 bg-current" />
        </p>
        <h2
          id="day-title"
          className="mt-3 max-w-2xl font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-balance"
        >
          <SplitWords text={day.title} />
        </h2>
        <p className="ht-rise mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-white/85">{day.body}</p>
        <p className="mt-2 text-xs text-white/60">{day.imageNote}</p>
      </div>

      <div className="ht-day-pin">
        <div className="ht-day-stage">
          <ol className="ht-day-list">
            {day.moments.map((m, i) => (
              <li key={m.time} className="ht-day-moment" style={{ "--n": i } as CSSProperties}>
                <div className="ht-day-media bg-night">
                  <div className="ht-day-zoom">
                    <Photo slot={photos[m.photo]} sizes={DAY_SIZES} decorative />
                  </div>
                </div>
                <div className="ht-day-cap">
                  <p className="eyebrow flex items-center gap-3 text-accent">
                    <span aria-hidden="true" className="tabular-nums text-white/70" dir="ltr">
                      {String(i + 1).padStart(2, "0")} / {total}
                    </span>
                    <Icon icon={m.icon} size={18} />
                    <span>{m.time}</span>
                  </p>
                  <h3 className="mt-2 font-serif text-[clamp(1.5rem,3.2vw,2.5rem)] leading-tight font-bold text-balance">
                    {m.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-white/90 md:text-[1.0625rem]">
                    {m.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <span aria-hidden="true" className="ht-day-track">
            <span className="ht-day-sun" />
          </span>
        </div>
      </div>
    </section>
  );
}

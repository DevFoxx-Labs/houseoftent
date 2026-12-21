import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/ui/split-words";
import { day, photos, SECTION_IDS } from "@/lib/content/home";

/**
 * "A day here" (DESIGN.md §4.6): five moments from before dawn to night on a night-blue band.
 * Phones: a vertical timeline with a line that draws down as you read. Desktop: five columns.
 * Photos are decorative (the caption describes the scene).
 */
export function DaySection() {
  return (
    <section
      id={SECTION_IDS.day}
      aria-labelledby="day-title"
      className="defer-render scroll-mt-20 bg-night py-14 text-white md:py-20"
    >
      <div className="container-camp">
        <div className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-accent">
            <span>{day.eyebrow}</span>
            <span aria-hidden="true" className="ht-rule h-px w-10 bg-current" />
          </p>
          <h2 id="day-title" className="mt-3 font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-balance">
            <SplitWords text={day.title} />
          </h2>
          <p className="mt-4 text-[1rem] leading-relaxed text-white/80">{day.body}</p>
        </div>

        <ol className="relative mt-10 grid gap-8 lg:grid-cols-5 lg:gap-5">
          {/* Timeline line (phones/tablets). */}
          <span aria-hidden="true" className="ht-line absolute start-[1.1875rem] top-2 bottom-2 w-px bg-white/25 lg:hidden" />
          {day.moments.map((m, i) => (
            <li key={m.time} style={{ "--i": i } as CSSProperties} className="ht-rise relative ps-14 lg:ps-0">
              <span className="absolute start-0 top-0 grid size-10 place-items-center rounded-full border border-white/25 bg-night text-accent lg:static lg:mb-4">
                <Icon icon={m.icon} size={20} />
              </span>
              <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl lg:aspect-[4/5]">
                <span className="ht-img-parallax absolute inset-0">
                  <Photo slot={photos[m.photo]} sizes="(min-width: 1024px) 18vw, 90vw" decorative />
                </span>
              </div>
              <p className="eyebrow text-accent">{m.time}</p>
              <h3 className="mt-1.5 font-serif text-[1.375rem] leading-tight font-bold">{m.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/80">{m.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

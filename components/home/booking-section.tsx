import type { CSSProperties } from "react";
import { CheckmarkCircle02Icon, Shield01Icon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { IllustrativeTag, Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/ui/split-words";
import { booking, photos, SECTION_IDS } from "@/lib/content/home";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * How to book (DESIGN.md §4.7): a four-step timeline whose line draws itself as you scroll
 * (horizontal from 1024 px, vertical on phones), step badges that pop in, then the anti-fraud
 * advice as a split card with a still-life photo.
 */
export function BookingSection() {
  const safety = booking.safety;
  const still = photos[safety.photo];
  return (
    <section id={SECTION_IDS.booking} aria-labelledby="booking-title" className="defer-render container-camp scroll-mt-20 py-16 md:py-24">
      <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow rule>{booking.eyebrow}</Eyebrow>
          <h2 id="booking-title" className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-bold text-ink">
            <SplitWords text={booking.title} />
          </h2>
        </div>
        <p className="ht-rise text-[1rem] leading-relaxed text-ink-muted lg:col-span-5">{booking.body}</p>
      </div>

      <ol className="relative mt-12 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-6">
        {/* Timeline line: draws itself as it scrolls into view. */}
        <span
          aria-hidden="true"
          className="ht-draw-x absolute start-[12.5%] end-[12.5%] top-7 hidden h-0.5 bg-[linear-gradient(90deg,var(--accent),var(--brand))] lg:block"
        />
        <span
          aria-hidden="true"
          className="ht-draw-y absolute start-7 top-7 bottom-7 w-0.5 bg-[linear-gradient(180deg,var(--accent),var(--brand))] lg:hidden"
        />
        {booking.steps.map((s, i) => (
          <li key={s.title} style={{ "--i": i } as CSSProperties} className="ht-rise relative ps-20 lg:ps-0 lg:text-center">
            <span className="ht-pop absolute start-0 top-0 grid size-14 place-items-center rounded-full bg-paper-raised text-accent-icon shadow-[0_10px_24px_-12px_rgb(42_26_16/0.5)] ring-2 ring-accent-icon lg:relative lg:mx-auto">
              <Icon icon={s.icon} size={26} />
            </span>
            <p className="eyebrow pt-1 text-accent-text lg:mt-6 lg:pt-0">
              {booking.stepLabel} {pad(i + 1)}
            </p>
            <h3 className="mt-2 font-serif text-[1.5rem] leading-tight font-bold text-ink">{s.title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted lg:mx-auto lg:max-w-[16rem]">{s.body}</p>
          </li>
        ))}
      </ol>

      <aside
        aria-labelledby="safety-title"
        className="ht-tilt mt-14 grid overflow-hidden rounded-3xl border border-line bg-sand shadow-[0_24px_60px_-34px_rgb(42_26_16/0.55)] md:mt-20 md:grid-cols-5"
      >
        <div className="relative aspect-[16/10] overflow-hidden md:col-span-2 md:aspect-auto md:min-h-80">
          <span className="ht-img-parallax absolute inset-0">
            <Photo slot={still} sizes="(min-width: 768px) 40vw, 100vw" />
          </span>
          <IllustrativeTag slot={still} />
        </div>
        <div className="p-6 md:col-span-3 md:p-10">
          <p className="eyebrow flex items-center gap-2 text-accent-text">
            <Icon icon={Shield01Icon} size={18} className="text-accent-icon" />
            {safety.eyebrow}
          </p>
          <h3 id="safety-title" className="mt-3 font-serif text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight font-bold text-ink">
            {safety.title}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {safety.rules.map((r) => (
              <li key={r} className="flex items-center gap-1.5 rounded-full bg-paper-raised px-3 py-1.5 text-sm font-medium text-ink ring-1 ring-line">
                <Icon icon={CheckmarkCircle02Icon} size={16} className="text-accent-icon" />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">
            <InlineText text={safety.body} />
          </p>
        </div>
      </aside>
    </section>
  );
}

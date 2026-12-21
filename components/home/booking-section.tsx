import type { CSSProperties } from "react";
import { Shield01Icon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { SplitWords } from "@/components/ui/split-words";
import { booking, SECTION_IDS } from "@/lib/content/home";

/** How booking works + anti-fraud advice (DESIGN.md §4.7). */
export function BookingSection() {
  return (
    <section id={SECTION_IDS.booking} aria-labelledby="booking-title" className="defer-render container-camp scroll-mt-20 py-14 md:py-20">
      <Eyebrow rule>{booking.eyebrow}</Eyebrow>
      <h2 id="booking-title" className="mt-3 font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-ink">
        <SplitWords text={booking.title} />
      </h2>

      <ol className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {booking.steps.map((s, i) => (
          <li
            key={s.title}
            style={{ "--i": i } as CSSProperties}
            className="ht-rise relative rounded-xl border border-line bg-paper-raised p-6"
          >
            <span aria-hidden="true" className="absolute end-5 top-4 font-serif text-[2.5rem] leading-none font-bold text-line">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="ht-icon-hop inline-block text-accent-icon">
              <Icon icon={s.icon} size={30} />
            </span>
            <h3 className="mt-3 font-serif text-[1.375rem] font-bold text-ink">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{s.body}</p>
          </li>
        ))}
      </ol>

      <aside
        aria-labelledby="safety-title"
        className="ht-rise mt-8 flex gap-4 rounded-xl border border-accent-icon/40 bg-sand p-5 md:p-6"
      >
        <Icon icon={Shield01Icon} size={28} className="mt-0.5 shrink-0 text-accent-icon" />
        <div>
          <h3 id="safety-title" className="font-serif text-xl font-bold text-ink">
            {booking.safety.title}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-muted">
            <InlineText text={booking.safety.body} />
          </p>
        </div>
      </aside>
    </section>
  );
}

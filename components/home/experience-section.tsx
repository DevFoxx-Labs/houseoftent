import type { CSSProperties } from "react";
import { CheckmarkCircle02Icon, Moon02Icon, TentIcon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { IllustrativeTag, Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/ui/split-words";
import { experience, photos, SECTION_IDS } from "@/lib/content/home";

/**
 * "Not a hotel" (DESIGN.md §4.4). Text left; right, a layered collage: the tent photo at the back
 * and the river photo in front move at different speeds while scrolling (depth), a round badge
 * whose dotted ring turns with the scroll, and a glass chip with the Kalpvas month.
 */
export function ExperienceSection() {
  const [tent, river] = experience.photos.map((k) => photos[k]);
  return (
    <section id={SECTION_IDS.experience} aria-labelledby="experience-title" className="relative scroll-mt-20 overflow-hidden">
      {/* Soft sun glow behind the collage. */}
      <span
        aria-hidden="true"
        className="absolute end-[-10%] top-[10%] -z-10 size-[36rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_65%)]"
      />
      <div className="container-camp grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <Eyebrow rule>{experience.eyebrow}</Eyebrow>
          <h2
            id="experience-title"
            className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-bold text-balance text-ink"
          >
            <SplitWords text={experience.title} />
          </h2>
          <div className="mt-6 space-y-4 text-[1rem] leading-relaxed text-ink-muted md:text-[1.0625rem]">
            {experience.paragraphs.map((p, i) => (
              <p key={i} className="ht-rise">
                <InlineText text={p} />
              </p>
            ))}
          </div>
          <ul className="mt-7 grid gap-3">
            {experience.points.map((pt, i) => (
              <li
                key={pt}
                style={{ "--i": i } as CSSProperties}
                className="ht-rise flex items-center gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3 text-[0.9375rem] text-ink shadow-[0_6px_18px_-14px_rgb(42_26_16/0.4)]"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-icon">
                  <Icon icon={CheckmarkCircle02Icon} size={18} />
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </div>

        {/* Collage */}
        <div className="relative mx-auto aspect-[5/6] w-full max-w-[34rem] lg:col-span-6">
          <figure className="ht-depth-slow absolute end-0 top-0 aspect-[4/5] w-[74%] overflow-hidden rounded-3xl shadow-[0_24px_60px_-28px_rgb(42_26_16/0.6)]">
            <Photo slot={tent} sizes="(min-width: 1024px) 28vw, 70vw" />
            <IllustrativeTag slot={tent} />
          </figure>
          <figure className="ht-depth-fast absolute start-0 bottom-0 aspect-[3/4] w-[46%] overflow-hidden rounded-3xl shadow-[0_24px_60px_-24px_rgb(42_26_16/0.7)] ring-8 ring-paper">
            <Photo slot={river} sizes="(min-width: 1024px) 18vw, 44vw" />
          </figure>

          {/* Badge with a dotted ring that turns with the scroll. */}
          <div className="absolute start-[6%] top-[6%] grid size-28 place-items-center rounded-full bg-brand text-brand-ink shadow-[0_16px_36px_-16px_rgb(92_36_15/0.8)] md:size-32">
            <span aria-hidden="true" className="ht-ring ht-spin" />
            <Icon icon={TentIcon} size={20} className="absolute top-5 text-accent md:top-6" />
            <p className="mt-5 text-center text-[0.6875rem] leading-tight font-semibold tracking-[0.12em] uppercase md:text-xs">
              {experience.badge.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Glass chip: the Kalpvas month. */}
          <div className="ht-depth-fast absolute end-[2%] -bottom-[4%] flex sm:bottom-[14%] items-center gap-3 rounded-2xl bg-paper-raised/85 px-4 py-3 shadow-[0_16px_40px_-20px_rgb(42_26_16/0.55)] ring-1 ring-line backdrop-blur-md">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-night text-accent">
              <Icon icon={Moon02Icon} size={20} />
            </span>
            <span>
              <span className="eyebrow block text-[0.625rem] text-accent-text">{experience.monthChip.label}</span>
              <span className="mt-0.5 block font-serif text-sm font-bold text-ink md:text-base">{experience.monthChip.value}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

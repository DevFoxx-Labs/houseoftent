import type { CSSProperties } from "react";
import { Backpack01Icon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SplitWords } from "@/components/ui/split-words";
import { ways } from "@/lib/content/home";
import { canvasPattern } from "@/lib/content/photos";

/**
 * Camp customs + what to bring (DESIGN.md §4.8) as a bento grid: the intro and four custom cards
 * on the left, a tall "What to bring" card on deep geru with the canvas-stripe texture on the right.
 */
export function WaysSection() {
  const pattern = { "--pattern": `url(${canvasPattern.src})` } as CSSProperties;
  return (
    <section aria-labelledby="ways-title" style={pattern} className="defer-render relative isolate overflow-hidden bg-sand/60 py-16 md:py-24">
      <span aria-hidden="true" className="ht-pattern -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_60%)]" />
      <div className="container-camp grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Eyebrow rule>{ways.eyebrow}</Eyebrow>
          <h2 id="ways-title" className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-bold text-ink">
            <SplitWords text={ways.title} />
          </h2>
          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-muted md:text-[1.0625rem]">{ways.body}</p>
        </div>

        <div className="ht-tilt relative isolate overflow-hidden rounded-3xl bg-brand-deep p-7 text-brand-ink shadow-[0_30px_60px_-34px_rgb(92_36_15/0.9)] md:p-9 lg:col-start-3 lg:row-span-2 lg:row-start-1">
          <span aria-hidden="true" className="ht-pattern -z-10 !opacity-[0.12]" />
          <span
            aria-hidden="true"
            className="ht-glow absolute -end-20 -top-20 -z-10 size-64 rounded-full bg-[radial-gradient(circle,rgb(240_160_67/0.5),transparent_65%)]"
          />
          <span className="ht-pop grid size-14 place-items-center rounded-2xl bg-white/10 text-accent ring-1 ring-white/20">
            <Icon icon={Backpack01Icon} size={28} />
          </span>
          <h3 className="mt-5 font-serif text-[1.875rem] font-bold text-white">{ways.pack.title}</h3>
          <ol className="mt-5 space-y-4">
            {ways.pack.items.map((it, i) => (
              <li key={it} style={{ "--i": i } as CSSProperties} className="ht-rise flex gap-4 text-[0.9375rem] leading-snug">
                <span className="font-mono text-sm text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>{it}</span>
              </li>
            ))}
          </ol>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {ways.items.map((it, i) => (
            <li
              key={it.text}
              style={{ "--i": i } as CSSProperties}
              className="ht-rise ht-card-glow group flex flex-col gap-4 rounded-2xl border border-line bg-paper-raised p-5 shadow-[0_10px_30px_-22px_rgb(42_26_16/0.5)] transition-[translate] duration-300 ease-camp hover:-translate-y-1 md:p-6"
            >
              <span className="ht-pop grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,color-mix(in_oklab,var(--accent)_28%,transparent),color-mix(in_oklab,var(--brand)_10%,transparent))] text-accent-icon transition-[rotate] duration-300 group-hover:-rotate-6">
                <Icon icon={it.icon} size={24} />
              </span>
              <span className="text-[0.9875rem] leading-snug text-ink">{it.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

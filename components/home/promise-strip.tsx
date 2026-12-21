import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { promises } from "@/lib/content/home";

/**
 * Four promises under the hero (DESIGN.md §4.3). Each has a gradient icon tile that pops in,
 * an accent rule that draws in along the top, and tilts slightly on hover.
 */
export function PromiseStrip() {
  return (
    <section aria-label="Why stay with us" className="border-b border-line bg-paper">
      <ul className="container-camp grid grid-cols-2 lg:grid-cols-4">
        {promises.map((p, i) => (
          <li
            key={p.title}
            style={{ "--i": i } as CSSProperties}
            className={`ht-rise group relative flex min-w-0 flex-col items-start gap-3 px-3 py-7 sm:px-6 lg:py-10 ${i % 2 === 0 ? "border-e border-line" : ""} ${i < 2 ? "border-b border-line lg:border-b-0" : ""} lg:border-e lg:last:border-e-0`}
          >
            <span
              aria-hidden="true"
              className="ht-draw-x absolute inset-x-3 top-0 h-0.5 bg-[linear-gradient(90deg,var(--accent),transparent)] sm:inset-x-6"
            />
            <span className="ht-pop grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,color-mix(in_oklab,var(--accent)_28%,transparent),color-mix(in_oklab,var(--brand)_10%,transparent))] text-accent-icon ring-1 ring-accent-icon/25 transition-[translate,rotate] duration-300 ease-camp group-hover:-translate-y-1 group-hover:-rotate-6">
              <Icon icon={p.icon} size={26} />
            </span>
            <h2 className="font-serif text-[1.0625rem] leading-tight font-bold text-ink md:text-[1.25rem]">{p.title}</h2>
            <p className="text-[0.8125rem] leading-snug text-ink-muted md:text-sm">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

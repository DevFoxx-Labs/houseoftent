import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { promises } from "@/lib/content/home";

/** Four promises under the hero (DESIGN.md §4.3): what makes this different from a hotel. */
export function PromiseStrip() {
  return (
    <section aria-label="Why stay with us" className="container-camp">
      <ul className="grid grid-cols-2 border-b border-line lg:grid-cols-4">
        {promises.map((p, i) => (
          <li
            key={p.title}
            style={{ "--i": i } as CSSProperties}
            className={`ht-rise flex min-w-0 flex-col items-start gap-2 px-3 py-6 sm:px-5 lg:py-8 ${i % 2 === 0 ? "border-e border-line" : ""} ${i < 2 ? "border-b border-line lg:border-b-0" : ""} lg:border-e lg:last:border-e-0`}
          >
            <span className="ht-icon-hop text-accent-icon">
              <Icon icon={p.icon} size={30} />
            </span>
            <h2 className="font-serif text-[1.0625rem] leading-tight font-bold text-ink md:text-[1.1875rem]">{p.title}</h2>
            <p className="text-[0.8125rem] leading-snug text-ink-muted md:text-sm">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

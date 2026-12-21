import { Backpack01Icon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SplitWords } from "@/components/ui/split-words";
import { ways } from "@/lib/content/home";

/** Camp customs + what to bring (DESIGN.md §4.8). Sets expectations before anyone books. */
export function WaysSection() {
  return (
    <section aria-labelledby="ways-title" className="defer-render bg-sand/60 py-14 md:py-20">
      <div className="container-camp grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Eyebrow rule>{ways.eyebrow}</Eyebrow>
          <h2 id="ways-title" className="mt-3 font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-ink">
            <SplitWords text={ways.title} />
          </h2>
          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-muted">{ways.body}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {ways.items.map((it) => (
              <li key={it.text} className="ht-rise flex gap-3 rounded-xl border border-line bg-paper-raised p-4">
                <Icon icon={it.icon} size={24} className="shrink-0 text-accent-icon" />
                <span className="text-[0.9375rem] leading-snug text-ink">{it.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ht-tilt self-start rounded-xl bg-brand-deep p-6 text-brand-ink lg:col-span-5 md:p-8">
          <Icon icon={Backpack01Icon} size={32} className="text-accent" />
          <h3 className="mt-3 font-serif text-[1.625rem] font-bold text-white">{ways.pack.title}</h3>
          <ul className="mt-4 space-y-3">
            {ways.pack.items.map((it) => (
              <li key={it} className="flex gap-3 text-[0.9375rem] leading-snug">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

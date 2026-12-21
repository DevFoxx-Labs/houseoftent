import { Add01Icon, Message01Icon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SplitWords } from "@/components/ui/split-words";
import { faq, SECTION_IDS } from "@/lib/content/home";

/**
 * Questions (DESIGN.md §4.9). Native <details> cards (no JavaScript, keyboard-accessible): the
 * plus turns into a cross and the answer eases in when opened. A sticky "Still have a question?"
 * card sits beside them on desktop.
 */
export function FaqSection() {
  return (
    <section id={SECTION_IDS.faq} aria-labelledby="faq-title" className="defer-render container-camp scroll-mt-20 py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <Eyebrow rule>{faq.eyebrow}</Eyebrow>
            <h2 id="faq-title" className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-bold text-ink">
              <SplitWords text={faq.title} />
            </h2>
            <div className="ht-rise mt-8 hidden rounded-2xl border border-line bg-sand/70 p-6 lg:block">
              <span className="grid size-11 place-items-center rounded-xl bg-brand text-brand-ink">
                <Icon icon={Message01Icon} size={22} />
              </span>
              <p className="mt-4 font-serif text-xl font-bold text-ink">{faq.help.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{faq.help.body}</p>
              <ButtonLink href={faq.help.cta.href} size="sm" className="ht-shine mt-5">
                {faq.help.cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {faq.items.map((item, i) => (
            <details
              key={item.q}
              className="ht-rise group rounded-2xl border border-line bg-paper transition-colors duration-200 open:border-accent-icon/40 open:bg-paper-raised open:shadow-[0_16px_40px_-28px_rgb(42_26_16/0.5)]"
            >
              <summary className="flex min-h-16 cursor-pointer items-center gap-4 px-5 py-4 md:px-6">
                <span className="font-mono text-xs text-accent-text tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-serif text-[1.125rem] font-bold text-ink md:text-[1.25rem]">{item.q}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sand text-ink transition-[rotate,background-color] duration-300 ease-camp group-open:rotate-45 group-open:bg-brand group-open:text-white">
                  <Icon icon={Add01Icon} size={18} />
                </span>
              </summary>
              <p className="ht-answer px-5 pb-5 text-[0.9375rem] leading-relaxed text-ink-muted md:ps-14 md:pe-16 md:pb-6">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

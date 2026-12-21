import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SplitWords } from "@/components/ui/split-words";
import { faq, SECTION_IDS } from "@/lib/content/home";

/** Questions (DESIGN.md §4.9). Native <details>: works without JavaScript, keyboard-accessible. */
export function FaqSection() {
  return (
    <section id={SECTION_IDS.faq} aria-labelledby="faq-title" className="defer-render container-camp scroll-mt-20 py-14 md:py-20">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Eyebrow rule>{faq.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="mt-3 font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-ink">
            <SplitWords text={faq.title} />
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-serif text-[1.1875rem] font-bold text-ink hover:text-accent-text">
                {item.q}
                <Icon icon={ArrowDown01Icon} size={22} className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-[0.9375rem] leading-relaxed text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";
import { CheckmarkCircle02Icon, UserGroupIcon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { IllustrativeTag, Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/ui/split-words";
import { enquire, photos, SECTION_IDS, staysIntro } from "@/lib/content/home";
import { season } from "@/lib/content/season";
import {
  AVAILABILITY_LABEL,
  capacityLabel,
  formatPrice,
  STAY_KIND_LABEL,
  stays,
  type Stay,
  type StayKind,
} from "@/lib/content/stays";
import { enquiryContact, whatsappHref } from "@/lib/contact";

/**
 * Our tents & pandals (DESIGN.md §4.5, docs/features/stays-listing.md). Grouped by kind;
 * each card ends in one action: WhatsApp with the stay named in the message, or the
 * enquiry section when no number is configured yet.
 */
export function StaysSection() {
  const { whatsapp } = enquiryContact();
  const anyUnconfirmed = stays.some((s) => !s.confirmed);
  const groups: { kind: StayKind; heading: string }[] = [
    { kind: "tent", heading: staysIntro.tentsHeading },
    { kind: "pandal", heading: staysIntro.pandalsHeading },
  ];

  return (
    <section id={SECTION_IDS.stays} aria-labelledby="stays-title" className="scroll-mt-20 bg-sand/60 py-14 md:py-20">
      <div className="container-camp">
        <div className="max-w-2xl">
          <Eyebrow rule>{staysIntro.eyebrow}</Eyebrow>
          <h2 id="stays-title" className="mt-3 font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-ink">
            <SplitWords text={staysIntro.title} />
          </h2>
          <p className="mt-4 text-[1rem] leading-relaxed text-ink-muted">{staysIntro.body}</p>
          {anyUnconfirmed && (
            <p role="note" className="mt-4 rounded-lg border border-line bg-paper-raised px-4 py-3 text-sm text-ink-muted">
              {staysIntro.unconfirmedNote.replace("{year}", String(season.year))}
            </p>
          )}
        </div>

        {groups.map((g) => {
          const list = stays.filter((s) => s.kind === g.kind);
          if (list.length === 0) return null;
          return (
            <div key={g.kind} className="mt-10">
              <h3 className="eyebrow mb-4 text-ink-subtle">{g.heading}</h3>
              <ul className="scroll-row -mx-5 flex snap-x snap-mandatory gap-4 px-5 pb-2 *:w-[84%] *:shrink-0 *:snap-start sm:*:w-[60%] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:*:w-auto xl:grid-cols-3">
                {list.map((stay, i) => (
                  <li key={stay.slug} style={{ "--i": i } as CSSProperties} className="ht-rise">
                    <StayCard stay={stay} whatsapp={whatsapp} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function StayCard({ stay, whatsapp }: { stay: Stay; whatsapp: string | null }) {
  const slot = photos[stay.photo];
  const price = formatPrice(stay.pricePerNightPaise);
  const capacity = capacityLabel(stay);
  const titleId = `stay-${stay.slug}`;
  const cta = whatsapp
    ? { href: whatsappHref(whatsapp, enquire.whatsappMessage(stay.name)), external: true }
    : { href: `#${SECTION_IDS.enquire}`, external: false };

  return (
    <article
      aria-labelledby={titleId}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper-raised shadow-[0_8px_24px_-14px_rgb(42_26_16/0.35)] transition-[translate] duration-300 ease-camp hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <span className="absolute inset-0 transition-transform duration-500 ease-camp group-hover:scale-[1.04]">
          <Photo slot={slot} sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 84vw" />
        </span>
        <span className="absolute start-3 top-3 rounded-md bg-black/60 px-2 py-1 text-xs font-semibold tracking-wide text-white">
          {STAY_KIND_LABEL[stay.kind]}
        </span>
        <IllustrativeTag slot={slot} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h4 id={titleId} className="font-serif text-[1.5rem] leading-tight font-bold text-ink">
          {stay.name}
        </h4>
        <p className="mt-1 text-sm font-medium text-accent-text">{stay.tagline}</p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{stay.description}</p>

        <ul className="mt-4 space-y-1.5">
          {stay.includes.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-ink">
              <Icon icon={CheckmarkCircle02Icon} size={18} className="mt-0.5 shrink-0 text-accent-icon" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-t border-line pt-4">
            <div>
              {price ? (
                <p className="font-serif text-xl font-bold text-ink">
                  {price} <span className="font-sans text-sm font-normal text-ink-muted">{staysIntro.perNight}</span>
                </p>
              ) : (
                <p className="font-semibold text-ink">{staysIntro.priceOnRequest}</p>
              )}
              <p className="text-xs text-ink-subtle">{AVAILABILITY_LABEL[stay.availability]}</p>
            </div>
            {capacity && (
              <p className="flex items-center gap-1.5 text-sm text-ink-muted">
                <Icon icon={UserGroupIcon} size={18} />
                {capacity}
              </p>
            )}
          </div>
          <a
            href={cta.href}
            {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={`${staysIntro.askCta}: ${stay.name}`}
            className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-[0.9375rem] font-medium text-white hover:bg-brand-deep"
          >
            {cta.external && <Icon icon={WhatsappIcon} size={20} />}
            {staysIntro.askCta}
          </a>
        </div>
      </div>
    </article>
  );
}

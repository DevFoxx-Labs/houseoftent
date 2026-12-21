import type { CSSProperties } from "react";
import { CheckmarkCircle02Icon, InformationCircleIcon, UserGroupIcon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { IllustrativeTag, Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/ui/split-words";
import { enquire, photos, SECTION_IDS, staysIntro } from "@/lib/content/home";
import { canvasPattern } from "@/lib/content/photos";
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

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Our tents & pandals (DESIGN.md §4.5, docs/features/stays-listing.md). A sand band with a
 * scalloped tent-valance (jhalar) top edge and a faint canvas-stripe texture. Cards are grouped
 * by kind and numbered; each ends in one action: WhatsApp with the stay named in the message,
 * or the enquiry section when no number is configured yet.
 */
export function StaysSection() {
  const { whatsapp } = enquiryContact();
  const anyUnconfirmed = stays.some((s) => !s.confirmed);
  const groups: { kind: StayKind; heading: string }[] = [
    { kind: "tent", heading: staysIntro.tentsHeading },
    { kind: "pandal", heading: staysIntro.pandalsHeading },
  ];

  return (
    <section
      id={SECTION_IDS.stays}
      aria-labelledby="stays-title"
      style={{ "--jhalar": "var(--sand)", "--pattern": `url(${canvasPattern.src})` } as CSSProperties}
      className="ht-jhalar relative isolate scroll-mt-20 bg-sand py-16 md:py-24"
    >
      <span aria-hidden="true" className="ht-pattern -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_45%)]" />
      <div className="container-camp">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow rule>{staysIntro.eyebrow}</Eyebrow>
            <h2
              id="stays-title"
              className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-bold text-ink"
            >
              <SplitWords text={staysIntro.title} />
            </h2>
            <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-muted md:text-[1.0625rem]">{staysIntro.body}</p>
          </div>
          {anyUnconfirmed && (
            <p
              role="note"
              className="ht-rise flex gap-3 rounded-xl border border-line bg-paper-raised/80 px-4 py-3 text-sm text-ink-muted backdrop-blur lg:col-span-5"
            >
              <Icon icon={InformationCircleIcon} size={20} className="mt-0.5 shrink-0 text-accent-icon" />
              {staysIntro.unconfirmedNote.replace("{year}", String(season.year))}
            </p>
          )}
        </div>

        {groups.map((g) => {
          const list = stays.filter((s) => s.kind === g.kind);
          if (list.length === 0) return null;
          return (
            <div key={g.kind} className="mt-12">
              <h3 className="mb-5 flex items-center gap-3">
                <span className="font-serif text-2xl font-bold text-ink">{g.heading}</span>
                <span className="rounded-full bg-brand/10 px-2.5 py-0.5 font-mono text-xs text-accent-text tabular-nums">
                  {pad(list.length)}
                </span>
                <span aria-hidden="true" className="ht-draw-x h-px flex-1 bg-line" />
              </h3>
              <ul className="scroll-row -mx-5 flex snap-x snap-mandatory gap-5 px-5 pb-3 *:w-[84%] *:shrink-0 *:snap-start sm:*:w-[60%] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:*:w-auto xl:grid-cols-3">
                {list.map((stay, i) => (
                  <li key={stay.slug} style={{ "--i": i } as CSSProperties} className="ht-rise">
                    <StayCard stay={stay} number={stays.indexOf(stay) + 1} whatsapp={whatsapp} />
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

function StayCard({ stay, number, whatsapp }: { stay: Stay; number: number; whatsapp: string | null }) {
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
      className="ht-card-glow group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-raised shadow-[0_10px_30px_-18px_rgb(42_26_16/0.45)] transition-[translate,box-shadow] duration-300 ease-camp hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgb(42_26_16/0.55)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <span className="absolute inset-0 transition-transform duration-700 ease-camp group-hover:scale-[1.07]">
          <Photo slot={slot} sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 84vw" />
        </span>
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_12_6/0.65),transparent_55%)]" />
        <span className="absolute start-3 top-3 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white ring-1 ring-white/30 backdrop-blur-md">
          {STAY_KIND_LABEL[stay.kind]}
        </span>
        <span
          aria-hidden="true"
          className="ht-outline-text absolute start-4 bottom-2 font-serif text-[3.5rem] leading-none font-bold [--stroke:rgb(255_255_255/0.85)]"
        >
          {pad(number)}
        </span>
        <IllustrativeTag slot={slot} />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h4 id={titleId} className="font-serif text-[1.5rem] leading-tight font-bold text-ink">
          {stay.name}
        </h4>
        <p className="mt-1 text-sm font-medium text-accent-text">{stay.tagline}</p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{stay.description}</p>

        <ul className="mt-4 space-y-2">
          {stay.includes.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-ink">
              <Icon icon={CheckmarkCircle02Icon} size={18} className="mt-0.5 shrink-0 text-accent-icon" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 rounded-xl bg-sand/70 px-4 py-3">
            <div>
              {price ? (
                <p className="font-serif text-xl font-bold text-ink">
                  {price} <span className="font-sans text-sm font-normal text-ink-muted">{staysIntro.perNight}</span>
                </p>
              ) : (
                <p className="font-semibold text-ink">{staysIntro.priceOnRequest}</p>
              )}
              <p className="flex items-center gap-1.5 text-xs text-ink-subtle">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {AVAILABILITY_LABEL[stay.availability]}
              </p>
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
            className="ht-shine mt-3 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-[0.9375rem] font-medium text-white transition-colors hover:bg-brand-deep"
          >
            {cta.external && <Icon icon={WhatsappIcon} size={20} />}
            {staysIntro.askCta}
          </a>
        </div>
      </div>
    </article>
  );
}

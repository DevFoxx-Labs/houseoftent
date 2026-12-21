import type { CSSProperties } from "react";
import { Call02Icon, Clock01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { enquire, SECTION_IDS } from "@/lib/content/home";
import { canvasPattern } from "@/lib/content/photos";
import { enquiryContact, formatIndianNumber, telHref, whatsappHref } from "@/lib/contact";

/**
 * Enquiry block (DESIGN.md §4.11): a deep-geru card with the canvas texture and a lantern glow
 * that brightens as it crosses the screen. Text + buttons left; three glass "how we work" cards
 * right, at staggered depths. Phase 1 has no form: the visitor calls or WhatsApps us, so the
 * website itself collects no personal data. Numbers from env (ENQUIRY_*); while unset the section
 * says enquiries open soon (no dead buttons).
 */
export function EnquireSection() {
  const { phone, whatsapp, hours } = enquiryContact();
  const open = Boolean(phone || whatsapp);

  return (
    <section id={SECTION_IDS.enquire} aria-labelledby="enquire-title" className="container-camp scroll-mt-20 pb-16 md:pb-24">
      <div
        style={{ "--pattern": `url(${canvasPattern.src})` } as CSSProperties}
        className="ht-tilt relative isolate grid gap-10 overflow-hidden rounded-3xl bg-brand-deep px-6 py-10 text-brand-ink shadow-[0_40px_80px_-40px_rgb(92_36_15/0.9)] md:px-12 md:py-14 lg:grid-cols-12 lg:items-center"
      >
        <span aria-hidden="true" className="ht-pattern -z-10 !opacity-[0.1]" />
        <span
          aria-hidden="true"
          className="ht-glow absolute -end-28 -top-28 -z-10 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(240_160_67/0.55),transparent_62%)]"
        />
        <span
          aria-hidden="true"
          className="absolute -start-24 -bottom-32 -z-10 size-80 rounded-full bg-[radial-gradient(circle,rgb(140_58_20/0.6),transparent_65%)]"
        />

        <div className="lg:col-span-7">
          <p className="eyebrow text-accent">{enquire.eyebrow}</p>
          <h2 id="enquire-title" className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-bold text-white">
            {open ? enquire.title : enquire.closedTitle}
          </h2>
          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed md:text-[1.0625rem]">{open ? enquire.body : enquire.closedBody}</p>

          {open && (
            <div className="mt-7 flex flex-wrap gap-3">
              {whatsapp && (
                <ButtonLink
                  href={whatsappHref(whatsapp, enquire.whatsappMessage())}
                  external
                  variant="inverse"
                  icon={WhatsappIcon}
                  arrow={false}
                  className="ht-shine"
                >
                  {enquire.whatsapp}
                </ButtonLink>
              )}
              {phone && (
                <ButtonLink href={telHref(phone)} variant="ghost-inverse" icon={Call02Icon} arrow={false}>
                  {enquire.call} · <span dir="ltr">{formatIndianNumber(phone)}</span>
                </ButtonLink>
              )}
            </div>
          )}
          {open && hours && (
            <p className="mt-4 flex items-center gap-2 text-sm">
              <Icon icon={Clock01Icon} size={18} />
              {enquire.hoursLabel}: {hours}
            </p>
          )}
          <p className="mt-6 text-xs leading-relaxed text-brand-ink/85 [&_a]:text-white">
            <InlineText text={enquire.privacy} />
          </p>
        </div>

        <ul className="grid gap-3 lg:col-span-5">
          {enquire.methods.map((m, i) => (
            <li
              key={m.title}
              style={{ "--i": i } as CSSProperties}
              className={`ht-rise flex items-center gap-4 rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/15 backdrop-blur-md ${i === 1 ? "lg:ms-8" : ""} ${i === 2 ? "lg:ms-16" : ""}`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-brand-deep">
                <Icon icon={m.icon} size={22} />
              </span>
              <span>
                <span className="block font-serif text-lg font-bold text-white">{m.title}</span>
                <span className="block text-sm text-brand-ink/90">{m.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { Call02Icon, Clock01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { enquire, SECTION_IDS } from "@/lib/content/home";
import { enquiryContact, formatIndianNumber, telHref, whatsappHref } from "@/lib/contact";

/**
 * Enquiry block (DESIGN.md §4.11). Phase 1 has no form: the visitor calls or WhatsApps us, so
 * the website itself collects no personal data. Numbers come from env (ENQUIRY_*); while they
 * are unset the section says enquiries open soon (no dead buttons).
 */
export function EnquireSection() {
  const { phone, whatsapp, hours } = enquiryContact();
  const open = Boolean(phone || whatsapp);

  return (
    <section id={SECTION_IDS.enquire} aria-labelledby="enquire-title" className="container-camp scroll-mt-20 pb-14 md:pb-20">
      <div className="ht-tilt relative overflow-hidden rounded-2xl bg-brand-deep px-6 py-10 text-brand-ink md:px-12 md:py-14">
        <span
          aria-hidden="true"
          className="ht-glow absolute -end-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(240_160_67/0.45),transparent_65%)]"
        />
        <div className="relative max-w-2xl">
          <p className="eyebrow text-accent">{enquire.eyebrow}</p>
          <h2 id="enquire-title" className="mt-3 font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-white">
            {open ? enquire.title : enquire.closedTitle}
          </h2>
          <p className="mt-4 text-[1rem] leading-relaxed">{open ? enquire.body : enquire.closedBody}</p>

          {open && (
            <div className="mt-7 flex flex-wrap gap-3">
              {whatsapp && (
                <ButtonLink href={whatsappHref(whatsapp, enquire.whatsappMessage())} external variant="inverse" icon={WhatsappIcon} arrow={false}>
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
      </div>
    </section>
  );
}

import { Call02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { enquire, SECTION_IDS } from "@/lib/content/home";
import { enquiryContact, telHref, whatsappHref } from "@/lib/contact";

/**
 * Fixed bottom bar on phones (< 1024 px): the one action a visitor needs, always in reach.
 * WhatsApp + Call when the numbers are configured; otherwise one link to the enquiry section.
 * The layout adds matching bottom padding so it never covers the footer.
 */
export function MobileEnquiryBar() {
  const { phone, whatsapp } = enquiryContact();
  const base =
    "flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg px-3 text-[0.9375rem] font-semibold";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="flex gap-2">
        {whatsapp ? (
          <a href={whatsappHref(whatsapp, enquire.whatsappMessage())} target="_blank" rel="noopener noreferrer" className={`${base} bg-brand text-white`}>
            <Icon icon={WhatsappIcon} size={20} />
            {enquire.whatsapp}
          </a>
        ) : null}
        {phone ? (
          <a href={telHref(phone)} className={`${base} border border-ink/60 text-ink`}>
            <Icon icon={Call02Icon} size={20} />
            {enquire.call}
          </a>
        ) : null}
        {!whatsapp && !phone && (
          <a href={`#${SECTION_IDS.stays}`} className={`${base} bg-brand text-white`}>
            See our tents & pandals
          </a>
        )}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { allChoices } from "@/lib/consent/consent";
import { activeOptionalCategories } from "@/lib/consent/cookie-registry";
import { noticePath } from "@/lib/legal/paths";
import { useConsent } from "./consent-provider";
import { consentStrings, format } from "./consent-strings";

/**
 * Cookie banner (DESIGN.md §9). Only rendered when an optional category is in use and the
 * visitor hasn't decided for the current policy version. Fixed overlay → no layout shift.
 * Reject all and Accept all have identical styling; closing = reject.
 */
export function CookieBanner() {
  const { save, openPreferences } = useConsent();
  const t = consentStrings.en;
  const labels = activeOptionalCategories.map((c) => c.label.en.toLowerCase()).join(", ");
  const reject = () => save(allChoices(false));
  const choiceButton =
    "inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-brand px-5 text-[0.9375rem] font-medium text-white hover:bg-brand-deep sm:flex-none";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-body"
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-3xl rounded-xl border border-line bg-paper-raised p-5 text-ink shadow-[0_20px_50px_-20px_rgb(42_26_16/0.5)] sm:inset-x-6 lg:bottom-6"
    >
      <button
        type="button"
        onClick={reject}
        aria-label={t.closeReject}
        className="absolute end-2 top-2 grid size-11 place-items-center rounded-full text-ink-muted hover:bg-sand"
      >
        <Icon icon={Cancel01Icon} size={20} />
      </button>
      <h2 id="cookie-banner-title" className="pe-10 font-serif text-xl font-bold">
        {t.bannerTitle}
      </h2>
      <p id="cookie-banner-body" className="mt-2 text-sm leading-relaxed text-ink-muted">
        {format(t.bannerBody, { labels })}{" "}
        <Link href={noticePath("cookies", "en")} className="font-medium text-ink underline underline-offset-2">
          {t.policyLink}
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={reject} className={choiceButton}>
          {t.rejectAll}
        </button>
        <button type="button" onClick={() => save(allChoices(true))} className={choiceButton}>
          {t.acceptAll}
        </button>
        <button
          type="button"
          onClick={() => openPreferences("en")}
          className="inline-flex h-11 w-full items-center justify-center rounded-lg px-4 text-[0.9375rem] font-medium text-ink underline underline-offset-4 hover:bg-sand sm:ms-auto sm:w-auto"
        >
          {t.customize}
        </button>
      </div>
    </div>
  );
}

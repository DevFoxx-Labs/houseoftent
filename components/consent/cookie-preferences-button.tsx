"use client";

import type { Lang } from "@/lib/legal/types";
import { useConsent } from "./consent-provider";

/** Reopens the cookie choices. Shown in the footer on every page and inside the notices. */
export function CookiePreferencesButton({
  label = "Cookie preferences",
  lang = "en",
  className = "",
}: {
  label?: string;
  lang?: Lang;
  className?: string;
}) {
  const { openPreferences } = useConsent();
  return (
    <button type="button" onClick={() => openPreferences(lang)} aria-haspopup="dialog" className={className}>
      {label}
    </button>
  );
}

import type { Lang } from "@/lib/legal/types";

/** Cookie banner and preferences dialog text, English + Hindi (the notice languages). */
export const consentStrings: Record<
  Lang,
  {
    bannerTitle: string;
    bannerBody: string;
    policyLink: string;
    rejectAll: string;
    acceptAll: string;
    customize: string;
    closeReject: string;
    prefsTitle: string;
    prefsIntro: string;
    noOptional: string;
    alwaysOn: string;
    save: string;
    close: string;
    savedAt: string;
  }
> = {
  en: {
    bannerTitle: "Your cookie choices",
    bannerBody: "We use strictly necessary cookies to run this website. With your permission we would also use {labels} cookies. They stay off unless you switch them on.",
    policyLink: "Cookie Policy",
    rejectAll: "Reject all",
    acceptAll: "Accept all",
    customize: "Customize",
    closeReject: "Close and reject optional cookies",
    prefsTitle: "Cookie preferences",
    prefsIntro: "Choose which optional cookies you allow. Optional cookies are off until you switch them on.",
    noOptional: "This website uses only strictly necessary cookies and device storage. There is nothing optional to switch on.",
    alwaysOn: "Always on",
    save: "Save my choices",
    close: "Close",
    savedAt: "Your choices were saved on {when}.",
  },
  hi: {
    bannerTitle: "आपकी कुकी पसंद",
    bannerBody: "यह वेबसाइट चलाने के लिए हम अनिवार्य कुकी उपयोग करते हैं। आपकी अनुमति से हम {labels} कुकी भी उपयोग करेंगे। जब तक आप चालू न करें, वे बंद रहती हैं।",
    policyLink: "कुकी नीति",
    rejectAll: "सभी अस्वीकार करें",
    acceptAll: "सभी स्वीकार करें",
    customize: "अपनी पसंद चुनें",
    closeReject: "बंद करें और वैकल्पिक कुकी अस्वीकार करें",
    prefsTitle: "कुकी प्राथमिकताएँ",
    prefsIntro: "चुनें कि आप कौन-सी वैकल्पिक कुकी अनुमति देते हैं। जब तक आप चालू न करें, वैकल्पिक कुकी बंद रहती हैं।",
    noOptional: "यह वेबसाइट केवल अनिवार्य कुकी और डिवाइस स्टोरेज उपयोग करती है। चालू करने के लिए कुछ भी वैकल्पिक नहीं है।",
    alwaysOn: "हमेशा चालू",
    save: "मेरी पसंद सहेजें",
    close: "बंद करें",
    savedAt: "आपकी पसंद {when} को सहेजी गई।",
  },
};

export function format(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (whole, k: string) => vars[k] ?? whole);
}

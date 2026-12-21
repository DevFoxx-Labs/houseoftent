/**
 * Every cookie / storage key the website sets or lets a third party set.
 * ONE list: the Cookie Policy table and the cookie banner both read it.
 *
 * Adding a tracker, embed or SDK = add its items here (category, purpose, lifetime),
 * bump COOKIE_POLICY_VERSION (visitors are asked again) and update the Privacy Notice
 * processors list in the same change. The banner appears automatically as soon as any
 * optional category has items. scripts/check-legal.ts fails while an optional category
 * has items but the server consent ledger is not ready (gap G-02).
 */
import type { Lang } from "../legal/types.ts";
import { THEME_KEY } from "../theme/color-scheme.ts";

export type StorageItem = {
  name: string;
  provider: Record<Lang, string>;
  kind: "cookie" | "localStorage" | "sessionStorage";
  purpose: Record<Lang, string>;
  lifetime: Record<Lang, string>;
};

export type CookieCategory = {
  id: "necessary" | "analytics" | "marketing";
  required: boolean;
  label: Record<Lang, string>;
  description: Record<Lang, string>;
  items: StorageItem[];
};

/** Bump when items or categories change, so stored choices are asked again. */
export const COOKIE_POLICY_VERSION = "2026-12-22";

export const CONSENT_COOKIE = "ht_consent";

/** Flip to true only when POST /api/consent writes to the append-only ledger (G-02). */
export const CONSENT_LEDGER_READY = false;

const THIS_SITE = { en: "This website", hi: "यह वेबसाइट" };

export const cookieCategories: CookieCategory[] = [
  {
    id: "necessary",
    required: true,
    label: { en: "Strictly necessary", hi: "अनिवार्य" },
    description: {
      en: "Needed for the website to work and to remember your cookie choices. These cannot be switched off.",
      hi: "वेबसाइट चलाने और आपकी कुकी पसंद याद रखने के लिए ज़रूरी। इन्हें बंद नहीं किया जा सकता।",
    },
    items: [
      {
        name: CONSENT_COOKIE,
        provider: THIS_SITE,
        kind: "cookie",
        purpose: {
          en: "Remembers your cookie choices (which optional categories you allowed) and the policy version you saw. Set only after you make a choice.",
          hi: "आपकी कुकी पसंद (कौन-सी वैकल्पिक श्रेणियाँ आपने अनुमति दीं) और आपने कौन-सा नीति संस्करण देखा, यह याद रखती है। आपके चुनाव करने के बाद ही लगती है।",
        },
        lifetime: { en: "12 months", hi: "12 महीने" },
      },
      {
        name: THEME_KEY,
        provider: THIS_SITE,
        kind: "localStorage",
        purpose: {
          en: "Remembers whether you chose the light or dark look with the sun/moon button, when it differs from your device setting. Set only when you tap that button. It stays on your device and is never sent to us.",
          hi: "सूरज/चाँद बटन से आपने हल्का या गहरा रूप चुना, यह याद रखती है, जब वह आपके डिवाइस की सेटिंग से अलग हो। केवल तब लगती है जब आप वह बटन दबाते हैं। यह आपके डिवाइस पर रहती है और हमें कभी नहीं भेजी जाती।",
        },
        lifetime: {
          en: "Until you switch back to your device's setting or clear your browser data",
          hi: "जब तक आप फिर से डिवाइस की सेटिंग वाला रूप न चुनें या ब्राउज़र डेटा न मिटाएँ",
        },
      },
    ],
  },
  {
    id: "analytics",
    required: false,
    label: { en: "Analytics", hi: "एनालिटिक्स" },
    description: {
      en: "Help us understand how the website is used so we can improve it.",
      hi: "यह समझने में मदद करती हैं कि वेबसाइट का उपयोग कैसे होता है, ताकि हम इसे बेहतर बना सकें।",
    },
    items: [],
  },
  {
    id: "marketing",
    required: false,
    label: { en: "Marketing", hi: "मार्केटिंग" },
    description: {
      en: "Measure our advertising and show you our offers on other websites.",
      hi: "हमारे विज्ञापनों को मापना और दूसरी वेबसाइटों पर आपको हमारे ऑफ़र दिखाना।",
    },
    items: [],
  },
];

/** Optional categories that are actually in use (have at least one item). */
export const activeOptionalCategories = cookieCategories.filter((c) => !c.required && c.items.length > 0);

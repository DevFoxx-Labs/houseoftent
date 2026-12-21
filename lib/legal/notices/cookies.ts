import type { Notice } from "../types.ts";

/**
 * Cookie Policy. The table is generated from lib/consent/cookie-registry.ts, so it always
 * matches what the site sets. DRAFT — needs a lawyer's review.
 */
export const cookiePolicy: Notice = {
  slug: "cookies",
  version: "2026-12-22",
  lastUpdated: "2026-12-22",
  status: "draft",
  en: {
    title: "Cookie Policy",
    summary:
      "We use only the cookies and device storage this website needs to work. There are no analytics, advertising or tracking cookies, and nothing from other companies loads on our pages.",
    sections: [
      {
        id: "what",
        heading: "What cookies and device storage are",
        blocks: [
          {
            type: "p",
            text: "Cookies and local storage are small pieces of data a website keeps in your browser. Some are needed for the site to work (\"strictly necessary\"). Others, such as analytics or advertising cookies, are optional and need your consent first.",
          },
        ],
      },
      {
        id: "list",
        heading: "Every cookie and storage key we use",
        blocks: [{ type: "cookieTable" }],
      },
      {
        id: "optional",
        heading: "Optional cookies",
        blocks: [
          {
            type: "p",
            text: "We use **no optional cookies** today. If we ever add one (for example analytics), it will stay off until you switch it on in the cookie banner, the banner will have a **Reject all** button as easy as **Accept all**, and this policy will list it first.",
          },
        ],
      },
      {
        id: "choices",
        heading: "Your choices",
        blocks: [
          {
            type: "p",
            text: "You can open your cookie choices at any time with the button below or the **Cookie preferences** link at the bottom of every page. You can also delete cookies in your browser settings.",
          },
          { type: "cookiePreferences", label: "Cookie preferences" },
        ],
      },
      {
        id: "contact",
        heading: "Questions",
        blocks: [
          {
            type: "p",
            text: "Write to our Grievance Officer: see the [Privacy Notice]({{legalBase}}/privacy).",
          },
        ],
      },
    ],
  },
  hi: {
    title: "कुकी नीति",
    summary:
      "हम केवल वही कुकी और डिवाइस स्टोरेज उपयोग करते हैं जो इस वेबसाइट के चलने के लिए ज़रूरी हैं। कोई एनालिटिक्स, विज्ञापन या ट्रैकिंग कुकी नहीं है, और हमारे पेजों पर दूसरी कंपनियों का कुछ भी लोड नहीं होता।",
    sections: [
      {
        id: "what",
        heading: "कुकी और डिवाइस स्टोरेज क्या हैं",
        blocks: [
          {
            type: "p",
            text: "कुकी और लोकल स्टोरेज छोटी जानकारी होती है जो वेबसाइट आपके ब्राउज़र में रखती है। कुछ साइट चलने के लिए ज़रूरी हैं (\"अनिवार्य\")। दूसरी, जैसे एनालिटिक्स या विज्ञापन कुकी, वैकल्पिक हैं और उनके लिए पहले आपकी सहमति चाहिए।",
          },
        ],
      },
      {
        id: "list",
        heading: "हमारी हर कुकी और स्टोरेज कुंजी",
        blocks: [{ type: "cookieTable" }],
      },
      {
        id: "optional",
        heading: "वैकल्पिक कुकी",
        blocks: [
          {
            type: "p",
            text: "आज हम **कोई वैकल्पिक कुकी** उपयोग नहीं करते। अगर कभी जोड़ी गई (जैसे एनालिटिक्स), तो वह तब तक बंद रहेगी जब तक आप कुकी बैनर में उसे चालू न करें, बैनर में **सभी अस्वीकार करें** बटन **सभी स्वीकार करें** जितना ही आसान होगा, और यह नीति पहले उसे सूचीबद्ध करेगी।",
          },
        ],
      },
      {
        id: "choices",
        heading: "आपके विकल्प",
        blocks: [
          {
            type: "p",
            text: "आप नीचे के बटन या हर पेज के नीचे **कुकी प्राथमिकताएँ** लिंक से कभी भी अपनी पसंद खोल सकते हैं। आप ब्राउज़र की सेटिंग में भी कुकी मिटा सकते हैं।",
          },
          { type: "cookiePreferences", label: "कुकी प्राथमिकताएँ" },
        ],
      },
      {
        id: "contact",
        heading: "प्रश्न",
        blocks: [
          {
            type: "p",
            text: "हमारे शिकायत अधिकारी को लिखें: [गोपनीयता सूचना]({{legalBase}}/privacy) देखें।",
          },
        ],
      },
    ],
  },
};

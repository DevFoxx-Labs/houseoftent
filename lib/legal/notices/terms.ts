import type { Notice } from "../types.ts";

/**
 * Terms of Service for the website. Booking, payment and cancellation terms are NOT here yet:
 * they go in a Refund & Cancellation Policy that must ship before the first online or advance
 * payment (gap G-03, PRD §9). DRAFT — needs a lawyer's review.
 */
export const termsOfService: Notice = {
  slug: "terms",
  version: "2026-12-22",
  lastUpdated: "2026-12-22",
  status: "draft",
  en: {
    title: "Terms of Service",
    summary:
      "The rules for using this website. Our listings describe our tents and pandals; a stay is booked only when we confirm it to you in writing.",
    sections: [
      {
        id: "about",
        heading: "About us and these terms",
        blocks: [
          {
            type: "p",
            text: "This website is run by **{{orgName}}**, {{orgAddress}}. By using it you accept these terms. We are an **independent business**, not the Magh Mela administration, the Uttar Pradesh government or any religious body.",
          },
        ],
      },
      {
        id: "listings",
        heading: "Our listings",
        blocks: [
          {
            type: "ul",
            items: [
              "The tents and pandals on this website, their photos and what they include are described in good faith. Some photos may be illustrations; they are labelled when they are.",
              "A listing is **not an offer** and does not reserve anything. Availability, prices and what is included can change until we confirm your stay **in writing**.",
              "The Magh Mela area, its sectors, roads and timings are run by the Mela administration. Plot locations, road closures on bathing days and other official decisions are outside our control.",
            ],
          },
        ],
      },
      {
        id: "booking",
        heading: "Enquiries and bookings",
        blocks: [
          {
            type: "p",
            text: "You can enquire by phone or WhatsApp using **only** the numbers shown on this website. A booking exists only when we send you a written confirmation from those numbers or from {{contactEmail}}, naming the stay, the dates and the amount. Pay only to the payment details given in that written confirmation, which are in our business name. We will never ask you to pay into a personal account based on a social-media message.",
          },
          {
            type: "p",
            text: "Payment, cancellation and refund terms will be in our Refund & Cancellation Policy and in your written confirmation.",
          },
        ],
      },
      {
        id: "conduct",
        heading: "Staying in the Mela",
        blocks: [
          {
            type: "p",
            text: "The Magh Mela is a place of worship and vows for many people. Guests agree to follow the camp rules given at booking, the instructions of the Mela administration and police, and the customs of the Mela, including no alcohol, no meat or eggs, and respect for the people keeping Kalpvas around you.",
          },
        ],
      },
      {
        id: "website-use",
        heading: "Using this website",
        blocks: [
          {
            type: "ul",
            items: [
              "Do not misuse the website: no attacks, scraping at scale, or attempts to get at data that is not yours.",
              "The text, design and our own photos are ours. Do not copy them for commercial use without our written permission.",
            ],
          },
        ],
      },
      {
        id: "liability",
        heading: "Our responsibility",
        blocks: [
          {
            type: "p",
            text: "We take care to keep this website accurate, but it is provided as it is. Nothing in these terms limits any right you have under Indian consumer protection law.",
          },
        ],
      },
      {
        id: "law",
        heading: "Law and courts",
        blocks: [
          {
            type: "p",
            text: "These terms are governed by the laws of India. Courts at {{jurisdictionCity}} have jurisdiction, without affecting your right to approach a consumer commission.",
          },
        ],
      },
      {
        id: "contact",
        heading: "Contact",
        blocks: [
          {
            type: "p",
            text: "Questions about these terms: {{contactEmail}}. Privacy questions: see the [Privacy Notice]({{legalBase}}/privacy).",
          },
        ],
      },
    ],
  },
  hi: {
    title: "सेवा की शर्तें",
    summary:
      "इस वेबसाइट के उपयोग के नियम। हमारी सूची हमारे टेंट और पंडाल का विवरण देती है; ठहराव तभी बुक होता है जब हम आपको लिखित में पुष्टि भेजते हैं।",
    sections: [
      {
        id: "about",
        heading: "हमारे और इन शर्तों के बारे में",
        blocks: [
          {
            type: "p",
            text: "यह वेबसाइट **{{orgName}}**, {{orgAddress}} चलाती है। इसका उपयोग करके आप ये शर्तें स्वीकार करते हैं। हम एक **स्वतंत्र व्यवसाय** हैं, माघ मेला प्रशासन, उत्तर प्रदेश सरकार या कोई धार्मिक संस्था नहीं।",
          },
        ],
      },
      {
        id: "listings",
        heading: "हमारी सूची",
        blocks: [
          {
            type: "ul",
            items: [
              "इस वेबसाइट पर टेंट और पंडाल, उनकी तस्वीरें और उनमें क्या शामिल है, यह सद्भाव से बताया गया है। कुछ तस्वीरें चित्रण हो सकती हैं; ऐसी तस्वीरों पर यह लिखा होता है।",
              "सूची **प्रस्ताव नहीं** है और इससे कुछ आरक्षित नहीं होता। जब तक हम आपका ठहराव **लिखित में** पुष्ट न करें, उपलब्धता, कीमत और सुविधाएँ बदल सकती हैं।",
              "माघ मेला क्षेत्र, उसके सेक्टर, सड़कें और समय मेला प्रशासन चलाता है। भूखंड की जगह, स्नान पर्वों पर सड़कें बंद होना और दूसरे आधिकारिक निर्णय हमारे नियंत्रण में नहीं हैं।",
            ],
          },
        ],
      },
      {
        id: "booking",
        heading: "पूछताछ और बुकिंग",
        blocks: [
          {
            type: "p",
            text: "आप **केवल** इस वेबसाइट पर दिखाए गए नंबरों पर फ़ोन या WhatsApp से पूछताछ कर सकते हैं। बुकिंग तभी होती है जब हम इन्हीं नंबरों से या {{contactEmail}} से आपको लिखित पुष्टि भेजें, जिसमें ठहराव, तारीखें और राशि लिखी हो। भुगतान केवल उस लिखित पुष्टि में दिए गए भुगतान विवरण पर करें, जो हमारे व्यवसाय के नाम पर होते हैं। हम सोशल मीडिया संदेश के आधार पर कभी भी किसी निजी खाते में भुगतान करने को नहीं कहेंगे।",
          },
          {
            type: "p",
            text: "भुगतान, रद्दीकरण और धनवापसी की शर्तें हमारी धनवापसी और रद्दीकरण नीति और आपकी लिखित पुष्टि में होंगी।",
          },
        ],
      },
      {
        id: "conduct",
        heading: "मेले में ठहरना",
        blocks: [
          {
            type: "p",
            text: "माघ मेला बहुत लोगों के लिए पूजा और व्रत का स्थान है। अतिथि बुकिंग के समय दिए गए कैंप नियमों, मेला प्रशासन और पुलिस के निर्देशों, और मेले की परंपराओं का पालन करने को सहमत होते हैं, जिनमें शराब, मांस या अंडे का निषेध और आसपास कल्पवास कर रहे लोगों का सम्मान शामिल है।",
          },
        ],
      },
      {
        id: "website-use",
        heading: "इस वेबसाइट का उपयोग",
        blocks: [
          {
            type: "ul",
            items: [
              "वेबसाइट का दुरुपयोग न करें: कोई हमला, बड़े पैमाने पर स्क्रैपिंग, या ऐसी जानकारी तक पहुँचने का प्रयास नहीं जो आपकी नहीं है।",
              "पाठ, डिज़ाइन और हमारी अपनी तस्वीरें हमारी हैं। हमारी लिखित अनुमति के बिना इन्हें व्यावसायिक उपयोग के लिए कॉपी न करें।",
            ],
          },
        ],
      },
      {
        id: "liability",
        heading: "हमारी ज़िम्मेदारी",
        blocks: [
          {
            type: "p",
            text: "हम इस वेबसाइट को सही रखने का ध्यान रखते हैं, लेकिन यह जैसी है वैसी दी जाती है। इन शर्तों में कुछ भी भारतीय उपभोक्ता संरक्षण क़ानून के तहत आपके किसी अधिकार को सीमित नहीं करता।",
          },
        ],
      },
      {
        id: "law",
        heading: "क़ानून और न्यायालय",
        blocks: [
          {
            type: "p",
            text: "ये शर्तें भारत के क़ानूनों के अधीन हैं। {{jurisdictionCity}} के न्यायालयों को अधिकार क्षेत्र है, जिससे उपभोक्ता आयोग जाने का आपका अधिकार प्रभावित नहीं होता।",
          },
        ],
      },
      {
        id: "contact",
        heading: "संपर्क",
        blocks: [
          {
            type: "p",
            text: "इन शर्तों के बारे में प्रश्न: {{contactEmail}}। गोपनीयता के प्रश्न: [गोपनीयता सूचना]({{legalBase}}/privacy) देखें।",
          },
        ],
      },
    ],
  },
};

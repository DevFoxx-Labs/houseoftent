import type { Notice } from "../types.ts";

/**
 * Grievance redressal and Data Principal requests (DPDP Act ss.11–14). Contact details come
 * from config. DRAFT — needs a lawyer's review.
 */
export const grievanceNotice: Notice = {
  slug: "grievance",
  version: "2026-12-22",
  lastUpdated: "2026-12-22",
  status: "draft",
  en: {
    title: "Grievances and privacy requests",
    summary:
      "How to ask about, correct or delete your personal data, nominate someone, or complain — and how quickly we answer.",
    sections: [
      {
        id: "officer",
        heading: "Our Grievance Officer",
        blocks: [{ type: "contactCard" }],
      },
      {
        id: "what-you-can-ask",
        heading: "What you can ask for",
        blocks: [
          {
            type: "ul",
            items: [
              "A summary of the personal data we hold about you, what we use it for and who we shared it with.",
              "Correction, completion or updating of your data.",
              "Erasure of your data (except records the law makes us keep, such as booking and tax records).",
              "Nomination of a person to act for you if you die or cannot act.",
              "Withdrawal of any consent you gave.",
              "Any complaint about how we handled your personal data or a stay.",
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How to make a request",
        blocks: [
          {
            type: "p",
            text: "Email or call the Grievance Officer. Tell us your name, how you contacted or booked with us (phone number or email you used), and what you want. Please do not send copies of identity documents unless we ask; if we need to confirm it is you, we will ask for the least we need.",
          },
          {
            type: "p",
            text: "Requests are **free of charge**.",
          },
        ],
      },
      {
        id: "timelines",
        heading: "How quickly we respond",
        blocks: [
          {
            type: "table",
            head: ["Step", "Our commitment"],
            rows: [
              ["Acknowledgement", "Within {{ackHours}} hours"],
              ["Resolution", "Within {{resolveDays}} days"],
            ],
          },
        ],
      },
      {
        id: "escalation",
        heading: "If you are not satisfied",
        blocks: [
          {
            type: "p",
            text: "You can complain to the **Data Protection Board of India** under the DPDP Act after using our grievance process.",
          },
        ],
      },
    ],
  },
  hi: {
    title: "शिकायतें और गोपनीयता अनुरोध",
    summary:
      "अपनी व्यक्तिगत जानकारी के बारे में पूछने, उसे ठीक करवाने या मिटवाने, किसी को नामित करने या शिकायत करने का तरीका — और हम कितनी जल्दी जवाब देते हैं।",
    sections: [
      {
        id: "officer",
        heading: "हमारे शिकायत अधिकारी",
        blocks: [{ type: "contactCard" }],
      },
      {
        id: "what-you-can-ask",
        heading: "आप क्या माँग सकते हैं",
        blocks: [
          {
            type: "ul",
            items: [
              "आपके बारे में हमारे पास मौजूद व्यक्तिगत जानकारी का सारांश, उसका उपयोग किसलिए होता है और किसके साथ साझा हुई।",
              "अपनी जानकारी का सुधार, पूर्ति या अद्यतन।",
              "अपनी जानकारी मिटाना (उन रिकॉर्ड को छोड़कर जिन्हें क़ानून रखने को कहता है, जैसे बुकिंग और कर रिकॉर्ड)।",
              "किसी व्यक्ति का नामांकन जो आपकी मृत्यु या असमर्थता की स्थिति में आपके लिए कार्य करे।",
              "दी गई किसी भी सहमति को वापस लेना।",
              "हमने आपकी व्यक्तिगत जानकारी या आपके ठहराव को कैसे संभाला, इस पर कोई भी शिकायत।",
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "अनुरोध कैसे करें",
        blocks: [
          {
            type: "p",
            text: "शिकायत अधिकारी को ईमेल या फ़ोन करें। अपना नाम, आपने हमसे कैसे संपर्क या बुकिंग की (उपयोग किया गया फ़ोन नंबर या ईमेल), और आप क्या चाहते हैं, यह बताएँ। जब तक हम न कहें, पहचान पत्र की प्रतियाँ न भेजें; अगर पुष्टि करनी हो कि अनुरोध आपका है, तो हम कम से कम ज़रूरी जानकारी ही माँगेंगे।",
          },
          {
            type: "p",
            text: "अनुरोध **निःशुल्क** हैं।",
          },
        ],
      },
      {
        id: "timelines",
        heading: "हम कितनी जल्दी जवाब देते हैं",
        blocks: [
          {
            type: "table",
            head: ["चरण", "हमारी प्रतिबद्धता"],
            rows: [
              ["पावती", "{{ackHours}} घंटे के भीतर"],
              ["समाधान", "{{resolveDays}} दिन के भीतर"],
            ],
          },
        ],
      },
      {
        id: "escalation",
        heading: "अगर आप संतुष्ट नहीं हैं",
        blocks: [
          {
            type: "p",
            text: "हमारी शिकायत प्रक्रिया के बाद आप DPDP अधिनियम के तहत **भारतीय डेटा संरक्षण बोर्ड** से शिकायत कर सकते हैं।",
          },
        ],
      },
    ],
  },
};

import type { Notice } from "../types.ts";

/**
 * Privacy Notice (DPDP Act 2023 s.5 + DPDP Rules 2025). Describes ONLY what the website does
 * today: a public page with no accounts, no forms, no analytics/ads and no third-party
 * requests. Enquiries happen by phone or WhatsApp, outside this website.
 * Any feature that adds personal data, a processor or a tracker (booking form, payments,
 * accounts) must update this text, bump `version`, and update the cookie registry in the
 * same change. DRAFT — needs a lawyer's review; Hindi needs a qualified translator's review.
 */
export const privacyNotice: Notice = {
  slug: "privacy",
  version: "2026-12-22",
  lastUpdated: "2026-12-22",
  status: "draft",
  en: {
    title: "Privacy Notice",
    summary:
      "You can look at our tents and pandals without giving us any personal data. If you call or message us about a stay, we use what you tell us only to answer you and arrange that stay. We do not sell personal data and we use no advertising or tracking cookies.",
    sections: [
      {
        id: "who-we-are",
        heading: "Who we are",
        blocks: [
          {
            type: "p",
            text: "This website is run by **{{orgName}}**, {{orgAddress}} (\"we\", \"us\"). We rent out tents and pandals in the Magh Mela area at Prayagraj. Under India's Digital Personal Data Protection Act, 2023 (\"DPDP Act\") we are the **Data Fiduciary** for the personal data described here: we decide why and how it is used.",
          },
          {
            type: "p",
            text: "We are an independent business. We are not the Mela administration or any government body.",
          },
        ],
      },
      {
        id: "data-we-process",
        heading: "What personal data we use and why",
        blocks: [
          {
            type: "table",
            head: ["Personal data", "Why we use it", "How long we keep it"],
            rows: [
              [
                "**Technical data when you visit**: your IP address, browser and device type, the page you asked for, and the date and time.",
                "To send you the pages you ask for, keep the website secure, and look into misuse or attacks.",
                "{{logRetentionDays}} days, then deleted. Longer only while we investigate a specific security incident.",
              ],
              [
                "**Your cookie choices**, stored in a cookie on your own device.",
                "To remember which optional cookies you allowed or refused.",
                "12 months, or until you change them or clear your cookies.",
              ],
              [
                "**Your light/dark choice**, stored only on your own device.",
                "To show the website in the look you picked. It is never sent to us.",
                "Until you switch back or clear your browser data.",
              ],
              [
                "**What you tell us when you enquire** by phone, WhatsApp or email: your name, phone number or email, your messages, the dates you want, how many people are coming, and anything you choose to tell us about your needs (for example food or mobility).",
                "To answer your enquiry, check availability and arrange your stay. Nothing else.",
                "{{enquiryRetentionMonths}} months after our last message if you do not book. If you book, see the booking row.",
              ],
              [
                "**Booking records**: the name of the guest who booked, contact details, dates, the tent or pandal, the amount and how it was paid.",
                "To provide the stay you booked, and to keep the accounts and tax records the law requires.",
                "{{bookingRetentionYears}} years, because tax and accounting law requires it; then deleted.",
              ],
            ],
          },
          {
            type: "p",
            text: "If a stay needs more personal data (for example identity details that local authorities may ask us to record for guests), we will tell you what, why and for how long **before** we collect it, in a separate notice.",
          },
          {
            type: "p",
            text: "We do not ask for, and you should not send us, bank card numbers, UPI PINs, passwords or one-time codes. We will never ask for them.",
          },
        ],
      },
      {
        id: "legal-basis",
        heading: "On what basis we use it",
        blocks: [
          {
            type: "ul",
            items: [
              "**Technical data and strictly necessary cookies:** legitimate uses allowed by the DPDP Act, because the website cannot be delivered safely without them.",
              "**Enquiries:** you give us the data yourself, for the purpose of asking about a stay (a legitimate use under section 7(a) of the DPDP Act). We use it only for that.",
              "**Bookings:** to provide the service you asked for, and to meet our legal duties (for example tax records).",
              "**Optional cookies or marketing:** only with your consent, which is off until you switch it on. Today we use none.",
            ],
          },
        ],
      },
      {
        id: "sharing",
        heading: "Who else receives it",
        blocks: [
          {
            type: "ul",
            items: [
              "**Our hosting provider**, {{hostingProvider}}, stores and serves the website ({{hostingRegion}}). It processes technical data for us and on our instructions.",
              "**WhatsApp or your phone company**, if you choose to contact us that way. They carry your messages and calls under their own terms and privacy policies. We do not use any chat widget or tracking on this website.",
              "**Government authorities**, only where the law requires us to share data.",
            ],
          },
          {
            type: "p",
            text: "We do not sell personal data, and we do not share it for advertising.",
          },
        ],
      },
      {
        id: "transfers",
        heading: "Transfers outside India",
        blocks: [
          {
            type: "p",
            text: "Our website data is kept with our hosting provider in {{hostingRegion}}. We will not transfer personal data to any country the Central Government restricts under the DPDP Act.",
          },
        ],
      },
      {
        id: "your-rights",
        heading: "Your rights",
        blocks: [
          {
            type: "ul",
            items: [
              "**Access:** ask what personal data we hold about you, what we use it for and who we shared it with.",
              "**Correction and completion:** ask us to fix or complete data that is wrong or incomplete.",
              "**Erasure:** ask us to delete your data. We delete it unless the law requires us to keep it (for example booking and tax records for {{bookingRetentionYears}} years); we tell you which records we must keep.",
              "**Nomination:** name another person to use these rights for you if you die or cannot act.",
              "**Grievance:** complain to our Grievance Officer, free of charge.",
            ],
          },
          {
            type: "p",
            text: "To use a right, write to our Grievance Officer (below). We may ask you to confirm it is really you before we act, so that nobody else can see or change your data. Using your rights is free.",
          },
        ],
      },
      {
        id: "withdraw-consent",
        heading: "Withdrawing consent",
        blocks: [
          {
            type: "p",
            text: "Where we rely on your consent, you can withdraw it at any time, as easily as you gave it. For cookies, use the button below or the **Cookie preferences** link at the bottom of every page. Withdrawal works from that moment; it does not affect what was done before.",
          },
          { type: "cookiePreferences", label: "Cookie preferences" },
        ],
      },
      {
        id: "children",
        heading: "Children",
        blocks: [
          {
            type: "p",
            text: "Bookings are made by adults. We do not knowingly collect personal data from children under 18, and we do not track or target advertising at children. Children may stay with a parent or guardian who has booked; any details about them are given by that adult.",
          },
        ],
      },
      {
        id: "security-breach",
        heading: "Security and data breaches",
        blocks: [
          {
            type: "p",
            text: "We use reasonable security safeguards: HTTPS on every page, strict security headers, access to data only for people who need it, and keeping as little data as we can.",
          },
          {
            type: "p",
            text: "If a personal data breach happens, we will inform the **Data Protection Board of India** and every affected person without delay, as the DPDP Rules 2025 require: what happened, what it means for you, what we are doing, and what you can do.",
          },
        ],
      },
      {
        id: "grievance-officer",
        heading: "Grievance Officer",
        blocks: [
          {
            type: "p",
            text: "Questions, requests or complaints about your personal data go to our Grievance Officer. We acknowledge within **{{ackHours}} hours** and resolve within **{{resolveDays}} days**. See [How to raise a grievance]({{legalBase}}/grievance).",
          },
          { type: "contactCard" },
        ],
      },
      {
        id: "data-protection-board",
        heading: "Complaints to the Data Protection Board",
        blocks: [
          {
            type: "p",
            text: "If you are not satisfied with our answer, you can complain to the **Data Protection Board of India** under the DPDP Act. Please contact our Grievance Officer first, because the Board expects that.",
          },
        ],
      },
      {
        id: "changes",
        heading: "Changes to this notice",
        blocks: [
          {
            type: "p",
            text: "When we change this notice we update the version and date at the top. If a change needs your consent, we will ask for it again; we never treat silence or continued use as consent.",
          },
        ],
      },
    ],
  },
  hi: {
    title: "गोपनीयता सूचना",
    summary:
      "आप बिना कोई व्यक्तिगत जानकारी दिए हमारे टेंट और पंडाल देख सकते हैं। अगर आप ठहरने के बारे में हमें फ़ोन या संदेश करते हैं, तो आपकी बताई जानकारी का उपयोग केवल आपको जवाब देने और वह ठहराव तय करने के लिए होता है। हम व्यक्तिगत जानकारी नहीं बेचते और कोई विज्ञापन या ट्रैकिंग कुकी नहीं लगाते।",
    sections: [
      {
        id: "who-we-are",
        heading: "हम कौन हैं",
        blocks: [
          {
            type: "p",
            text: "यह वेबसाइट **{{orgName}}**, {{orgAddress}} (\"हम\") चलाती है। हम प्रयागराज के माघ मेला क्षेत्र में टेंट और पंडाल किराये पर देते हैं। भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 (\"DPDP अधिनियम\") के तहत यहाँ बताई गई व्यक्तिगत जानकारी के लिए हम **डेटा फ़िड्यूशियरी** हैं: इसका उपयोग क्यों और कैसे हो, यह हम तय करते हैं।",
          },
          {
            type: "p",
            text: "हम एक स्वतंत्र व्यवसाय हैं। हम मेला प्रशासन या कोई सरकारी संस्था नहीं हैं।",
          },
        ],
      },
      {
        id: "data-we-process",
        heading: "हम कौन-सी व्यक्तिगत जानकारी लेते हैं और क्यों",
        blocks: [
          {
            type: "table",
            head: ["व्यक्तिगत जानकारी", "हम इसका उपयोग क्यों करते हैं", "हम इसे कितने समय रखते हैं"],
            rows: [
              [
                "**आपके आने पर तकनीकी जानकारी**: आपका IP पता, ब्राउज़र और डिवाइस का प्रकार, माँगा गया पेज, और तारीख व समय।",
                "आपको माँगे गए पेज भेजने, वेबसाइट सुरक्षित रखने और दुरुपयोग या हमलों की जाँच के लिए।",
                "{{logRetentionDays}} दिन, फिर मिटा दी जाती है। केवल किसी विशेष सुरक्षा घटना की जाँच तक ज़्यादा।",
              ],
              [
                "**आपकी कुकी पसंद**, आपके अपने डिवाइस की एक कुकी में।",
                "यह याद रखने के लिए कि आपने कौन-सी वैकल्पिक कुकी अनुमति दीं या मना कीं।",
                "12 महीने, या जब तक आप उन्हें बदलें या कुकी मिटाएँ।",
              ],
              [
                "**आपकी हल्के/गहरे रूप की पसंद**, केवल आपके अपने डिवाइस पर।",
                "वेबसाइट को आपके चुने रूप में दिखाने के लिए। यह हमें कभी नहीं भेजी जाती।",
                "जब तक आप वापस न बदलें या ब्राउज़र डेटा न मिटाएँ।",
              ],
              [
                "**पूछताछ के समय आप जो बताते हैं** (फ़ोन, WhatsApp या ईमेल पर): आपका नाम, फ़ोन नंबर या ईमेल, आपके संदेश, चाही गई तारीखें, कितने लोग आ रहे हैं, और अपनी ज़रूरतों के बारे में जो आप बताना चाहें (जैसे भोजन या चलने-फिरने से जुड़ी बातें)।",
                "आपकी पूछताछ का जवाब देने, उपलब्धता देखने और आपका ठहराव तय करने के लिए। और किसी काम के लिए नहीं।",
                "बुकिंग न होने पर हमारे आख़िरी संदेश के {{enquiryRetentionMonths}} महीने बाद तक। बुकिंग होने पर बुकिंग वाली पंक्ति देखें।",
              ],
              [
                "**बुकिंग रिकॉर्ड**: बुक करने वाले अतिथि का नाम, संपर्क विवरण, तारीखें, टेंट या पंडाल, राशि और भुगतान का तरीका।",
                "आपका बुक किया ठहराव देने के लिए, और क़ानून के अनुसार ज़रूरी हिसाब-किताब व कर रिकॉर्ड रखने के लिए।",
                "{{bookingRetentionYears}} साल, क्योंकि कर और लेखा क़ानून इसकी माँग करते हैं; फिर मिटा दिए जाते हैं।",
              ],
            ],
          },
          {
            type: "p",
            text: "अगर किसी ठहराव के लिए और व्यक्तिगत जानकारी चाहिए (जैसे पहचान का विवरण जो स्थानीय प्रशासन अतिथियों के लिए दर्ज करने को कह सकता है), तो हम उसे लेने से **पहले** एक अलग सूचना में बताएँगे कि क्या, क्यों और कितने समय के लिए।",
          },
          {
            type: "p",
            text: "हम बैंक कार्ड नंबर, UPI PIN, पासवर्ड या एक बार के कोड (OTP) नहीं माँगते, और आप हमें ये न भेजें। हम इन्हें कभी नहीं माँगेंगे।",
          },
        ],
      },
      {
        id: "legal-basis",
        heading: "हम किस आधार पर इसका उपयोग करते हैं",
        blocks: [
          {
            type: "ul",
            items: [
              "**तकनीकी जानकारी और अनिवार्य कुकी:** DPDP अधिनियम में अनुमत वैध उपयोग, क्योंकि इनके बिना वेबसाइट सुरक्षित रूप से नहीं चल सकती।",
              "**पूछताछ:** आप यह जानकारी ठहरने के बारे में पूछने के उद्देश्य से स्वयं देते हैं (DPDP अधिनियम की धारा 7(क) के तहत वैध उपयोग)। हम इसका उपयोग केवल उसी के लिए करते हैं।",
              "**बुकिंग:** आपकी माँगी सेवा देने के लिए, और अपने क़ानूनी दायित्व (जैसे कर रिकॉर्ड) पूरे करने के लिए।",
              "**वैकल्पिक कुकी या मार्केटिंग:** केवल आपकी सहमति से, जो तब तक बंद रहती है जब तक आप उसे चालू न करें। आज हम ऐसी कोई कुकी उपयोग नहीं करते।",
            ],
          },
        ],
      },
      {
        id: "sharing",
        heading: "और किसे यह जानकारी मिलती है",
        blocks: [
          {
            type: "ul",
            items: [
              "**हमारा होस्टिंग प्रदाता**, {{hostingProvider}}, वेबसाइट को रखता और दिखाता है ({{hostingRegion}})। यह हमारे लिए और हमारे निर्देश पर तकनीकी जानकारी संभालता है।",
              "**WhatsApp या आपकी फ़ोन कंपनी**, अगर आप उस तरीके से हमसे संपर्क करते हैं। वे आपके संदेश और कॉल अपनी शर्तों और गोपनीयता नीति के तहत पहुँचाते हैं। इस वेबसाइट पर हम कोई चैट विजेट या ट्रैकिंग उपयोग नहीं करते।",
              "**सरकारी अधिकारी**, केवल जहाँ क़ानून हमें जानकारी देने को बाध्य करे।",
            ],
          },
          {
            type: "p",
            text: "हम व्यक्तिगत जानकारी नहीं बेचते, और विज्ञापन के लिए इसे साझा नहीं करते।",
          },
        ],
      },
      {
        id: "transfers",
        heading: "भारत के बाहर स्थानांतरण",
        blocks: [
          {
            type: "p",
            text: "हमारी वेबसाइट का डेटा हमारे होस्टिंग प्रदाता के पास {{hostingRegion}} में रहता है। DPDP अधिनियम के तहत केंद्र सरकार जिन देशों पर रोक लगाती है, वहाँ हम व्यक्तिगत जानकारी नहीं भेजेंगे।",
          },
        ],
      },
      {
        id: "your-rights",
        heading: "आपके अधिकार",
        blocks: [
          {
            type: "ul",
            items: [
              "**जानकारी पाना:** पूछें कि आपके बारे में हमारे पास कौन-सी व्यक्तिगत जानकारी है, उसका उपयोग किसलिए होता है और किसके साथ साझा हुई।",
              "**सुधार और पूर्ति:** ग़लत या अधूरी जानकारी ठीक या पूरी करवाएँ।",
              "**मिटाना:** अपनी जानकारी मिटाने को कहें। जब तक क़ानून उसे रखने को न कहे (जैसे बुकिंग और कर रिकॉर्ड {{bookingRetentionYears}} साल तक), हम उसे मिटा देते हैं; जो रिकॉर्ड रखना ज़रूरी है, वह हम बताते हैं।",
              "**नामांकन:** किसी दूसरे व्यक्ति को नामित करें जो आपकी मृत्यु या असमर्थता की स्थिति में आपके लिए ये अधिकार उपयोग करे।",
              "**शिकायत:** हमारे शिकायत अधिकारी से निःशुल्क शिकायत करें।",
            ],
          },
          {
            type: "p",
            text: "किसी अधिकार के उपयोग के लिए हमारे शिकायत अधिकारी (नीचे) को लिखें। कार्रवाई से पहले हम पुष्टि कर सकते हैं कि अनुरोध सच में आपका है, ताकि कोई और आपकी जानकारी न देख या बदल सके। अधिकारों का उपयोग निःशुल्क है।",
          },
        ],
      },
      {
        id: "withdraw-consent",
        heading: "सहमति वापस लेना",
        blocks: [
          {
            type: "p",
            text: "जहाँ हम आपकी सहमति पर निर्भर हैं, आप उसे कभी भी उतनी ही आसानी से वापस ले सकते हैं जितनी आसानी से दी थी। कुकी के लिए नीचे का बटन या हर पेज के नीचे **कुकी प्राथमिकताएँ** लिंक उपयोग करें। वापसी उसी पल से लागू होती है; पहले हुए काम पर इसका असर नहीं पड़ता।",
          },
          { type: "cookiePreferences", label: "कुकी प्राथमिकताएँ" },
        ],
      },
      {
        id: "children",
        heading: "बच्चे",
        blocks: [
          {
            type: "p",
            text: "बुकिंग वयस्क करते हैं। हम जानबूझकर 18 वर्ष से कम उम्र के बच्चों की व्यक्तिगत जानकारी नहीं लेते, और बच्चों को ट्रैक नहीं करते या उन्हें लक्षित विज्ञापन नहीं दिखाते। बच्चे बुकिंग करने वाले माता-पिता या अभिभावक के साथ ठहर सकते हैं; उनके बारे में कोई भी विवरण वही वयस्क देते हैं।",
          },
        ],
      },
      {
        id: "security-breach",
        heading: "सुरक्षा और डेटा उल्लंघन",
        blocks: [
          {
            type: "p",
            text: "हम उचित सुरक्षा उपाय अपनाते हैं: हर पेज पर HTTPS, कड़े सुरक्षा हेडर, जानकारी तक केवल ज़रूरी लोगों की पहुँच, और कम से कम जानकारी रखना।",
          },
          {
            type: "p",
            text: "अगर व्यक्तिगत डेटा का उल्लंघन होता है, तो DPDP नियम 2025 के अनुसार हम बिना देरी **भारतीय डेटा संरक्षण बोर्ड** और हर प्रभावित व्यक्ति को बताएँगे: क्या हुआ, आपके लिए इसका क्या अर्थ है, हम क्या कर रहे हैं, और आप क्या कर सकते हैं।",
          },
        ],
      },
      {
        id: "grievance-officer",
        heading: "शिकायत अधिकारी",
        blocks: [
          {
            type: "p",
            text: "आपकी व्यक्तिगत जानकारी से जुड़े प्रश्न, अनुरोध या शिकायतें हमारे शिकायत अधिकारी को भेजें। हम **{{ackHours}} घंटे** में पावती देते हैं और **{{resolveDays}} दिन** में समाधान करते हैं। देखें [शिकायत कैसे करें]({{legalBase}}/grievance)।",
          },
          { type: "contactCard" },
        ],
      },
      {
        id: "data-protection-board",
        heading: "डेटा संरक्षण बोर्ड से शिकायत",
        blocks: [
          {
            type: "p",
            text: "अगर आप हमारे उत्तर से संतुष्ट नहीं हैं, तो DPDP अधिनियम के तहत **भारतीय डेटा संरक्षण बोर्ड** से शिकायत कर सकते हैं। कृपया पहले हमारे शिकायत अधिकारी से संपर्क करें, क्योंकि बोर्ड इसकी अपेक्षा करता है।",
          },
        ],
      },
      {
        id: "changes",
        heading: "इस सूचना में बदलाव",
        blocks: [
          {
            type: "p",
            text: "इस सूचना में बदलाव होने पर हम ऊपर संस्करण और तारीख बदलते हैं। अगर किसी बदलाव के लिए आपकी सहमति चाहिए, तो हम फिर से पूछेंगे; चुप्पी या लगातार उपयोग को हम कभी सहमति नहीं मानते।",
          },
        ],
      },
    ],
  },
};

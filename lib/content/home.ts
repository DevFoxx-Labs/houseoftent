/**
 * Landing-page copy (docs/design/DESIGN.md §4). All text in one file so the page components
 * hold no copy. Section ids are the in-page anchors used by the header nav.
 *
 * Voice: warm, respectful, plain. We invite guests to live ALONGSIDE Kalpvasis; we never
 * claim a guest "becomes" a Kalpvasi or sell the vow. Kalpvas facts match the Magh Mela
 * site's Kalpvas guide (traditionally Paush Purnima to Maghi Purnima).
 */
import {
  CheckmarkBadge01Icon,
  Fire02Icon,
  HandPrayerIcon,
  Leaf01Icon,
  Message01Icon,
  Moon02Icon,
  MusicNote01Icon,
  Plant02Icon,
  SunriseIcon,
  SunsetIcon,
  TentIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { photos, type PhotoKey } from "./photos.ts";
import { season } from "./season.ts";

type Icon = IconSvgElement;

export const SECTION_IDS = {
  stays: "stays",
  experience: "experience",
  day: "a-day-here",
  booking: "how-to-book",
  faq: "questions",
  enquire: "enquire",
} as const;

export const nav = [
  { label: "Our tents", href: `#${SECTION_IDS.stays}` },
  { label: "The experience", href: `#${SECTION_IDS.experience}` },
  { label: "A day here", href: `#${SECTION_IDS.day}` },
  { label: "How to book", href: `#${SECTION_IDS.booking}` },
  { label: "Questions", href: `#${SECTION_IDS.faq}` },
];

export const hero = {
  eyebrow: `Magh Mela ${season.year} · Prayagraj`,
  title: "Live the Mela the way Kalpvasis do",
  subtitle:
    "Stay in a real canvas tent on the Sangam sands. Wake before dawn for the river, sit in satsang by day, and watch the lamps lit at dusk, among families who have kept this vow for generations.",
  primary: { label: "See our tents & pandals", href: `#${SECTION_IDS.stays}` },
  secondary: { label: "Ask about a stay", href: `#${SECTION_IDS.enquire}` },
  location: "Magh Mela area, Prayagraj",
  /**
   * Carousel slides (DESIGN.md §4.2). Slide 1 is the LCP image (preloaded). `phone` = a portrait
   * crop for < 768 px; without it the wide photo is cropped from the centre.
   */
  slides: [
    { photo: "heroWide", phone: "heroPhone", label: "Dawn in the camp" },
    { photo: "heroView", label: "The view from your tent" },
    { photo: "heroRiver", phone: "heroRiverPhone", label: "Tents by the river" },
    { photo: "heroDusk", phone: "dayNight", label: "Lanterns at dusk" },
  ] satisfies { photo: PhotoKey; phone?: PhotoKey; label: string }[],
  carousel: {
    label: "Photos of our camp",
    choose: "Choose a photo",
    slideOf: "Photo {n} of {total}",
    previous: "Previous photo",
    next: "Next photo",
    pause: "Pause slideshow",
    play: "Play slideshow",
    upNext: "Up next",
    illustrative: "Illustrative image",
  },
};

export const promises: { icon: Icon; title: string; body: string }[] = [
  { icon: TentIcon, title: "Inside the Mela", body: "Real tents on the Mela sands, not a hotel in the city" },
  { icon: Leaf01Icon, title: "Simple, sattvik living", body: "The Kalpvasi way: plain food, early mornings, quiet nights" },
  { icon: SunriseIcon, title: "The river at dawn", body: "Walk to the Sangam before sunrise, as Kalpvasis do" },
  { icon: CheckmarkBadge01Icon, title: "Written confirmation", body: "Pay only after we confirm your stay in writing" },
];

export const experience = {
  eyebrow: "The experience",
  title: "Not a hotel. A way of life, for a few days.",
  paragraphs: [
    "Every year, through the month of Magh, thousands of families leave their homes to live on the banks of the Sangam. They are **Kalpvasis**: from Paush Purnima to Maghi Purnima they live in simple tents, bathe in the river before sunrise, eat simple food and spend their days in prayer, katha and satsang.",
    "Most visitors only pass through. Our tents let you **stay** — for a few nights or longer — inside the same camps, by the same rhythm. You don't have to keep the vow. You only have to live gently beside the people who do.",
  ],
  points: [
    "No special knowledge needed: we explain the day when you arrive",
    "Stay a few nights or through a bathing day",
    "For families, elders, seekers and curious travellers alike",
  ],
  photos: ["experienceTent", "experienceRiver"] as PhotoKey[],
  /** Round badge on the photo collage (three short lines). */
  badge: ["Live", "alongside", "Kalpvasis"],
  /** Floating chip on the collage. Traditional span of Kalpvas (same as the Magh Mela site's guide). */
  monthChip: { label: "The Kalpvas month", value: "Paush Purnima to Maghi Purnima" },
};

/** Scroll-linked word ribbon between "the experience" and the listing. Decorative (aria-hidden). */
export const ribbon = {
  words: ["Kalpvas", "Sangam", "Satsang", "Canvas & lanterns", "Bhandara", "Aarti", "Katha", "Simple living"],
};

export const staysIntro = {
  eyebrow: "Our tents & pandals",
  title: "Choose where you'll stay",
  body: "Tents for individuals and families, and pandals for groups, satsang and bhandara. Tell us your dates and how many of you are coming, and we will confirm what is free.",
  unconfirmedNote:
    "We are finalising our camp for the {year} Mela. Sizes, inclusions and prices are confirmed when you enquire.",
  priceOnRequest: "Price on request",
  perNight: "per night",
  askCta: "Ask about this",
  tentsHeading: "Tents",
  pandalsHeading: "Pandals",
};

export const day = {
  eyebrow: "A day here",
  title: "The Kalpvasi rhythm you'll live alongside",
  body: "There is no programme to follow. This is how the day moves around you in a Kalpvasi camp — join in as much or as little as you wish.",
  /** Shown under the intro while the day photos are AI-made (they are decorative, so no per-photo tag). */
  imageNote: "Illustrative images",
  moments: [
    {
      time: "Before dawn",
      icon: SunriseIcon,
      title: "The first dip",
      body: "In the cold and the mist, the camp walks to the river for a bath before sunrise and offers water to the rising sun.",
      photo: "dayDawn" as PhotoKey,
    },
    {
      time: "Morning",
      icon: Plant02Icon,
      title: "Puja at the tent",
      body: "Many Kalpvasis keep a tulsi plant and a patch of barley sown on the first day, tended through the month.",
      photo: "dayMorning" as PhotoKey,
    },
    {
      time: "Midday",
      icon: MusicNote01Icon,
      title: "Katha and satsang",
      body: "Discourses, bhajans and readings fill the pandals of the camps. Sit at the back and listen.",
      photo: "dayMidday" as PhotoKey,
    },
    {
      time: "Evening",
      icon: SunsetIcon,
      title: "Lamps at the river",
      body: "As the sun sets, aarti lamps are raised at the ghats and small leaf-bowl diyas float out on the water.",
      photo: "dayEvening" as PhotoKey,
    },
    {
      time: "Night",
      icon: Moon02Icon,
      title: "Quiet under canvas",
      body: "The camp settles early. Lanterns glow through the tents, and the day starts again long before light.",
      photo: "dayNight" as PhotoKey,
    },
  ],
};

/** River band between "A day here" and "How to book" (components/home/river-flow.tsx). */
export const river = {
  eyebrow: "Triveni Sangam",
  line: "Where the Ganga, the Yamuna and the unseen Saraswati meet",
  pause: "Pause the river animation",
  play: "Play the river animation",
  soundOn: "Play the sound of the river",
  soundOff: "Turn off the river sound",
};

export const booking = {
  eyebrow: "How to book",
  title: "Four simple steps",
  body: "No forms, no app. Just a conversation with us, and a written confirmation before you pay anything.",
  stepLabel: "Step",
  steps: [
    { icon: TentIcon, title: "Choose", body: "Pick a tent or pandal and the dates you want." },
    { icon: Message01Icon, title: "Message us", body: "Call or WhatsApp us on the numbers on this page. Tell us your dates and group size." },
    { icon: CheckmarkBadge01Icon, title: "Get it in writing", body: "We confirm the stay, dates and amount in writing, with payment details in our business name." },
    { icon: HandPrayerIcon, title: "Arrive", body: "We share the camp location and how to reach it, including on bathing days when roads close." },
  ],
  safety: {
    photo: "safetyStill" as PhotoKey,
    eyebrow: "Before you pay",
    title: "Keep your money safe",
    rules: ["Our numbers only", "Written confirmation first", "Business account only"],
    body: "Every Mela, fake pages sell tents that don't exist. Book only through the numbers on this website, pay only after a written confirmation, and never pay a personal account because of a social-media message. If you are cheated, call **1930** or report at [cybercrime.gov.in](https://cybercrime.gov.in).",
  },
};

export const ways = {
  eyebrow: "Living by the Mela's ways",
  title: "What we ask of our guests",
  body: "The camps around you are homes and places of worship for the month. These simple customs keep it that way.",
  items: [
    { icon: Leaf01Icon, text: "Sattvik food only. No alcohol, meat, eggs or tobacco in the camp." },
    { icon: Moon02Icon, text: "Quiet after dark, so others can rise before dawn." },
    { icon: HandPrayerIcon, text: "Modest clothes, and ask before you photograph anyone." },
    { icon: Fire02Icon, text: "No open fires or heaters inside tents. Use only what the camp provides." },
  ],
  pack: {
    title: "What to bring",
    items: [
      "Warm layers, a cap and socks: January nights by the river are cold",
      "A torch, a water bottle and a small towel",
      "Comfortable shoes for long walks on sand — on bathing days vehicles stop far from the river",
      "Your regular medicines",
    ],
  },
};

export const faq = {
  eyebrow: "Questions",
  title: "Before you come",
  help: {
    title: "Still have a question?",
    body: "Ask us directly. We would rather answer now than have you guess.",
    cta: { label: "Ask us", href: `#${SECTION_IDS.enquire}` },
  },
  items: [
    {
      q: "Do I have to keep the Kalpvas vow?",
      a: "No. Kalpvas is a personal vow and our guests are not asked to take it. You live alongside Kalpvasi families and follow the camp's customs: simple food, early mornings, quiet nights.",
    },
    {
      q: "When can I stay?",
      a: `During the Magh Mela ${season.year}. Kalpvas traditionally runs from Paush Purnima to Maghi Purnima; the Mela's dates are notified by the Mela administration each year. Tell us the dates you want and we will confirm what is free.`,
    },
    {
      q: "How cold does it get?",
      a: "Very cold at night and before dawn, especially near the river in January. Bring proper warm clothes. Tell us if anyone in your group is elderly or unwell, so we can suggest the right tent.",
    },
    {
      q: "Can we come on a main bathing day?",
      a: "Yes, but plan for it. On the main snan days, vehicles are stopped far from the Mela and you may walk several kilometres. Arriving a day early is easier.",
    },
    {
      q: "Can I bring my children or elderly parents?",
      a: "Families are welcome. Tell us who is coming when you enquire, and we will suggest the right tent and the easiest way to reach the camp.",
    },
    {
      q: "How do I know I am really talking to you?",
      a: "Our only numbers are the ones on this website. A booking is real only when we confirm it to you in writing, with payment details in our business name.",
    },
  ],
};

export const enquire = {
  eyebrow: "Enquire",
  title: "Ask us about a stay",
  body: "Tell us the dates, how many of you are coming and the tent or pandal you'd like. We reply personally.",
  call: "Call us",
  whatsapp: "WhatsApp us",
  hoursLabel: "We answer",
  /** "How we work" cards beside the enquiry text. */
  methods: [
    { icon: WhatsappIcon, title: "WhatsApp", body: "Tell us your dates and group size" },
    { icon: Message01Icon, title: "A personal reply", body: "From our booking desk, not a bot" },
    { icon: CheckmarkBadge01Icon, title: "In writing", body: "Stay, dates and amount confirmed before you pay" },
  ],
  closedTitle: "Enquiries open soon",
  closedBody: `We are preparing our camp for the Magh Mela ${season.year}. Our phone and WhatsApp numbers will appear here as soon as bookings open.`,
  privacy:
    "When you call or message us, we use what you tell us only to answer you and arrange your stay. See our [Privacy Notice](/legal/privacy).",
  whatsappMessage: (stay?: string) =>
    stay
      ? `Namaste! I would like to ask about the ${stay} for the Magh Mela ${season.year}. Dates: … Number of people: …`
      : `Namaste! I would like to ask about a stay at the Magh Mela ${season.year}. Dates: … Number of people: …`,
};

export const closing = {
  title: "Come for the river. Stay for the rhythm.",
  body: "A few nights under canvas at the Sangam, among people who have come here every Magh for generations.",
  cta: { label: "Find your tent", href: `#${SECTION_IDS.stays}` },
  photo: "closing" as PhotoKey,
};

export const footer = {
  mission:
    "Tents and pandals inside the Magh Mela at Prayagraj, for visitors who want to live the Mela, not just visit it.",
  colStay: "Your stay",
  colTrust: "Trust & privacy",
  privacy: "Privacy Notice",
  terms: "Terms of Service",
  cookies: "Cookie Policy",
  grievance: "Grievances & privacy requests",
  hindi: "कानूनी सूचनाएँ (हिन्दी)",
  cookiePreferences: "Cookie preferences",
  disclaimer: "An independent business. Not the Magh Mela administration or a government body.",
};

/** Used by the image-prompt check: every slot referenced on the page exists. */
export const referencedPhotos: PhotoKey[] = [
  ...hero.slides.flatMap((s) => ("phone" in s && s.phone ? [s.photo, s.phone] : [s.photo])),
  ...experience.photos,
  ...day.moments.map((m) => m.photo),
  booking.safety.photo,
  closing.photo,
];

export { photos };

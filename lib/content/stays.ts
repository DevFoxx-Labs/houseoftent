/**
 * Our tents and pandals — the listing on the landing page (PRD §6.3, docs/features/stays-listing.md).
 *
 * THESE ARE BUSINESS FACTS. Names, sizes, inclusions and prices come from the owner.
 * Until the owner confirms a listing (`confirmed: false`), the page shows a note that sizes
 * and inclusions are confirmed on enquiry. `sleeps` and `pricePerNightPaise` stay null
 * until the owner gives real numbers: the card then hides the size and says "Price on request".
 * Money is stored in paise (integer), never as a float.
 */
import type { PhotoKey } from "./photos.ts";

export type StayKind = "tent" | "pandal";

/** "enquire" until live availability exists (PRD phase 2). */
export type Availability = "enquire" | "available" | "few-left" | "full";

export type Stay = {
  slug: string;
  kind: StayKind;
  name: string;
  /** One line under the name. */
  tagline: string;
  description: string;
  /** What the guest gets, 3–5 short items. */
  includes: string[];
  /** Guests it sleeps (tents) or seats (pandals). null = not confirmed yet. */
  sleeps: { min: number; max: number } | null;
  /** Price per night in paise. null = "Price on request". */
  pricePerNightPaise: number | null;
  availability: Availability;
  photo: PhotoKey;
  /** False until the owner has checked every word of this listing. */
  confirmed: boolean;
};

export const stays: Stay[] = [
  {
    slug: "kalpvasi-kutir",
    kind: "tent",
    name: "Kalpvasi Kutir",
    tagline: "The tent a Kalpvasi family keeps for the month",
    description:
      "A traditional canvas tent, pitched the way Kalpvasi families pitch theirs: straw on the sand, a cotton durrie over it, and bedding on the floor. The closest you can come to living the vow without taking it.",
    includes: [
      "Straw and durrie floor with floor bedding and warm quilts",
      "Lantern and a tulsi pot at the door",
      "Shared washrooms and drinking water in the camp",
    ],
    sleeps: null,
    pricePerNightPaise: null,
    availability: "enquire",
    photo: "kalpvasiKutir",
    confirmed: false,
  },
  {
    slug: "parivar-tent",
    kind: "tent",
    name: "Parivar Tent",
    tagline: "Room for the whole family, the same simple life",
    description:
      "A larger canvas tent for families and elders who want the Kalpvasi rhythm with a little more room: raised wooden takhts instead of floor bedding, and space to sit together at the door in the evening.",
    includes: [
      "Wooden takhts with mattresses and warm quilts",
      "Sitting space at the tent door",
      "Shared washrooms and drinking water in the camp",
    ],
    sleeps: null,
    pricePerNightPaise: null,
    availability: "enquire",
    photo: "parivarTent",
    confirmed: false,
  },
  {
    slug: "satsang-pandal",
    kind: "pandal",
    name: "Satsang Pandal",
    tagline: "For katha, kirtan and satsang",
    description:
      "A large covered pandal for your group's katha, bhajan-kirtan or satsang during the Mela, with durrie seating for listeners and a raised manch at the front.",
    includes: ["Durrie seating", "Raised manch (stage)", "Lighting for evening programmes"],
    sleeps: null,
    pricePerNightPaise: null,
    availability: "enquire",
    photo: "satsangPandal",
    confirmed: false,
  },
  {
    slug: "sangat-pandal",
    kind: "pandal",
    name: "Sangat Pandal",
    tagline: "A group stays together, as pilgrims always have",
    description:
      "A covered pandal where a group, a village sangat or a satsang mandali stays together: straw and durries laid out in rows, the way large groups of pilgrims have stayed at the Mela for generations.",
    includes: ["Straw and durrie floor laid in rows", "Quilts for every guest", "Shared washrooms and drinking water in the camp"],
    sleeps: null,
    pricePerNightPaise: null,
    availability: "enquire",
    photo: "sangatPandal",
    confirmed: false,
  },
  {
    slug: "bhandara-pandal",
    kind: "pandal",
    name: "Bhandara Pandal",
    tagline: "Serve a bhandara at the Mela",
    description:
      "A covered pandal for a bhandara or community meal: long rows of mats for seating and a covered serving area, for families and groups who wish to feed pilgrims during the Mela.",
    includes: ["Rows of seating mats", "Covered serving area", "Space for your cooks and helpers"],
    sleeps: null,
    pricePerNightPaise: null,
    availability: "enquire",
    photo: "bhandaraPandal",
    confirmed: false,
  },
];

export const STAY_KIND_LABEL: Record<StayKind, string> = { tent: "Tent", pandal: "Pandal" };

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  enquire: "Ask for dates",
  available: "Available",
  "few-left": "Few left",
  full: "Full for the season",
};

/** "₹2,500" from paise; null when there is no confirmed price. */
export function formatPrice(paise: number | null): string | null {
  if (paise === null) return null;
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    Math.round(paise / 100),
  );
}

/** "Sleeps 2–4" / "Seats 80–120"; null when not confirmed. */
export function capacityLabel(stay: Stay): string | null {
  if (!stay.sleeps) return null;
  const verb = stay.kind === "tent" ? "Sleeps" : "Up to";
  const { min, max } = stay.sleeps;
  const range = min === max ? `${max}` : `${min}–${max}`;
  return stay.kind === "tent" ? `${verb} ${range}` : `${verb} ${max} people`;
}

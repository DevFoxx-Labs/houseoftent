/**
 * Every photo slot on the landing page, keyed by the prompt ID in docs/design/image-prompts.md.
 *
 * `src: null` = no image yet: the page shows a warm canvas-coloured placeholder of the same
 * size (no layout shift), and in development a small label with the prompt ID.
 * To add a photo: generate it from the prompt with that ID, save the web master in
 * `assets/photos/` (see the doc §2 for sizes), import it here and put the import in `src`.
 *
 * `illustrative: true` = AI-made or staged. The page then captions it "Illustrative image",
 * because a guest must never mistake an AI picture for our real tent (Terms §listings).
 */
import type { StaticImageData } from "next/image";
// Web masters built by scripts/images/optimise-photos.py from the originals in assets/images/.
import L01 from "../../assets/photos/HT-L01.webp";
import L01m from "../../assets/photos/HT-L01m.webp";
import L02 from "../../assets/photos/HT-L02.webp";
import L03 from "../../assets/photos/HT-L03.webp";
import L04 from "../../assets/photos/HT-L04.webp";
import S01 from "../../assets/photos/HT-S01.webp";
import S02 from "../../assets/photos/HT-S02.webp";
import S03 from "../../assets/photos/HT-S03.webp";
import S04 from "../../assets/photos/HT-S04.webp";
import S05 from "../../assets/photos/HT-S05.webp";
import D01 from "../../assets/photos/HT-D01.webp";
import D02 from "../../assets/photos/HT-D02.webp";
import D03 from "../../assets/photos/HT-D03.webp";
import D04 from "../../assets/photos/HT-D04.webp";
import D05 from "../../assets/photos/HT-D05.webp";
import G01 from "../../assets/photos/HT-G01.webp";
import G02 from "../../assets/photos/HT-G02.webp";
import G03 from "../../assets/photos/HT-G03.webp";
import W02 from "../../assets/photos/HT-W02.webp";
import G04 from "../../assets/photos/HT-G04.webp";
import B04 from "../../assets/photos/HT-B04.webp";
import R01 from "../../assets/photos/HT-R01.webp";

/**
 * Twilight camp cut at the tents' base line (HT-R01, from the L04 original): the river bank is
 * the image's bottom edge. Used by the realistic river (RIVER_VARIANT=photo). AI-made.
 */
export const riverScene = R01;

/** Canvas-stripe texture tile (HT-B04), shown faint behind bands. Decorative, not a photo slot. */
export const canvasPattern = B04;

export type PhotoSlot = {
  id: string;
  src: StaticImageData | null;
  alt: string;
  illustrative: boolean;
};

/** Every image today is AI-made (2026-12-22), so every slot is `illustrative: true`. */
const slot = (id: string, alt: string, src: StaticImageData | null = null): PhotoSlot => ({
  id,
  src,
  alt,
  illustrative: true,
});

export const photos = {
  heroWide: slot(
    "HT-L01",
    "An elderly couple in shawls walking between rows of white canvas tents with saffron flags towards the river at sunrise.",
    L01,
  ),
  heroPhone: slot("HT-L01m", "A couple walking down a sand lane between canvas tents towards the river at sunrise.", L01m),
  experienceTent: slot(
    "HT-L02",
    "Inside a canvas tent: bedding and quilts on a striped durrie, a brass lota and a lantern, the door open to the misty river.",
    L02,
  ),
  experienceRiver: slot("HT-L03", "Two pilgrims standing in the river at dawn, offering water to the rising sun.", L03),
  // Hero carousel slides 2–4 (slide 1 = heroWide / heroPhone).
  heroView: slot("HT-G02", "The open door of a canvas tent framing the misty river at sunrise, a lantern hanging above.", G02),
  heroRiver: slot("HT-G01", "A row of white canvas tents with saffron flags along the river at sunrise.", G01),
  heroRiverPhone: slot("HT-G03", "Canvas tents with saffron flags and a lantern beside a tulsi pot at golden hour.", G03),
  heroDusk: slot("HT-L04", "A tent camp glowing with lanterns along the river at dusk, flags against an orange sky.", L04),
  closing: slot("HT-W02", "", W02),
  safetyStill: slot("HT-G04", "A phone, a folded receipt, a brass lota and marigolds on a striped mat.", G04),
  dayDawn: slot("HT-D01", "Pilgrims in shawls walking to the river with lamps in the pre-dawn fog.", D01),
  dayMorning: slot("HT-D02", "A woman watering a tulsi plant beside sprouting barley outside a tent.", D02),
  dayMidday: slot("HT-D03", "Listeners seated on durries inside a pandal during a katha.", D03),
  dayEvening: slot("HT-D04", "An aarti lamp raised at the riverside at dusk, diyas on the water.", D04),
  dayNight: slot("HT-D05", "Canvas tents glowing with lantern light under a crescent moon.", D05),
  kalpvasiKutir: slot("HT-S01", "A canvas tent with a red border, its door open to floor bedding, a tulsi pot beside it.", S01),
  parivarTent: slot("HT-S02", "Inside a family tent: wooden takhts with mattresses and quilts on a durrie floor.", S02),
  satsangPandal: slot("HT-S03", "A large canvas pandal with rows of durries and a draped manch at the front.", S03),
  sangatPandal: slot("HT-S04", "A long covered pandal with rows of bedding on straw and durries, lanterns overhead.", S04),
  bhandaraPandal: slot("HT-S05", "A covered pandal with long rows of mats and leaf plates, serving vessels at the side.", S05),
} satisfies Record<string, PhotoSlot>;

export type PhotoKey = keyof typeof photos;

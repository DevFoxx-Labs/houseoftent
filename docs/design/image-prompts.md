# Image & graphics prompts — House of Tent

Ready-to-paste prompts for the **photos and graphics** of the House of Tent website, WhatsApp
catalogue and social media (ChatGPT / GPT-Image, Gemini / Imagen, Flux, Midjourney, Firefly…).
Same method as the Magh Mela site: **each grey block is complete** — scene, style, what to avoid
and the size are all inside it. Copy one block, paste it, generate. Nothing to add.

Updated 2026-12-22.

> **Status 2026-12-22:** all 27 images generated (AI). The page slots are wired
> (`scripts/images/optimise-photos.py` MAP). The **hero carousel** uses L01/L01m (slide 1),
> G02 (slide 2), G01 + G03 phone crop (slide 3), L04 + D05 phone crop (slide 4); the closing
> banner uses W02. G01 is also the Open Graph image (`app/opengraph-image.jpg`, no text overlay yet).
> G01/G02/G03 were made as sharing backgrounds, so for sharper hero slides regenerate them as
> 16:9 2560×1440 (desktop) + 4:5 1080×1350 (phone) without the "empty area for text" instruction. Not generated: **B02** (tent-door logo concept;
> a second tent-and-sun variant came back instead) and **P01** (camp gate banner). Every image is
> AI-made, so all slots stay `illustrative: true` — **S01–S05 still need real photos before bookings.**

> **Read before you generate**
> - **AI pictures are mood images, not proof.** A guest books *our* tent from the picture. So the
>   **listing photos (S01–S05) must be real photos of our real tents and pandals before we take a
>   single booking** (Terms §Listings; showing an AI tent as ours would mislead a buyer). Use the
>   S-prompts only as a brief for the photographer, or as a placeholder on a staging site.
> - Hero, experience and "A day here" pictures may stay AI-made for a while. The page then
>   labels them **"Illustrative image"** automatically (`illustrative: true` in `lib/content/photos.ts`).
> - Never present an AI image as a real person or a real guest. No identifiable faces of real
>   Kalpvasis without their written consent (DPDP; DESIGN.md §3.6).
> - Save each image with its **ID as the file name** (e.g. `HT-L01.png`) — see §2.

## 1. How many images

| Area | Slots | Where it shows | Priority |
|---|---|---|---|
| Landing — hero | **L01** desktop + **L01m** phone | First screen; L01 is the LCP image | Now |
| Landing — the experience | **L02**, **L03** | "Not a hotel" section | Now |
| Landing — our tents & pandals | **S01–S05** | One per listing card | **Real photos before launch** |
| Landing — a day here | **D01–D05** | Five moments, dawn to night | Now |
| Landing — closing banner | **L04** | Full-width band at the end | Now |
| Brand | **B01–B03** logo concepts, **B04** pattern | Logo → brand kit → favicon, app icons | Before launch |
| Sharing | **G01** Open Graph / WhatsApp link preview, **G02–G04** social | Link previews, Instagram, WhatsApp | Before launch |
| WhatsApp Business | **W01** profile, **W02** catalogue cover | WhatsApp Business profile and catalogue | Before launch |
| Print | **P01** camp gate banner, **P02** tent number plate | At the camp | Before the season |
| **Total** | **≈ 29** | | |

## 2. After generating — how an image gets onto the page

1. Put the original (PNG/JPG) in `assets/images/` (any file name).
2. In `scripts/images/optimise-photos.py`, point the slot's `MAP` entry at that file name, then run
   `python -I scripts/images/optimise-photos.py` (needs Pillow). It writes web masters to
   `assets/photos/<ID>.webp` at the sizes below (WebP q85, at most 2× the largest display size).
   Keep big originals **out of git** (they are ignored; back them up elsewhere).
3. In `lib/content/photos.ts`, the slot imports `assets/photos/<ID>.webp` (already wired for all 15 page slots). For a new slot:
   ```ts
   import heroWide from "@/assets/photos/HT-L01.webp";
   heroWide: { ...slot("HT-L01", "…alt…"), src: heroWide },
   ```
   Set `illustrative: false` **only** for real photographs.
4. Check the `alt` text still describes the picture, and look at the brightest part under the
   text scrim (hero, closing banner): white text must stay readable.
5. `pnpm check` (fails if a slot has no prompt here) and look at the page at 320 px and 1440 px.

| ID | Ratio | Generate at | Web master width |
|---|---|---|---|
| L01 | 16:9 | 2560×1440 | 1672 (= top `deviceSizes`) |
| L01m | 4:5 | 1080×1350 | 1080 |
| L02 | 4:5 | 1200×1500 | 900 |
| L03 | 3:4 | 900×1200 | 700 |
| L04 | 21:9 | 2520×1080 | 1672 |
| S01–S05 | 4:3 | 1600×1200 | 1000 |
| D01–D05 | 1:1 | 1200×1200 (bigger is better: shown full-screen) | 1254 (full source) |

## 3. Landing page

#### HT-L01 · Hero — desktop (the LCP image)
File: `assets/images/HT-L01.png`

```text
Wide sunrise view across a Kalpvasi tent camp on the Sangam sandbank at Prayagraj. In the left third, an elderly couple in woollen shawls, seen from behind, walk along a sand lane between rows of white canvas tents with terracotta-red borders and small saffron flags on bamboo poles, towards the river. A brass lota in the man's hand. Thin wood smoke and winter mist over the river beyond, the low sun just above the horizon, long warm light on the canvas. Keep the main subject inside the central horizontal band so a very wide crop still works, and keep the left half of the frame calm and slightly darker for a headline. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 16:9 landscape, 2560×1440 pixels.
```

#### HT-L01m · Hero — phone
File: `assets/images/HT-L01m.png`

```text
Vertical view down a sand lane between rows of white canvas Kalpvasi tents with terracotta-red borders and small saffron flags at sunrise, an elderly couple in shawls walking away from the camera in the upper-middle of the frame, mist over the river at the end of the lane, low warm sun. Keep the bottom 45% of the frame calm and slightly darker for a headline and two buttons. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1080×1350 pixels.
```

#### HT-L02 · The experience — inside a Kalpvasi tent
File: `assets/images/HT-L02.png`

```text
Inside a simple Kalpvasi canvas tent in the morning: dry straw spread on the sand under a striped cotton durrie, folded quilts and a rolled bedding, a brass lota, a small steel plate, a hurricane lantern hanging from the tent pole, a string of rudraksha beads on a folded shawl. The door flap is tied open to soft morning light and a glimpse of a tulsi plant in a clay pot outside. No people. Calm, honest, uncluttered. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:5 portrait, 1200×1500 pixels.
```

#### HT-L03 · The experience — dawn at the river
File: `assets/images/HT-L03.png`

```text
A pilgrim in a white dhoti and a woman in a shawl standing waist-deep in the river at dawn, backs to the camera, offering water from brass lotas to the rising sun, thin mist on the water, a few wooden boats far behind, white gulls in the sky. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 3:4 portrait, 900×1200 pixels.
```

#### HT-L04 · Closing banner — tents at dusk
File: `assets/images/HT-L04.png` · Shown under a dark scrim; keep it simple.

```text
Very wide panoramic view of a tent camp on the Sangam sands at dusk: rows of white canvas tents glowing warm from lanterns inside, tall saffron flags on bamboo poles silhouetted against an indigo-to-orange sky, thin mist and wood smoke over the sand, the dark river and a lit pontoon bridge far in the distance. All the interest in a horizontal band across the middle of the frame. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 21:9 ultra-wide landscape, 2520×1080 pixels.
```

## 4. Our tents & pandals — listing cards

> **Shot list first, AI second.** These five describe *our* product. Hand them to the
> photographer as the brief (same angle, light and framing for all five so the cards look like a
> set): eye level, 35 mm, morning light, door or front open, nobody posing, nothing staged that
> the guest won't actually get. Use the AI version only on staging until the real photo exists.

#### HT-S01 · Kalpvasi Kutir
File: `assets/images/HT-S01.png`

```text
Front view of a single traditional Kalpvasi canvas tent on the Sangam sands in the morning: white canvas with a terracotta-red border, door flap tied open showing straw and a striped durrie inside with floor bedding and folded quilts, a tulsi plant in a clay pot and a small patch of sprouting barley beside the door, a hurricane lantern on the tent pole, a neighbouring tent partly visible at the edge. No people. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

#### HT-S02 · Parivar Tent
File: `assets/images/HT-S02.png`

```text
Interior of a larger family canvas tent at the Magh Mela in soft morning light: three simple wooden takhts with thin cotton mattresses and warm quilts, a durrie on the floor, a low wooden stool with a brass lota and steel tumblers, a hurricane lantern on the centre pole, the wide door flap open to the sand lane outside. Clean, simple, homely. No people. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

#### HT-S03 · Satsang Pandal
File: `assets/images/HT-S03.png`

```text
Inside a large canvas pandal at the Magh Mela, empty and ready for a satsang: striped cotton durries laid in long rows on the sand, a low raised manch at the front draped in saffron and maroon cloth with a small wooden chowki, marigold garlands hanging from the bamboo frame, warm side light through the canvas walls. Seen from the back of the pandal. No people. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

#### HT-S04 · Sangat Pandal (group stay)
File: `assets/images/HT-S04.png`

```text
Inside a long covered canvas pandal set up for a pilgrim group to sleep: a thick layer of straw on the sand covered with striped durries, rows of rolled bedding and folded quilts neatly laid side by side, cloth bags at the head of each place, lanterns hanging from the bamboo frame, soft morning light from the open side. No people. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

#### HT-S05 · Bhandara Pandal
File: `assets/images/HT-S05.png`

```text
A covered canvas pandal at the Magh Mela prepared for a bhandara: long parallel rows of jute mats on the sand with stacks of leaf plates at the end of each row, a covered serving area at the side with large brass and steel vessels on a wooden platform, steam rising from one pot, warm late-morning light. No people. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 4:3 landscape, 1600×1200 pixels.
```

## 5. "A day here" — five moments

Shown **full-screen** in the pinned scroll story (portrait on phones, landscape on desktop, cropped
from the centre), with the caption over the bottom third — so keep the subject in the **centre**
and the bottom calm. Next time, generate them at 16:9 2560×1440 (desktop) for sharper full-screen
pictures. Decorative on the page (the caption describes them), but still no identifiable real people.

#### HT-D01 · Before dawn — the first dip
File: `assets/images/HT-D01.png`

```text
Pre-dawn at the Sangam in dense winter fog: a line of pilgrims wrapped in shawls walking from the tent camp towards the water, two of them carrying small oil lamps, mostly silhouettes, deep blue light with tiny warm points of flame, subject in the centre of the frame. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1:1 square, 1200×1200 pixels.
```

#### HT-D02 · Morning — puja at the tent
File: `assets/images/HT-D02.png`

```text
Morning outside a white Kalpvasi tent: the weathered hands of an elderly woman in a cream shawl pouring water from a small brass lota onto a tulsi plant in a clay pot, a small patch of bright green sprouting barley in the sand beside it, a brass plate with marigolds and an incense stick, soft golden light, subject centred, face not shown. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1:1 square, 1200×1200 pixels.
```

#### HT-D03 · Midday — katha and satsang
File: `assets/images/HT-D03.png`

```text
Inside a large canvas pandal at midday: rows of listeners in shawls seated on durries, seen from behind, facing a speaker on a low decorated manch in the distance, softly out of focus, warm light filtering through the canvas, marigold garlands on the bamboo frame, quiet and attentive mood. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1:1 square, 1200×1200 pixels.
```

#### HT-D04 · Evening — lamps at the river
File: `assets/images/HT-D04.png`

```text
Dusk at the riverside: a large multi-tiered brass aarti lamp raised high, flames and a little smoke against an indigo-orange sky, several small leaf-bowl diyas with marigold petals floating on the dark water in the foreground, devotees as soft silhouettes, subject centred. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1:1 square, 1200×1200 pixels.
```

#### HT-D05 · Night — quiet under canvas
File: `assets/images/HT-D05.png`

```text
Night in a Kalpvasi tent camp: a few white canvas tents glowing warm from hurricane lanterns inside, a saffron flag on a bamboo pole, a thin crescent moon and stars in a deep indigo sky, light mist low over the sand, very calm, no people visible, subject centred. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1:1 square, 1200×1200 pixels.
```

## 5b. River section — photo for the cinematic look (`RIVER_VARIANT=photo`)

> Made **for the WebGL river** (docs/features/river-section.md). The code cuts the picture at the
> water's edge and draws the moving river below it, mirroring everything above. So the picture
> must have: one **perfectly straight, level bank line** across the whole width; **nothing**
> (people, poles, boats, ropes) crossing below that line; tents standing on that same line so their
> reflections join them; plenty of **warm light sources** (lanterns, fire, bank lamps, far bridge
> lights, low sun) — these get the glow (bloom) and the shimmering reflections; a calm, darker
> **top-left** for the headline. Today's photo (HT-R01) was re-used from another slot: its bank is
> not level and the foreground tents sit lower than the rest, which is why some parts look off.
> After generating: save as `assets/images/HT-R02.png` (and `HT-R02m.png`); the bank row is
> measured and wired in code.

#### HT-R02 · River scene — desktop / wide (main)
File: `assets/images/HT-R02.png`

```text
Ultra-wide photograph of a Kalpvasi tent camp on the bank of the Ganga at the Magh Mela, Prayagraj, at dusk, seen from a low camera standing at the water's edge looking straight across, camera perfectly level. Composition is strict and layered: the bottom 16% of the frame is a flat, empty band of smooth dark wet sand with nothing on it, ending in a perfectly straight horizontal edge that runs from the left edge to the right edge of the frame at exactly 84% of the image height; this edge is the waterline. Directly behind that edge, a long continuous row of traditional white canvas Kalpvasi tents with terracotta-red borders and scalloped valances stands on the same level ground, all tent bases on one straight line, set back slightly from the edge; warm golden hurricane-lantern light glows through many tent doors and canvas walls; a small campfire burns on the open sand between two tents with one elderly man in a shawl sitting beside it, seen from behind; a few tall bamboo poles with plain saffron flags rise between the tents; a row of small clay oil lamps sits along the front of the tents. Behind the camp, the far side of the river: a long steel pontoon bridge with a line of warm lights low on the horizon and the distant twinkling lights of the tent city. Sky: the sun has just touched the horizon at the right third of the frame, deep orange glow fading up to violet and indigo, a few thin soft clouds lit from below; the top-left of the sky is calmer and darker. Thin low winter mist hangs over the far river and between the tents. No water is visible in the foreground. Nothing crosses the waterline: no people, poles, ropes, boats or objects below the tent row. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 24mm lens, tripod, level horizon, long-exposure dusk photograph, high dynamic range but natural, crisp detail on canvas and sand, no motion blur, warm emissive lantern light against cool dusk sky, colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, subtle film grain, editorial magazine quality. Avoid: water or reflections in the foreground, tilted or curved horizon, wide-angle distortion, tents at different ground levels, objects or people in front of the tent row, any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, distorted or duplicated faces, modern high-rise buildings, cars on the sand. Format: 21:9 ultra-wide landscape, 3024×1296 pixels (or the widest size available).
```

#### HT-R02m · River scene — phone (optional)
File: `assets/images/HT-R02m.png` · Same scene, for screens under 640 px. If you skip it, the code crops the centre of HT-R02.

```text
Vertical photograph of a Kalpvasi tent camp on the bank of the Ganga at the Magh Mela, Prayagraj, at dusk, from a low, perfectly level camera at the water's edge looking straight across. The bottom 18% of the frame is a flat, empty band of smooth dark wet sand ending in a perfectly straight horizontal edge across the full width at exactly 82% of the image height; this edge is the waterline. On that same level line, three or four traditional white canvas Kalpvasi tents with terracotta-red borders and scalloped valances, warm golden lantern light glowing through their doors and canvas, a small campfire on the sand between them, one tall bamboo pole with a plain saffron flag, a few small clay oil lamps along the front of the tents. Behind: the far river bank with a low line of warm pontoon-bridge lights. The upper half is dusk sky: the sun just touching the horizon slightly right of centre, orange fading up to violet and indigo, the top third calm and darker. Thin low mist over the far river. No water in the foreground; nothing crosses the waterline. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, tripod, level horizon, natural dusk light, crisp detail, no motion blur, warm emissive lantern light against cool dusk sky, colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, subtle film grain, editorial magazine quality. Avoid: water or reflections in the foreground, tilted or curved horizon, tents at different ground levels, objects or people in front of the tents, any text, letters or numbers, watermarks, logos, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, oversaturated colours, HDR halos, modern high-rise buildings. Format: 4:5 portrait, 1440×1800 pixels.
```

**Checklist before sending the image:** bank line straight and level end to end · empty wet-sand band below it · no person/pole/rope crossing below the tents · lights visible in the tents · sun low on the right · top-left darker · no text or watermark (check the corners).

## 6. Brand graphics

> AI tools are good at **logo ideas**, poor at final logos (wobbly lines, broken letters). Use
> B01–B03 to pick a direction, then have the chosen mark redrawn as clean vector (SVG) by a
> designer — or redraw it yourself — and check it for trademark conflicts before use. Once the
> final logo PNG/SVG exists, run the **brand-identity kit** on it (favicon, app icons, OG image,
> social avatars, store icons, trademark files), exactly as on the Magh Mela site.
> Brand colours to use: terracotta geru `#8C3A14`, deep geru `#5C240F`, canvas ivory `#FBF6EE`,
> marigold `#E0912F`, night indigo `#1D2836` (docs/design/DESIGN.md §3.2).

#### HT-B01 · Logo concept — tent and sun
File: `assets/brand/concepts/HT-B01.png`

```text
Minimal flat vector logo symbol for a heritage tent-stay business at a river pilgrimage: a simple triangular canvas tent with a single centre pole and a small pennant flag on top, a half rising sun behind the tent, and two gentle horizontal wave lines below for the river. Two colours only: deep terracotta #8C3A14 and marigold #E0912F on a plain canvas-ivory #FBF6EE background. Bold, even line weight, geometric, reads clearly at 32 pixels, generous empty space around the symbol, centred. Avoid: any text or letters, gradients, shadows, 3D, photorealism, thin hairlines, more than two colours, religious symbols such as Om or swastika, mockups. Format: 1:1 square, 1024×1024 pixels.
```

#### HT-B02 · Logo concept — tent door as an arch
File: `assets/brand/concepts/HT-B02.png`

```text
Minimal flat vector logo symbol: the open door flap of a canvas tent forming a pointed arch, with a small lamp flame glowing inside the doorway, the tent's terracotta border drawn as one thick stroke. Two colours only: deep terracotta #8C3A14 and marigold #E0912F on a plain canvas-ivory #FBF6EE background. Bold, even line weight, geometric, reads clearly at 32 pixels, generous empty space around the symbol, centred. Avoid: any text or letters, gradients, shadows, 3D, photorealism, thin hairlines, more than two colours, religious symbols such as Om or swastika, mockups. Format: 1:1 square, 1024×1024 pixels.
```

#### HT-B03 · Logo concept — row of tents (wordmark companion)
File: `assets/brand/concepts/HT-B03.png`

```text
Minimal flat vector emblem: three small canvas tents in a row, the middle one taller with a pennant flag, standing on one curved line of sand above two short river wave lines, inside an implied circle with no outline. Two colours only: deep terracotta #8C3A14 and marigold #E0912F on a plain canvas-ivory #FBF6EE background. Bold, even line weight, geometric, reads clearly at 32 pixels, generous empty space around the emblem, centred. Avoid: any text or letters, gradients, shadows, 3D, photorealism, thin hairlines, more than two colours, religious symbols such as Om or swastika, mockups. Format: 1:1 square, 1024×1024 pixels.
```

#### HT-B04 · Canvas-stripe pattern (backgrounds, print, WhatsApp cover)
File: `assets/brand/HT-B04.png`

```text
Seamless repeating flat pattern inspired by Kalpvasi tent canvas: wide canvas-ivory #FBF6EE stripes alternating with narrow terracotta #8C3A14 border stripes, with a small repeated motif of tiny marigold #E0912F pennant flags and simple tent outlines scattered at even intervals, very subtle, calm, low contrast, textile print feel. Avoid: any text or letters, gradients, photorealism, 3D, shadows, more than three colours, religious symbols. Format: 1:1 square tile, 1024×1024 pixels, edges must tile seamlessly.
```

## 7. Sharing graphics

> AI image tools still misspell words. Generate the **background only** with these prompts and
> put the text on top in a design tool (Figma/Canva) or with the brand kit, using Libre Caslon
> (headline) and Mukta (small text) — the site fonts.

#### HT-G01 · Open Graph / WhatsApp link preview background
File: `assets/brand/HT-G01.png` · Text added afterwards: "Live the Mela the way Kalpvasis do" + logo, left half.

```text
Wide composition for a link-preview card: a row of white canvas Kalpvasi tents with terracotta-red borders and saffron flags at golden sunrise occupies the right half of the frame, the left half is calm, softly blurred warm sky and sand fading to a deep terracotta tone, empty for a headline. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1200×630 pixels landscape.
```

#### HT-G02 · Instagram post — "Not a hotel"
File: `assets/brand/HT-G02.png` · Text added afterwards in the calm top third.

```text
Square photo: the open door flap of a white canvas tent framing a view of misty river and a soft sunrise beyond, straw and a durrie visible on the tent floor in the foreground, a hurricane lantern hanging at the door. Keep the top third calm and softly lit for text. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1:1 square, 1080×1080 pixels.
```

#### HT-G03 · Instagram story / WhatsApp status — "A day here"
File: `assets/brand/HT-G03.png` · Text added afterwards: five time labels down the left side.

```text
Tall vertical photo of a tent camp lane from dawn to dusk feel: in the foreground a lantern and a tulsi pot outside a tent, behind it rows of canvas tents receding into misty golden light, saffron flags on bamboo poles. Keep the left 40% calm and slightly darker for text. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 9:16 portrait, 1080×1920 pixels.
```

#### HT-G04 · Instagram post — "Keep your money safe" (anti-fraud)
File: `assets/brand/HT-G04.png` · Text added afterwards: the four booking-safety rules.

```text
Flat-lay on a striped cotton durrie: a basic mobile phone face down, a folded paper receipt with no visible writing, a brass lota and a few marigold flowers, calm and orderly, large empty area on the left half of the frame for text. Style: photorealistic top-down flat-lay photograph, soft natural morning light, warm colour grade with canvas-ivory, terracotta and marigold tones, true-to-life textures, editorial magazine quality. Avoid: any text, letters or numbers, readable screens, bank cards, currency notes, QR codes, watermarks, logos, brand names, cartoon or illustration look, CGI look, oversaturated colours. Format: 1:1 square, 1080×1080 pixels.
```

## 8. WhatsApp Business

#### HT-W01 · Profile photo background
File: `assets/brand/HT-W01.png` · Place the final logo symbol in the centre afterwards. WhatsApp crops to a circle.

```text
Plain soft background for a circular profile picture: smooth canvas-ivory #FBF6EE centre fading to warm terracotta #8C3A14 at the edges, a very faint canvas fabric texture, completely empty centre. Avoid: any text, letters, logos, objects, people, patterns, gradients with banding. Format: 1:1 square, 640×640 pixels.
```

#### HT-W02 · Catalogue cover
File: `assets/brand/HT-W02.png`

```text
Wide view of a neat row of four white canvas tents with terracotta-red borders on clean sand in soft morning light, small saffron flags, a tulsi pot at one door, clear sky, centred and symmetrical, inviting and orderly. Style: photorealistic documentary travel photograph of the Magh Mela tent camps at Prayagraj, India, in the January winter. Full-frame camera, 35mm lens, natural light, warm colour grade with canvas-ivory, terracotta geru, marigold-saffron and deep indigo-dusk tones, soft winter haze, subtle film grain, true-to-life skin, fabric and canvas texture, candid and unstaged, editorial magazine quality. Avoid: any text, letters or numbers, signs with writing, flags with writing, watermarks, logos, brand names, the Red Cross symbol, cartoon or illustration look, CGI or 3D-render look, glamping or luxury-resort look, fairy lights, plastic furniture, oversaturated colours, HDR halos, plastic skin, extra or deformed fingers, distorted or duplicated faces, nudity, children as the subject, modern high-rise buildings, cars on the sand. Format: 1:1 square, 1080×1080 pixels.
```

> The catalogue items themselves (one per tent/pandal) use the **real** S01–S05 photos.

## 9. Print at the camp

#### HT-P01 · Camp gate banner (flex) — background
File: `assets/brand/HT-P01.png` · Text added afterwards by the printer's designer: name, logo, "Guests: please ask at the office", our phone number. Print at 300 dpi from a vector layout; this is only the background art.

```text
Wide decorative background for an outdoor fabric banner: canvas-ivory #FBF6EE field with a broad terracotta #8C3A14 border band along the top and bottom edges, a row of small marigold #E0912F pennant flags hanging along the top border, a faint outline illustration of tents and river waves along the bottom, large empty centre. Flat, print-friendly, high contrast edges. Avoid: any text or letters, photorealism, gradients, shadows, religious symbols, more than three colours. Format: 3:1 landscape, 3600×1200 pixels.
```

#### HT-P02 · Tent number plate — background
File: `assets/brand/HT-P02.png` · The tent number and name are printed on top afterwards.

```text
Small decorative plaque background: a rounded rectangle in canvas-ivory #FBF6EE with a thick terracotta #8C3A14 border and a tiny marigold #E0912F pennant flag motif in one top corner, flat and clean, large empty centre for a number. Avoid: any text, letters or numbers, photorealism, gradients, shadows. Format: 3:2 landscape, 1500×1000 pixels.
```

## 10. Photographer brief (for the real photos)

- **When:** the first clear morning after the camp is set up, 7–9 am, and one evening session at dusk.
- **Listing set (S01–S05):** same height (eye level), same lens (35 mm), door/front open, tidy,
  no people, nothing in frame that the guest won't actually get. Shoot each in 4:3 landscape
  with space around the subject (the card crops slightly at different widths).
- **Hero and banner:** wide, the camp lane leading to the river; leave the left half calm for text.
- **People:** only with a signed consent/release (store it with the photo, DPDP), no minors'
  faces without a parent's written consent, never photograph anyone mid-bath.
- Deliver full-resolution JPEGs named by slot ID (`HT-S01.jpg`…) plus the signed releases.

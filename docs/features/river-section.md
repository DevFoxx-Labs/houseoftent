# River section (three looks + river sound)

**What it does:** a full-width band between "A day here" and "How to book" that shows the river
at the Sangam moving, with an optional river sound. There are three looks; the owner picks one.

| Look | Switch | What you see |
|---|---|---|
| **Illustrated** (default) | `RIVER_VARIANT=css` or unset | The Sangam at night drawn in CSS: moon, far bank of tent silhouettes with lights, two-coloured water, layered ripples, moonlight shimmer, floating diyas, foam. No image download. |
| **Realistic (cinematic)** | `RIVER_VARIANT=photo` | Our twilight camp photo (tents, fire, sunset, bridge lights) above the bank; below it a **live WebGL river**. Techniques: **water shader** (tents and sky mirrored on a perspective water plane, broken by flowing waves, light streaks, crest glints, wet bank line) · **emissive lighting** (tent lanterns flicker, fire lights the sand, every diya throws a shimmering reflection streak and a pool of light) · **particle system** (sparks rising from the fire, golden dust over the camp, floating diyas with bowl, marigold rim and flickering flame) · **instancing** (all sparks + dust in one draw call, diyas in another) · **bloom + colour grading** (bright parts glow; filmic curve, cool shadows / warm highlights, vignette, film grain) · bank mist. Adaptive quality lowers the render size on slow devices. |

| **3D** | `RIVER_VARIANT=3d` | A real-time **Three.js** scene built in code (`lib/river/scene-3d.ts`): **procedural** Kalpvasi tents (square canvas walls, pyramid roof, terracotta border and scalloped valance drawn as canvas textures at runtime, glowing doorways), bamboo poles with saffron flags waving, lanterns, a campfire with a flickering light and rising embers, diyas drifting on the water; **PBR** cloth (sheen), sand and wet sand; **instancing** (one InstancedMesh per part); a low dusk sun with **shadow mapping**; a **mirror river** (planar reflection of the whole scene, distorted by flowing waves, fresnel, sun glints, haze); far pontoon bridge and city lights; procedural dusk sky with clouds; **bloom** + grading (vignette, split toning, grain). Gentle hand-held camera drift. |

`RIVER_VARIANT` is read at build time: change it and rebuild/redeploy. Any other value = illustrated.

## Sound
- A speaker button next to pause, **off by default**. Browsers never allow sound without a tap.
- Default sound is made live in the browser (Web Audio: deep low "body" + slowly swelling "wash" +
  small ripple "babble" moving left/right in stereo). No file, no third party, no data.
- To use a real recording instead: put a file you own or have a licence for in `public/audio/`
  (e.g. `public/audio/sangam-river.mp3`, ~30–60 s seamless loop, ≤ 1 MB) and set
  `RIVER_AUDIO_SRC=/audio/sangam-river.mp3`. Only that `/audio/<name>.<mp3|m4a|ogg|webm>` form is accepted.
- Fades in/out; fades out when you scroll away and back in when you return; nothing is stored.

## Flow
```mermaid
flowchart LR
  A[Page builds] -->|RIVER_VARIANT| B{css or photo}
  B -->|css| C[RiverFlow: CSS scene]
  B -->|photo| D[RiverPhoto: still picture in HTML]
  D -->|section near screen| E[load photo, start WebGL water]
  E -->|first frame| F[canvas fades in over the still picture]
  C & F --> G[pause button / off screen / reduced motion → stop]
  C & F --> H[speaker button → river sound on/off]
```

## 3D look: loading and cost
- Owner approved Three.js on 2026-12-24 (procedural tents). Three.js (0.188) is a **separate chunk**
  (~200 KB gzip in 3 files) fetched only when the river band comes within ~400 px of the screen; it
  is not part of the home page's first load.
- While it loads: a dusk gradient behind the caption. No WebGL or a failed load → the illustrated CSS
  look is shown instead.
- Pixel ratio ≤ 1.25 (lowered automatically on slow frames), reflection at half resolution, shadow
  map 2048 (1024 on phones), renders only while visible and playing.
- Heavier than the other two looks: test on a mid-range phone before choosing it for production (gap G-16).

## Rules and limits
- Looping motion → pause button (WCAG 2.2.2); paused off screen; reduced motion = still picture.
- WebGL draws at ≤ 1.25× device pixels × 0.8 (lowered to 55 % automatically after a run of slow
  frames), only while visible and playing. Passes per frame: scene → particles → bloom at ¼ size
  (bright + 2× blur) → composite. No WebGL, no render targets, a lost GPU context or a failed
  load → the still picture (photo + blurred mirror, CSS diyas and mist) stays.
- The photo look downloads one extra image (HT-R01, 116 KB) only when the band comes near the screen.
- The photo is AI-made (from the L04 original). Fine as atmosphere; it is not presented as our camp.

## Test by hand
- [ ] `pnpm dev`, open `/preview/river` (development only): all three looks one above the other.
- [ ] 3D look: tents, flags waving, fire flickering, embers rising, diyas drifting, everything reflected and rippling in the river; Network tab shows the three.js chunks only after scrolling near the river.
- [ ] Photo look: the water moves, tents and lights reflect and wobble; pause stops it; speaker plays the river; scroll away → sound fades.
- [ ] Set `RIVER_VARIANT=photo` in `.env.local`, restart: the home page shows the photo look.
- [ ] Reduced motion: still picture, no pause button; sound button still works.
- [ ] Phone (390 px, 320 px): caption in the sky, buttons on the water, no sideways scroll.

## Key files
`components/home/river-section.tsx` (switch) · `river-flow.tsx` (illustrated) · `river-photo.tsx`
(realistic) · `river-3d.tsx` + `lib/river/scene-3d.ts` (3D) · `river-controls.tsx` (pause, sound, on-screen) · `river-diyas.tsx` · `lib/river/water-gl.ts`
(shader) · `lib/river/river-sound.ts` (audio) · `app/river.css` · `lib/site-config.ts` (`riverConfig`) ·
`app/preview/river/page.tsx`.

History: [CHANGELOG](../../changes/CHANGELOG.md) 2026-12-22 (illustrated), 2026-12-23 (realistic look + sound), 2026-12-24 (cinematic renderer, 3D look).

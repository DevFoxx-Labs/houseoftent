# River section (two looks + river sound)

**What it does:** a full-width band between "A day here" and "How to book" that shows the river
at the Sangam moving, with an optional river sound. There are two looks; the owner picks one.

| Look | Switch | What you see |
|---|---|---|
| **Illustrated** (default) | `RIVER_VARIANT=css` or unset | The Sangam at night drawn in CSS: moon, far bank of tent silhouettes with lights, two-coloured water, layered ripples, moonlight shimmer, floating diyas, foam. No image download. |
| **Realistic** | `RIVER_VARIANT=photo` | Our twilight camp photo (tents, fire, sunset, bridge lights) above the bank; below it a **live WebGL river** that mirrors the tents and sky and breaks them up in flowing ripples (small and slow far away, big and fast near you), light streaks and glints on the crests, a dark wet line at the bank. Same diyas, mist, foam and shore on top. |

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

## Rules and limits
- Looping motion → pause button (WCAG 2.2.2); paused off screen; reduced motion = still picture.
- WebGL draws at ≤ 1.25× device pixels × 0.8 and only while visible and playing. No WebGL, a lost
  GPU context or a failed load → the still picture (photo + blurred mirror) stays.
- The photo look downloads one extra image (HT-R01, 116 KB) only when the band comes near the screen.
- The photo is AI-made (from the L04 original). Fine as atmosphere; it is not presented as our camp.

## Test by hand
- [ ] `pnpm dev`, open `/preview/river` (development only): both looks one above the other.
- [ ] Photo look: the water moves, tents and lights reflect and wobble; pause stops it; speaker plays the river; scroll away → sound fades.
- [ ] Set `RIVER_VARIANT=photo` in `.env.local`, restart: the home page shows the photo look.
- [ ] Reduced motion: still picture, no pause button; sound button still works.
- [ ] Phone (390 px, 320 px): caption in the sky, buttons on the water, no sideways scroll.

## Key files
`components/home/river-section.tsx` (switch) · `river-flow.tsx` (illustrated) · `river-photo.tsx`
(realistic) · `river-controls.tsx` (pause, sound, on-screen) · `river-diyas.tsx` · `lib/river/water-gl.ts`
(shader) · `lib/river/river-sound.ts` (audio) · `app/river.css` · `lib/site-config.ts` (`riverConfig`) ·
`app/preview/river/page.tsx`.

History: [CHANGELOG](../../changes/CHANGELOG.md) 2026-12-22 (illustrated), 2026-12-23 (realistic look + sound).

import type { CSSProperties } from "react";

/** Floating diyas: --y height on the water (% of the water), --s size (perspective), --dur crossing time. */
const DIYAS = [
  { y: "11%", s: 0.5, dur: 78, delay: -10, x: "18vw" },
  { y: "21%", s: 0.62, dur: 64, delay: -40, x: "62vw" },
  { y: "33%", s: 0.75, dur: 52, delay: -5, x: "40vw" },
  { y: "44%", s: 0.9, dur: 44, delay: -30, x: "82vw" },
  { y: "56%", s: 1.05, dur: 37, delay: -18, x: "8vw" },
  { y: "64%", s: 1.2, dur: 32, delay: -2, x: "55vw" },
];

/**
 * Leaf-bowl lamps drifting with the current (app/river.css `ht-diya*`): bob, flame flicker, glow
 * and reflection. Shared by both river looks. Place inside `.ht-river-surface`. Decorative.
 */
export function RiverDiyas() {
  return DIYAS.map((d, i) => (
    <div
      key={i}
      className="ht-diya"
      style={{ "--y": d.y, "--x": d.x, "--dur": `${d.dur}s`, "--delay": `${d.delay}s` } as CSSProperties}
    >
      <div className="ht-diya-scale" style={{ "--s": d.s } as CSSProperties}>
        <div className="ht-diya-bob">
          <div className="ht-diya-glow" />
          <div className="ht-diya-reflect" />
          <div className="ht-diya-bowl" />
          <div className="ht-diya-flame" />
        </div>
      </div>
    </div>
  ));
}

"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";

type Layer = {
  kind: "crest" | "trough" | "streak";
  tile: number;
  h: number;
  a: number;
  top: string;
  bottom: string;
  speed: number;
  len?: number;
};

/**
 * Water layers, far (top, small, slow) to near (bottom, big, fast); top/bottom are % of the water. Each moves exactly one tile
 * per loop, so the flow never jumps. Speeds are seconds per tile.
 */
const LAYERS: Layer[] = [
  { kind: "trough", tile: 90, h: 7, a: 0.35, top: "0%", bottom: "74%", speed: 9 },
  { kind: "crest", tile: 70, h: 6, a: 0.13, top: "0%", bottom: "79%", speed: 7 },
  { kind: "streak", tile: 300, h: 22, a: 0.35, top: "6%", bottom: "64%", speed: 11, len: 50 },
  { kind: "trough", tile: 170, h: 13, a: 0.32, top: "17%", bottom: "40%", speed: 6.5 },
  { kind: "crest", tile: 140, h: 12, a: 0.16, top: "20%", bottom: "37%", speed: 5 },
  { kind: "streak", tile: 460, h: 34, a: 0.4, top: "29%", bottom: "29%", speed: 6.5, len: 90 },
  { kind: "trough", tile: 300, h: 24, a: 0.3, top: "43%", bottom: "14%", speed: 4.2 },
  { kind: "crest", tile: 260, h: 22, a: 0.2, top: "46%", bottom: "17%", speed: 3.4 },
  { kind: "streak", tile: 640, h: 46, a: 0.45, top: "51%", bottom: "20%", speed: 3.8, len: 140 },
];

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
 * River flow (DESIGN.md §4.6a): the Triveni Sangam at night — far bank of tents and camp lights,
 * mist, two-coloured water meeting at a soft seam, layered ripples and current streaks, a
 * shimmering moon reflection, diyas drifting with the current, foam lapping at the shore.
 *
 * The scene is CSS only (app/river.css). This component only adds the pause button (it is a
 * looping animation, WCAG 2.2.2) and pauses the scene while it is off screen, to save battery.
 * With reduced motion it is a still picture and the button is hidden.
 */
export function RiverFlow({
  eyebrow,
  line,
  strings,
}: {
  eyebrow: string;
  line: string;
  strings: { pause: string; play: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="river-title"
      data-playing={playing}
      data-visible={visible}
      className="ht-river text-white"
    >
      <div aria-hidden="true">
        <div className="ht-river-sky" />
        <div className="ht-river-moon" />
        <div className="ht-river-water" />
        <div className="ht-river-seam" />
        <div className="ht-river-mist" />
        <div className="ht-river-bank" />
        <div className="ht-river-lights" />
        <div className="ht-river-lights is-b" />
        {/* Water surface: positions below are % of the water, from the horizon down. */}
        <div className="ht-river-surface">
        {LAYERS.map((l, i) => (
          <div
            key={i}
            className={`ht-wave is-${l.kind}`}
            style={
              {
                "--tile": `${l.tile}px`,
                "--h": `${l.h}px`,
                "--a": l.a,
                "--top": l.top,
                "--bottom": l.bottom,
                "--speed": `${l.speed}s`,
                ...(l.len ? { "--len": `${l.len}px` } : {}),
              } as CSSProperties
            }
          />
        ))}
        {DIYAS.map((d, i) => (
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
        ))}
        </div>
        <div className="ht-river-glitter" />
        <div className="ht-river-glitter is-b" />
        <div className="ht-river-foam" />
        <div className="ht-river-shore" />
      </div>

      {/* Caption in the night sky, above the far bank. */}
      <div className="container-camp relative pt-8 md:pt-12">
        <div className="max-w-[78%] md:max-w-3xl [text-shadow:0_2px_16px_rgb(0_0_0/0.55)]">
          <p className="ht-rise eyebrow flex items-center gap-3 text-accent">
            <span>{eyebrow}</span>
            <span aria-hidden="true" className="ht-rule h-px w-10 bg-current" />
          </p>
          <h2 id="river-title" className="ht-rise mt-3 font-serif text-[clamp(1.375rem,2.6vw,2.25rem)] leading-[1.15] font-bold text-balance">
            {line}
          </h2>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? strings.pause : strings.play}
        title={playing ? strings.pause : strings.play}
        className="absolute end-4 bottom-[26%] grid size-11 place-items-center rounded-full bg-black/30 ring-1 ring-white/30 backdrop-blur-md transition-colors hover:bg-white hover:text-ink motion-reduce:hidden md:end-8"
      >
        <Icon icon={playing ? PauseIcon : PlayIcon} size={18} />
      </button>
    </section>
  );
}

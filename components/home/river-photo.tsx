"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { riverScene } from "@/lib/content/photos";
import type { WaterHandle } from "@/lib/river/water-gl";
import { RiverControls, useOnScreen, useRiverSound, type RiverStrings } from "./river-controls";
import { RiverDiyas } from "./river-diyas";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * River, realistic look (RIVER_VARIANT=photo; DESIGN.md §4.6b). The twilight camp photo, cut at the
 * tents' base line, sits above the horizon; below it a live WebGL river (lib/river/water-gl.ts)
 * mirrors the tents, sky and lights and breaks them up in flowing ripples. Mist at the bank,
 * floating diyas, lapping foam and the shore fade are the same CSS layers as the illustrated look.
 *
 * Layers, bottom to top: still picture (photo + blurred mirror, server-rendered: what you see
 * without WebGL, before it starts, or if the GPU context is lost) → canvas (fades in after the
 * first frame) → mist, diyas, foam, shore → caption and buttons.
 *
 * WebGL starts only when the section first comes near the screen, renders only while visible and
 * playing, draws one still frame with reduced motion. Sound: off until tapped (river-controls.tsx).
 */
export function RiverPhoto({
  eyebrow,
  line,
  strings,
  audioSrc,
  titleId = "river-title",
}: {
  eyebrow: string;
  line: string;
  strings: RiverStrings;
  audioSrc: string | null;
  titleId?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const water = useRef<WaterHandle | null>(null);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [armed, setArmed] = useState(false);
  const visible = useOnScreen(ref, "300px");
  const sound = useRiverSound(audioSrc, visible);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => true);

  // Arm once, the first time the river comes near the screen (no WebGL work before that).
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Load the photo and start WebGL. Each run has its own `cancelled` flag and cleans up after
  // itself, so React's development double-mount (StrictMode) starts it cleanly the second time.
  useEffect(() => {
    if (!armed) return;
    const canvas = canvasRef.current;
    const section = ref.current;
    if (!canvas || !section) return;
    let cancelled = false;
    const img = new window.Image();
    img.decoding = "async";
    img.src = riverScene.src;
    // Photo and shader code (separate chunk) load in parallel.
    Promise.all([img.decode(), import("@/lib/river/water-gl")])
      .then(([, { startWater }]) => {
        if (cancelled) return;
        const horizon = () => parseFloat(getComputedStyle(section).getPropertyValue("--horizon")) / 100 || 0.58;
        water.current = startWater(canvas, img, horizon, () => {
          if (!cancelled) setReady(true);
        });
      })
      .catch(() => undefined); // the still picture stays
    return () => {
      cancelled = true;
      water.current?.destroy();
      water.current = null;
      setReady(false);
    };
  }, [armed]);

  // Animate only while on screen, playing and motion is welcome (else one still frame).
  useEffect(() => {
    water.current?.setPlaying(ready && playing && visible && !reduced);
  }, [ready, playing, visible, reduced]);

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      data-playing={playing}
      data-visible={visible}
      className="ht-river ht-river-photo text-white"
    >
      <div aria-hidden="true">
        {/* Still picture: the photo above the bank and its blurred mirror below. */}
        <div className="absolute inset-x-0 top-0" style={{ height: "var(--horizon)" }}>
          <Image src={riverScene} alt="" fill unoptimized loading="lazy" className="object-cover object-bottom" />
        </div>
        <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: "var(--horizon)" }}>
          <div className="absolute inset-x-0 top-0 -scale-y-100 opacity-70 blur-[1.5px]" style={{ height: "var(--horizon)" }}>
            <Image src={riverScene} alt="" fill unoptimized loading="lazy" className="object-cover object-bottom" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(40_25_22/0.35),rgb(12_12_16/0.75))]" />
        </div>

        {/* Live water (WebGL). */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 size-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />

        {/* Caption scrim, mist at the bank, diyas, foam, shore. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_0%_0%,rgb(20_12_6/0.6),transparent)]" />
        {/* Until the GPU scene is ready (or without WebGL): CSS mist and diyas. The GPU scene
            draws its own mist and diyas, with reflections and bloom. */}
        {!ready && (
          <>
            <div className="ht-river-mist" />
            <div className="ht-river-surface">
              <RiverDiyas />
            </div>
          </>
        )}
        <div className="ht-river-foam" />
        <div className="ht-river-shore" />
      </div>

      <div className="container-camp relative pt-8 md:pt-12">
        <div className="max-w-[78%] md:max-w-3xl [text-shadow:0_2px_16px_rgb(0_0_0/0.6)]">
          <p className="ht-rise eyebrow flex items-center gap-3 text-accent">
            <span>{eyebrow}</span>
            <span aria-hidden="true" className="ht-rule h-px w-10 bg-current" />
          </p>
          <h2 id={titleId} className="ht-rise mt-3 font-serif text-[clamp(1.375rem,2.6vw,2.25rem)] leading-[1.15] font-bold text-balance">
            {line}
          </h2>
        </div>
      </div>

      <RiverControls
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        soundOn={sound.on}
        onToggleSound={sound.toggle}
        soundUnsupported={sound.unsupported}
        strings={strings}
      />
    </section>
  );
}

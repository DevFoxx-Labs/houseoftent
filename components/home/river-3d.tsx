"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SceneHandle } from "@/lib/river/scene-3d";
import { RiverControls, useOnScreen, useRiverSound, type RiverStrings } from "./river-controls";
import { RiverFlow } from "./river-flow";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * River, 3D look (RIVER_VARIANT=3d; DESIGN.md §4.6c). A real-time Three.js scene built in code
 * (lib/river/scene-3d.ts): procedural Kalpvasi tents, PBR cloth and sand, a low sun with shadow
 * mapping, a mirror river with flowing waves, lanterns, campfire, diyas, particles, bloom and
 * colour grading.
 *
 * Three.js is loaded only when the band first comes near the screen (separate chunk). While it
 * loads, a dusk gradient sits behind the caption; if WebGL is missing or the scene fails, the
 * illustrated CSS river is shown instead. Renders only while on screen and playing; one still
 * frame with reduced motion. Sound: off until tapped.
 */
export function River3D({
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
  const handle = useRef<SceneHandle | null>(null);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [armed, setArmed] = useState(false);
  const visible = useOnScreen(ref, "300px");
  const sound = useRiverSound(audioSrc, visible);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => true);

  // Arm once, when the band first comes near the screen.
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
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Load Three.js + build the scene. Own cancel flag per run (safe with StrictMode's double mount).
  useEffect(() => {
    if (!armed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    import("@/lib/river/scene-3d")
      .then(({ startScene3D }) => startScene3D(canvas, () => !cancelled && setReady(true)))
      .then((h) => {
        if (cancelled) {
          h?.destroy();
          return;
        }
        if (!h) setFailed(true);
        handle.current = h;
      })
      .catch((e) => {
        console.warn("[river] 3D scene failed:", e);
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      handle.current?.destroy();
      handle.current = null;
      setReady(false);
    };
  }, [armed]);

  useEffect(() => {
    handle.current?.setPlaying(ready && playing && visible && !reduced);
  }, [ready, playing, visible, reduced]);

  if (failed) return <RiverFlow eyebrow={eyebrow} line={line} strings={strings} audioSrc={audioSrc} titleId={titleId} />;

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      data-playing={playing}
      data-visible={visible}
      className="ht-river ht-river-photo text-white"
    >
      <div aria-hidden="true">
        {/* Dusk placeholder while the 3D scene loads. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0b0c1a_0%,#2a1630_35%,#a2482a_56%,#2a1a18_58%,#0d0c10_100%)]" />
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 size-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_0%_0%,rgb(10_8_14/0.55),transparent)]" />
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

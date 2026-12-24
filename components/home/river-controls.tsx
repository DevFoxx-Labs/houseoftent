"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { PauseIcon, PlayIcon, VolumeHighIcon, VolumeOffIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import type { RiverSound } from "@/lib/river/river-sound";

type SoundModule = typeof import("@/lib/river/river-sound");

export type RiverStrings = {
  pause: string;
  play: string;
  soundOn: string;
  soundOff: string;
};

/** True while the element is on (or near) the screen. Starts true so the first paint animates. */
export function useOnScreen(ref: RefObject<HTMLElement | null>, margin = "150px"): boolean {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return visible;
}

/**
 * River sound on/off. Off by default; the audio engine is created on the first tap (browsers
 * require a gesture). While switched on it fades out when the section leaves the screen and back
 * in when it returns. The sound code is a separate chunk, fetched when the river is on screen
 * (so it is ready before the tap, which keeps the tap a real user gesture for iOS).
 */
export function useRiverSound(audioSrc: string | null, visible: boolean) {
  const sound = useRef<RiverSound | null>(null);
  const mod = useRef<SoundModule | null>(null);
  const [on, setOn] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    if (!visible || mod.current) return;
    import("@/lib/river/river-sound")
      .then((m) => {
        mod.current = m;
      })
      .catch(() => undefined);
  }, [visible]);

  useEffect(() => {
    if (!on || !sound.current) return;
    if (visible) void sound.current.start();
    else sound.current.stop();
  }, [on, visible]);

  useEffect(() => () => sound.current?.dispose(), []);

  const toggle = () => {
    if (!sound.current) {
      if (!mod.current) return; // still loading (only possible in the first moment on screen)
      sound.current = mod.current.RiverSound.create(audioSrc);
      if (!sound.current) {
        setUnsupported(true);
        return;
      }
    }
    if (on) {
      sound.current.stop();
      setOn(false);
    } else {
      void sound.current.start();
      setOn(true);
    }
  };

  return { on, toggle, unsupported };
}

const btn =
  "grid size-11 place-items-center rounded-full bg-black/30 ring-1 ring-white/30 backdrop-blur-md transition-colors hover:bg-white hover:text-ink";

/** Pause (looping motion, WCAG 2.2.2) + sound buttons, bottom-right on the water. */
export function RiverControls({
  playing,
  onTogglePlay,
  soundOn,
  onToggleSound,
  soundUnsupported,
  strings: t,
}: {
  playing: boolean;
  onTogglePlay: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  soundUnsupported: boolean;
  strings: RiverStrings;
}) {
  return (
    <div className="absolute end-4 bottom-[26%] z-10 flex gap-2 md:end-8">
      {!soundUnsupported && (
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? t.soundOff : t.soundOn}
          title={soundOn ? t.soundOff : t.soundOn}
          className={`${btn} ${soundOn ? "bg-white text-ink" : ""}`}
        >
          <Icon icon={soundOn ? VolumeHighIcon : VolumeOffIcon} size={18} />
        </button>
      )}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={playing ? t.pause : t.play}
        title={playing ? t.pause : t.play}
        className={`${btn} motion-reduce:hidden`}
      >
        <Icon icon={playing ? PauseIcon : PlayIcon} size={18} />
      </button>
    </div>
  );
}

"use client";

import Image, { getImageProps, type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { preload } from "react-dom";
import { ArrowLeft02Icon, ArrowRight02Icon, Location01Icon, PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";

export type HeroSlide = {
  image: StaticImageData;
  mobileImage: StaticImageData | null;
  alt: string;
  label: string;
  illustrative: boolean;
};

export type CarouselStrings = {
  label: string;
  choose: string;
  slideOf: string;
  previous: string;
  next: string;
  pause: string;
  play: string;
  upNext: string;
  illustrative: string;
  location: string;
};

/** Time each photo stays on screen. The progress bar in the active tab fills over the same time. */
const INTERVAL_MS = 7000;
const PHONE = "(max-width: 767px)";
const WIDER = "(min-width: 768px)";
const IMAGE_CLASS = "absolute inset-0 size-full object-cover object-center";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const pad = (n: number) => String(n).padStart(2, "0");
const fill = (t: string, n: number, total: number) => t.replace("{n}", String(n)).replace("{total}", String(total));

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function subscribeLoad(cb: () => void) {
  window.addEventListener("load", cb);
  return () => window.removeEventListener("load", cb);
}

/**
 * Hero carousel (DESIGN.md §4.2).
 * - Slide 1 is server-rendered and preloaded per media query: the LCP element.
 * - Slides 2..n render only after the window `load` event, so they never compete with it.
 * - Autoplay every 7 s with a progress bar in the active tab. It pauses while the visitor hovers
 *   or focuses the controls, has a pause button (WCAG 2.2.2), and is off with reduced motion.
 * - Cross-fade (opacity) + slow zoom (transform) only. Swipe on touch, arrow keys on keyboard.
 */
export function HeroCarousel({
  slides,
  strings: t,
  children,
}: {
  slides: HeroSlide[];
  strings: CarouselStrings;
  children: React.ReactNode;
}) {
  const total = slides.length;
  const [index, setIndex] = useState(0);
  /** null = visitor hasn't chosen; autoplay then follows the reduced-motion setting. */
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [holding, setHolding] = useState(false);
  const [focused, setFocused] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true, // server: assume no autoplay
  );
  const ready = useSyncExternalStore(
    subscribeLoad,
    () => document.readyState === "complete",
    () => false,
  );

  const playing = userPaused === null ? !reducedMotion : !userPaused;
  const running = playing && !holding && !focused && ready && total > 1;

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + total) % total), [total]);
  const goTo = useCallback((i: number) => setIndex(i), []);

  // Timer that survives pauses: a paused slide resumes with the time it had left, so it stays in
  // step with the CSS progress bar (which pauses with `animation-play-state`).
  const remaining = useRef(INTERVAL_MS);
  const timerFor = useRef(0);
  useEffect(() => {
    if (timerFor.current !== index) {
      timerFor.current = index;
      remaining.current = INTERVAL_MS;
    }
    if (!running) return;
    const start = performance.now();
    const id = window.setTimeout(() => go(1), remaining.current);
    return () => {
      window.clearTimeout(id);
      remaining.current = Math.max(0, remaining.current - (performance.now() - start));
    };
  }, [running, index, go]);

  // Touch swipe (horizontal). `touch-action: pan-y` keeps vertical page scrolling native.
  const swipeX = useRef<number | null>(null);

  const next = slides[(index + 1) % total];
  const current = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t.label}
      data-playing={playing}
      // Phones: header (4 rem) + hero + enquiry bar (4.5 rem) = one screen, so the controls are never under the bar.
      className="ht-hero relative isolate flex min-h-[max(34rem,calc(100svh-8.5rem-env(safe-area-inset-bottom)))] touch-pan-y overflow-hidden bg-night text-white md:min-h-[clamp(36rem,54vw,46rem)]"
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") swipeX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (swipeX.current === null) return;
        const dx = e.clientX - swipeX.current;
        swipeX.current = null;
        if (Math.abs(dx) > 50 && total > 1) go(dx < 0 ? 1 : -1);
      }}
      onPointerCancel={() => {
        swipeX.current = null;
      }}
      onKeyDown={(e) => {
        if (total < 2 || (e.target as HTMLElement).closest("input, textarea")) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      {/* ht-depth-bg: the photos drift slower than the page as the hero scrolls away (app/motion.css). */}
      <div className="ht-depth-bg absolute inset-0 -z-10">
        {slides.map((slide, i) => {
          const active = i === index;
          if (i > 0 && !ready) return null;
          return (
            <div
              key={slide.label}
              role="group"
              aria-roledescription="slide"
              aria-label={`${fill(t.slideOf, i + 1, total)}: ${slide.label}`}
              aria-hidden={!active}
              data-active={active}
              className={`ht-slide absolute inset-0 transition-opacity duration-1000 ease-camp ${active ? "opacity-100" : "opacity-0"}`}
            >
              <div className="ht-kb absolute inset-0">
                <SlideImage slide={slide} lcp={i === 0} />
              </div>
            </div>
          );
        })}
        {/* Scrims: text side + bottom (controls). White text stays above 4.5:1 on the brightest photo. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_12_6/0.92)_0%,rgb(20_12_6/0.55)_50%,rgb(20_12_6/0.25)_100%)] md:bg-[linear-gradient(90deg,rgb(20_12_6/0.82)_0%,rgb(20_12_6/0.45)_45%,rgb(20_12_6/0.05)_75%)]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-48 bg-[linear-gradient(to_top,rgb(20_12_6/0.7),transparent)] md:block" />
      </div>

      <div className="container-camp flex w-full flex-col justify-end pt-20 pb-40 md:justify-center md:pt-16 md:pb-44">
        <div className="ht-depth-copy max-w-xl">{children}</div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-camp pb-5 md:pb-8">
          {/* Up next (desktop): a glass card with the next photo. */}
          {total > 1 && ready && (
            <button
              type="button"
              onClick={() => go(1)}
              onPointerEnter={() => setHolding(true)}
              onPointerLeave={() => setHolding(false)}
              className="group absolute end-[max(2rem,calc((100vw-1320px)/2+3.5rem))] bottom-28 hidden items-center gap-3 rounded-xl bg-white/10 p-2 pe-4 text-start ring-1 ring-white/20 backdrop-blur-md transition-colors hover:bg-white/20 lg:flex"
            >
              <span className="relative block h-16 w-24 overflow-hidden rounded-lg">
                <Image
                  src={next.image}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover transition-transform duration-500 ease-camp group-hover:scale-110"
                />
              </span>
              <span>
                <span className="eyebrow block text-[0.625rem] text-white/70">{t.upNext}</span>
                <span className="mt-1 block font-serif text-base font-bold">{next.label}</span>
              </span>
              <Icon icon={ArrowRight02Icon} size={18} className="ms-1 transition-transform group-hover:translate-x-0.5" />
            </button>
          )}

          {/* Phone: current photo's name above the bars. */}
          <p className="mb-2 flex items-center gap-1.5 text-sm text-white/90 md:hidden" aria-hidden="true">
            <Icon icon={Location01Icon} size={16} className="shrink-0" />
            {current.label}
            {current.illustrative && <span className="text-white/60"> · {t.illustrative}</span>}
          </p>

          <div
            className="flex items-end gap-3 md:gap-6"
            onPointerEnter={() => setHolding(true)}
            onPointerLeave={() => setHolding(false)}
          >
            {/* Tabs with progress bars. */}
            <div role="group" aria-label={t.choose} className="flex flex-1 gap-1.5 md:gap-4">
              {slides.map((slide, i) => {
                const state = i < index ? "done" : i === index ? "active" : "todo";
                return (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`${fill(t.slideOf, i + 1, total)}: ${slide.label}`}
                    aria-current={i === index ? "true" : undefined}
                    className="group flex min-h-11 min-w-0 flex-1 flex-col justify-end gap-2 text-start"
                  >
                    <span
                      className={`hidden items-baseline gap-2 truncate text-sm transition-opacity md:flex ${i === index ? "opacity-100" : "opacity-60 group-hover:opacity-90"}`}
                    >
                      <span className="font-mono text-xs tabular-nums text-accent" dir="ltr">
                        {pad(i + 1)}
                      </span>
                      <span className="truncate font-medium">{slide.label}</span>
                    </span>
                    <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                      <span
                        key={state === "active" ? `a${index}` : state}
                        data-state={state}
                        className="ht-fill block h-full w-full rounded-full bg-white"
                        style={
                          state === "active"
                            ? ({
                                animationDuration: `${INTERVAL_MS}ms`,
                                animationPlayState: running ? "running" : "paused",
                              } as CSSProperties)
                            : undefined
                        }
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {total > 1 && (
              <div className="flex shrink-0 items-center gap-1">
                <RoundButton label={playing ? t.pause : t.play} onClick={() => setUserPaused(playing)}>
                  <Icon icon={playing ? PauseIcon : PlayIcon} size={18} />
                </RoundButton>
                <RoundButton label={t.previous} onClick={() => go(-1)} className="hidden sm:grid">
                  <Icon icon={ArrowLeft02Icon} size={20} />
                </RoundButton>
                <RoundButton label={t.next} onClick={() => go(1)} className="hidden sm:grid">
                  <Icon icon={ArrowRight02Icon} size={20} />
                </RoundButton>
              </div>
            )}
          </div>

          <p className="mt-3 hidden items-center gap-1.5 text-xs text-white/70 md:flex">
            <Icon icon={Location01Icon} size={14} className="shrink-0" />
            <span>{t.location}</span>
            {current.illustrative && <span>· {t.illustrative}</span>}
          </p>

          {/* Announces the photo when the visitor changes it (not during autoplay). */}
          <p className="sr-only" aria-live={running ? "off" : "polite"}>
            {fill(t.slideOf, index + 1, total)}: {current.label}
          </p>
        </div>
      </div>
    </section>
  );
}

function RoundButton({
  label,
  onClick,
  children,
  className = "grid",
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`size-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur-md transition-colors hover:bg-white hover:text-ink ${className}`}
    >
      {children}
    </button>
  );
}

/**
 * One slide's picture. With a phone crop it is art-directed (<picture>); the LCP slide preloads
 * each source only for its own media query, so a phone never downloads the desktop photo.
 */
function SlideImage({ slide, lcp }: { slide: HeroSlide; lcp: boolean }) {
  const common = { alt: slide.alt, fill: true, sizes: "100vw" } as const;
  if (!slide.mobileImage) {
    return (
      <Image fill sizes="100vw" alt={slide.alt} src={slide.image} preload={lcp} loading={lcp ? "eager" : "lazy"} className={IMAGE_CLASS} />
    );
  }
  const { props: phone } = getImageProps({ ...common, src: slide.mobileImage });
  const { props: wide } = getImageProps({
    ...common,
    src: slide.image,
    loading: lcp ? "eager" : "lazy",
    fetchPriority: lcp ? "high" : undefined,
  });
  if (lcp) {
    preload(phone.src, { as: "image", imageSrcSet: phone.srcSet, imageSizes: "100vw", media: PHONE, fetchPriority: "high" });
    preload(wide.src, { as: "image", imageSrcSet: wide.srcSet, imageSizes: "100vw", media: WIDER, fetchPriority: "high" });
  }
  return (
    <picture>
      <source media={PHONE} srcSet={phone.srcSet} sizes="100vw" />
      <img {...wide} alt={slide.alt} className={IMAGE_CLASS} />
    </picture>
  );
}

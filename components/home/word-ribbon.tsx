import { ribbon } from "@/lib/content/home";

/**
 * Two crossing, tilted bands of words that slide in opposite directions as they cross the screen
 * (app/motion.css `ht-ribbon`, scroll-linked — never moves on its own). Purely decorative, so it is
 * hidden from screen readers. Without motion it is a still, tilted band.
 */
export function WordRibbon() {
  const words = [...ribbon.words, ...ribbon.words, ...ribbon.words];
  const row = (outlineOdd: boolean) =>
    words.map((w, i) => (
      <span key={i} className="flex items-center gap-6 md:gap-10">
        <span className={(i % 2 === 1) === outlineOdd ? "ht-outline-text" : ""}>{w}</span>
        <span className="size-2.5 shrink-0 rotate-45 bg-accent md:size-3" />
      </span>
    ));

  return (
    <div aria-hidden="true" className="relative overflow-hidden py-8 md:py-14">
      {/* Back band: marigold, tilted the other way. */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg] bg-accent/90 py-3 text-brand-deep md:py-4">
        <div className="ht-ribbon is-reverse flex w-max gap-6 font-sans text-sm font-semibold tracking-[0.3em] whitespace-nowrap uppercase md:gap-10 md:text-base">
          {row(false)}
        </div>
      </div>
      {/* Front band: deep geru, big serif words, every other one outlined. */}
      <div className="relative -mx-[5%] -rotate-2 bg-brand-deep py-4 text-brand-ink shadow-[0_20px_40px_-24px_rgb(42_26_16/0.7)] [--stroke:var(--brand-ink)] md:py-6">
        <div className="ht-ribbon flex w-max gap-6 font-serif text-[clamp(1.75rem,4.5vw,3.5rem)] leading-none font-bold whitespace-nowrap md:gap-10">
          {row(true)}
        </div>
      </div>
    </div>
  );
}

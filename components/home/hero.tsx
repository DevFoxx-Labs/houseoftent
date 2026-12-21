import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { hero, photos } from "@/lib/content/home";
import { HeroCarousel, type HeroSlide } from "./hero-carousel";

/**
 * Hero (DESIGN.md §4.2): the copy is server-rendered and stays put; the photos behind it are a
 * carousel (hero-carousel.tsx). Slides without a photo yet are skipped; with none at all, a
 * night-canvas gradient stands in (no request).
 */
export function Hero() {
  const slides: HeroSlide[] = hero.slides.flatMap((s) => {
    const wide = photos[s.photo];
    const phone = "phone" in s && s.phone ? photos[s.phone] : null;
    if (!wide.src) return [];
    return [
      {
        image: wide.src,
        mobileImage: phone?.src ?? null,
        alt: wide.alt,
        label: s.label,
        illustrative: wide.illustrative,
      },
    ];
  });

  const copy = (
    <>
      <p className="ht-load eyebrow mb-3 tracking-[0.3em] text-white/90">{hero.eyebrow}</p>
      <h1
        id="hero-title"
        style={{ "--i": 1 } as CSSProperties}
        className="ht-load font-serif text-[clamp(2.5rem,5.4vw,4.25rem)] leading-[1.03] font-bold text-balance"
      >
        {hero.title}
      </h1>
      <p style={{ "--i": 2 } as CSSProperties} className="ht-load mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-white/90">
        {hero.subtitle}
      </p>
      <div style={{ "--i": 3 } as CSSProperties} className="ht-load mt-7 flex flex-wrap gap-3">
        <ButtonLink href={hero.primary.href} variant="inverse">
          {hero.primary.label}
        </ButtonLink>
        <ButtonLink href={hero.secondary.href} variant="ghost-inverse" arrow={false}>
          {hero.secondary.label}
        </ButtonLink>
      </div>
    </>
  );

  if (slides.length === 0) {
    return (
      <section aria-labelledby="hero-title" className="relative isolate flex min-h-[max(34rem,80svh)] overflow-hidden bg-night text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_70%,rgb(240_160_67/0.45),transparent_40%),linear-gradient(to_bottom,#1d2836_0%,#3a2a33_55%,#8c3a14_100%)]" />
        <div className="container-camp flex flex-col justify-end pt-16 pb-10 md:justify-center">
          <div className="max-w-xl">{copy}</div>
        </div>
      </section>
    );
  }

  return (
    <HeroCarousel slides={slides} strings={{ ...hero.carousel, location: hero.location }}>
      {copy}
    </HeroCarousel>
  );
}

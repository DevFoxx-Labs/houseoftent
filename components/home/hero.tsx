import type { CSSProperties } from "react";
import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { IllustrativeTag, Photo } from "@/components/ui/photo";
import { hero, photos } from "@/lib/content/home";

const PHONE = "(max-width: 767px)";
const WIDER = "(min-width: 768px)";
const IMAGE_CLASS = "absolute inset-0 size-full object-cover object-[40%_50%] md:object-center";

/**
 * Hero (DESIGN.md §4.2). One server-rendered photo = the LCP element (preloaded, eager), with
 * a portrait crop for phones and a landscape one from 768 px. No carousel: one strong picture
 * loads faster and says "you will sleep here" better than five.
 * While the photos don't exist yet, a night-sky canvas gradient stands in (no request at all).
 */
export function Hero() {
  const wide = photos[hero.photoWide];
  const phone = photos[hero.photoPhone];

  return (
    <section
      aria-labelledby="hero-title"
      className="ht-hero relative isolate flex min-h-[max(34rem,80svh)] overflow-hidden bg-night text-white md:min-h-[clamp(30rem,46vw,38rem)]"
    >
      <div className="ht-depth-bg absolute inset-0 -z-10">
        {wide.src && phone.src ? (
          <ArtDirected wideSrc={wide.src} phoneSrc={phone.src} alt={wide.alt} />
        ) : wide.src ? (
          <Photo slot={wide} sizes="100vw" lcp />
        ) : (
          <NightCanvas />
        )}
        {/* Scrims keep white text above 4.5:1 on the brightest photo. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_12_6/0.9)_0%,rgb(20_12_6/0.5)_55%,rgb(20_12_6/0.2)_100%)] md:bg-[linear-gradient(90deg,rgb(20_12_6/0.8)_0%,rgb(20_12_6/0.45)_45%,rgb(20_12_6/0)_75%)]"
        />
        <IllustrativeTag slot={wide} />
      </div>

      <div className="container-camp flex flex-col justify-end pt-16 pb-8 md:justify-center md:py-14">
        <div className="ht-depth-copy max-w-xl">
          <p className="ht-load eyebrow mb-3 tracking-[0.3em] text-white/90">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            style={{ "--i": 1 } as CSSProperties}
            className="ht-load font-serif text-[clamp(2.5rem,5.2vw,4rem)] leading-[1.05] font-bold text-balance"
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
        </div>
        <p className="mt-8 flex items-center gap-1.5 text-sm text-white/85 md:absolute md:end-[max(3.5rem,calc((100vw-1320px)/2+3.5rem))] md:bottom-8 md:mt-0">
          <Icon icon={Location01Icon} size={18} className="shrink-0" />
          {hero.location}
        </p>
      </div>
    </section>
  );
}

function ArtDirected({
  wideSrc,
  phoneSrc,
  alt,
}: {
  wideSrc: NonNullable<(typeof photos)["heroWide"]["src"]>;
  phoneSrc: NonNullable<(typeof photos)["heroPhone"]["src"]>;
  alt: string;
}) {
  const common = { alt, fill: true, sizes: "100vw" } as const;
  const { props: phone } = getImageProps({ ...common, src: phoneSrc });
  const { props: wide } = getImageProps({ ...common, src: wideSrc, loading: "eager", fetchPriority: "high" });
  // Each source is preloaded only for its own media query: a phone never downloads the desktop picture.
  preload(phone.src, { as: "image", imageSrcSet: phone.srcSet, imageSizes: "100vw", media: PHONE, fetchPriority: "high" });
  preload(wide.src, { as: "image", imageSrcSet: wide.srcSet, imageSizes: "100vw", media: WIDER, fetchPriority: "high" });
  return (
    <picture>
      <source media={PHONE} srcSet={phone.srcSet} sizes="100vw" />
      <img {...wide} alt={alt} className={IMAGE_CLASS} />
    </picture>
  );
}

/** Placeholder sky until the hero photo exists: dusk gradient, tent-stripe band, lantern glow. */
function NightCanvas() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_70%,rgb(240_160_67/0.45),transparent_40%),linear-gradient(to_bottom,#1d2836_0%,#3a2a33_55%,#8c3a14_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[repeating-linear-gradient(90deg,rgb(251_246_238/0.12)_0_46px,rgb(140_58_20/0.35)_46px_50px)] [mask-image:linear-gradient(to_top,black,transparent)]" />
    </div>
  );
}

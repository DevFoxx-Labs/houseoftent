import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { siteConfig } from "@/lib/site-config";

/**
 * Site logo (docs/brand/BRAND.md).
 * - Header (light paper): the gold tent symbol + the name set in the site serif. The full gold
 *   lockup is too low-contrast on ivory, so the name stays live text here.
 * - Footer (`inverse`, brand-deep): the full gold lockup, as drawn.
 * The link carries the accessible name; the images are decorative (`alt=""`).
 */
export function Logo({ inverse = false }: { inverse?: boolean }) {
  if (inverse) {
    return (
      <Link href="/" className="inline-block shrink-0" aria-label={`${siteConfig.name} — home`}>
        <Image
          src={brand.logo.src}
          width={brand.logo.width}
          height={brand.logo.height}
          alt=""
          sizes="220px"
          className="h-auto w-[220px]"
        />
      </Link>
    );
  }
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${siteConfig.name} — home`}>
      <span className="grid h-10 w-14 place-items-center rounded-lg bg-[#450409] px-1.5">
        <Image
          src={brand.mark.src}
          width={brand.mark.width}
          height={brand.mark.height}
          alt=""
          sizes="48px"
          loading="eager"
          className="h-auto w-full"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.25rem] font-bold text-ink">{siteConfig.name}</span>
        <span className="mt-1 text-[0.625rem] font-semibold tracking-[0.2em] text-accent-text uppercase">
          Magh Mela · Prayagraj
        </span>
      </span>
    </Link>
  );
}

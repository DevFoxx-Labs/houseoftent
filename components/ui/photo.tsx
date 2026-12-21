import Image from "next/image";
import type { PhotoSlot } from "@/lib/content/photos";

type PhotoProps = {
  slot: PhotoSlot;
  sizes: string;
  /** Hero only: preload + eager (LCP). Everything else is lazy. */
  lcp?: boolean;
  className?: string;
  /** Decorative photos (a caption or label already says it all) get alt="". */
  decorative?: boolean;
  quality?: number;
};

/**
 * One photo slot (lib/content/photos.ts). Fills its parent (the parent sets the aspect ratio
 * and `relative overflow-hidden`, so there is never a layout shift).
 *
 * No image yet → a warm canvas placeholder of the same size. In development it also shows the
 * prompt ID from docs/design/image-prompts.md, so the owner knows which image goes where.
 */
export function Photo({ slot, sizes, lcp = false, className = "", decorative = false, quality }: PhotoProps) {
  if (!slot.src) {
    return (
      <span aria-hidden="true" className={`canvas-motif absolute inset-0 ${className}`}>
        {process.env.NODE_ENV === "development" && (
          <span className="absolute start-2 top-2 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[0.6875rem] text-white">
            {slot.id}
          </span>
        )}
      </span>
    );
  }
  return (
    <Image
      src={slot.src}
      alt={decorative ? "" : slot.alt}
      fill
      sizes={sizes}
      preload={lcp}
      loading={lcp ? "eager" : "lazy"}
      placeholder={lcp ? "empty" : "blur"}
      quality={quality}
      className={`object-cover ${className}`}
    />
  );
}

/** "Illustrative image" caption for AI-made / staged photos (Terms §listings). */
export function IllustrativeTag({ slot, className = "" }: { slot: PhotoSlot; className?: string }) {
  if (!slot.src || !slot.illustrative) return null;
  return (
    <span className={`absolute end-2 bottom-2 rounded bg-black/55 px-1.5 py-0.5 text-[0.6875rem] text-white ${className}`}>
      Illustrative image
    </span>
  );
}

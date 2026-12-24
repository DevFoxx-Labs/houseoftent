import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RiverSection } from "@/components/home/river-section";

export const metadata: Metadata = {
  title: "River looks — preview",
  robots: { index: false, follow: false },
};

/**
 * Side-by-side check of both river looks (docs/features/river-section.md). Development only:
 * in production builds this route is a 404. The live page uses RIVER_VARIANT.
 */
export default function RiverPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const label = "container-camp py-6 font-mono text-sm text-ink-muted";
  return (
    <>
      <p className={label}>RIVER_VARIANT=css — illustrated (default)</p>
      <RiverSection variant="css" titleId="river-title-css" />
      <p className={label}>RIVER_VARIANT=photo — photo + live water</p>
      <RiverSection variant="photo" titleId="river-title-photo" />
      <p className={label}>RIVER_VARIANT=3d — Three.js scene (procedural tents, shadows, mirror river)</p>
      <RiverSection variant="3d" titleId="river-title-3d" />
      <div className="h-24" />
    </>
  );
}

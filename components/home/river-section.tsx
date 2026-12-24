import { river } from "@/lib/content/home";
import { riverConfig, type RiverVariant } from "@/lib/site-config";
import { RiverFlow } from "./river-flow";
import { RiverPhoto } from "./river-photo";
import { River3D } from "./river-3d";

/**
 * The river band on the landing page. Which look is shown is chosen at build time with
 * RIVER_VARIANT (lib/site-config.ts): "css" (illustrated, default), "photo" (photo + live water) or "3d" (Three.js scene).
 * `variant` overrides it (the /preview/river comparison page).
 */
export function RiverSection({ variant, titleId }: { variant?: RiverVariant; titleId?: string }) {
  const config = riverConfig();
  const chosen = variant ?? config.variant;
  const Look = chosen === "photo" ? RiverPhoto : chosen === "3d" ? River3D : RiverFlow;
  return <Look eyebrow={river.eyebrow} line={river.line} strings={river} audioSrc={config.audioSrc} titleId={titleId} />;
}

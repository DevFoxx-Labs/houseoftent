import { river } from "@/lib/content/home";
import { riverConfig, type RiverVariant } from "@/lib/site-config";
import { RiverFlow } from "./river-flow";
import { RiverPhoto } from "./river-photo";

/**
 * The river band on the landing page. Which look is shown is chosen at build time with
 * RIVER_VARIANT (lib/site-config.ts): "css" (illustrated, default) or "photo" (photo + live water).
 * `variant` overrides it (the /preview/river comparison page).
 */
export function RiverSection({ variant, titleId }: { variant?: RiverVariant; titleId?: string }) {
  const config = riverConfig();
  const Look = (variant ?? config.variant) === "photo" ? RiverPhoto : RiverFlow;
  return <Look eyebrow={river.eyebrow} line={river.line} strings={river} audioSrc={config.audioSrc} titleId={titleId} />;
}

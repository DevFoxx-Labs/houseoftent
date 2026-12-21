import type { Metadata } from "next";
import { LegalIndex } from "@/components/legal/legal-index";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "गोपनीयता और कानूनी जानकारी",
  description: "गोपनीयता सूचना, सेवा की शर्तें, कुकी नीति और हमारे शिकायत अधिकारी से संपर्क।",
  path: "/hi/legal",
  alternates: { "en-IN": "/legal", "hi-IN": "/hi/legal" },
});

/** Hindi notices (the landing page itself is English for now: gap G-04). */
export default function HindiLegalIndexPage() {
  return <LegalIndex lang="hi" />;
}

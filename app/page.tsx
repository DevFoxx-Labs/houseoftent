import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { PromiseStrip } from "@/components/home/promise-strip";
import { ExperienceSection } from "@/components/home/experience-section";
import { StaysSection } from "@/components/home/stays-section";
import { WordRibbon } from "@/components/home/word-ribbon";
import { RiverFlow } from "@/components/home/river-flow";
import { river } from "@/lib/content/home";
import { DaySection } from "@/components/home/day-section";
import { BookingSection } from "@/components/home/booking-section";
import { WaysSection } from "@/components/home/ways-section";
import { FaqSection } from "@/components/home/faq-section";
import { EnquireSection } from "@/components/home/enquire-section";
import { ClosingBanner } from "@/components/home/closing-banner";
import { season } from "@/lib/content/season";
import { jsonLdString, lodgingJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Kalpvasi Tent Stay at Magh Mela ${season.year}, Prayagraj — House of Tent`,
  absoluteTitle: true,
  description: `Stay in a real tent or pandal inside the Magh Mela ${season.year} at Prayagraj. Live the Kalpvasi rhythm: river at dawn, satsang by day, lamps at dusk. Tents for families, pandals for groups.`,
  path: "/",
});

/** Landing page — section order follows docs/design/DESIGN.md §4. */
export default function HomePage() {
  const lodging = lodgingJsonLd();
  return (
    <>
      {lodging && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(lodging) }} />}
      {/* Page scroll progress (CSS scroll timeline; absent without support or with reduced motion). */}
      <div aria-hidden="true" className="ht-progress" />
      <Hero />
      <PromiseStrip />
      <ExperienceSection />
      <WordRibbon />
      <StaysSection />
      <DaySection />
      <RiverFlow eyebrow={river.eyebrow} line={river.line} strings={river} />
      <BookingSection />
      <WaysSection />
      <FaqSection />
      <EnquireSection />
      <ClosingBanner />
    </>
  );
}

import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Text, Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MobileEnquiryBar } from "@/components/site/mobile-enquiry-bar";
import { ConsentProvider } from "@/components/consent/consent-provider";
import { siteConfig } from "@/lib/site-config";
import { robotsMetadata } from "@/lib/seo";
import { THEME_INIT_SCRIPT } from "@/lib/theme/color-scheme";

// Same type pairing as the Magh Mela site (DESIGN.md §3.4). Latin preloaded; Devanagari faces
// (Hindi notices only) are not preloaded and download only when Hindi text is on the page.
// TODO(G-06): self-host trimmed WOFF2 files.
const caslon = Libre_Caslon_Text({ variable: "--font-caslon", subsets: ["latin"], weight: ["400", "700"], display: "swap" });
const mukta = Mukta({ variable: "--font-mukta", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const muktaDeva = Mukta({ variable: "--font-mukta-deva", subsets: ["devanagari"], weight: ["400", "500", "600"], display: "swap", preload: false });
const tiro = Tiro_Devanagari_Hindi({ variable: "--font-tiro", subsets: ["devanagari"], weight: "400", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: { default: `${siteConfig.name} — Kalpvasi tents at the Magh Mela, Prayagraj`, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  category: "travel",
  openGraph: { siteName: siteConfig.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: robotsMetadata(),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#14100d" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${caslon.variable} ${mukta.variable} ${muktaDeva.variable} ${tiro.variable} antialiased`}
      // The theme script below may add data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Saved light/dark choice, applied before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      {/* Bottom padding = mobile enquiry bar height, so it never covers the footer. */}
      <body className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-3 focus:top-3"
        >
          Skip to content
        </a>
        <ConsentProvider>
          <SiteHeader onHome={false} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter onHome={false} />
          <MobileEnquiryBar />
        </ConsentProvider>
      </body>
    </html>
  );
}

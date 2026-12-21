import Link from "next/link";
import { Logo } from "./logo";
import { CookiePreferencesButton } from "@/components/consent/cookie-preferences-button";
import { footer, nav } from "@/lib/content/home";
import { siteConfig } from "@/lib/site-config";

/** Footer (DESIGN.md §4.10) with legal links and "Cookie preferences" on every page (DPDP). */
export function SiteFooter({ onHome = true }: { onHome?: boolean }) {
  const columns = [
    { title: footer.colStay, links: nav.map((n) => ({ label: n.label, href: onHome ? n.href : `/${n.href}` })) },
    {
      title: footer.colTrust,
      links: [
        { label: footer.privacy, href: "/legal/privacy" },
        { label: footer.terms, href: "/legal/terms" },
        { label: footer.cookies, href: "/legal/cookies" },
        { label: footer.grievance, href: "/legal/grievance" },
        { label: footer.hindi, href: "/hi/legal", lang: "hi" },
      ],
    },
  ];
  return (
    // Jhalar (tent valance) top edge in the footer colour: app/globals.css.
    <footer className="ht-jhalar relative bg-brand-deep text-brand-ink [--jhalar:var(--brand-deep)]">
      <div className="container-camp grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo inverse />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{footer.mission}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="eyebrow mb-3 text-white">{col.title}</h2>
            <ul className="space-y-1">
              {col.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/legal") || link.href.startsWith("/hi") ? (
                    <Link
                      href={link.href}
                      lang={"lang" in link ? link.lang : undefined}
                      className="inline-flex min-h-9 items-center text-sm hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="inline-flex min-h-9 items-center text-sm hover:text-white hover:underline">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="container-camp flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <p>
              © {siteConfig.copyrightYear} {siteConfig.organisationName}
            </p>
            <CookiePreferencesButton
              label={footer.cookiePreferences}
              className="inline-flex min-h-9 items-center font-medium text-white underline underline-offset-4 hover:no-underline"
            />
          </div>
          <p>{footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}

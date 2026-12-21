import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";
import { nav, SECTION_IDS } from "@/lib/content/home";

/**
 * Sticky header (DESIGN.md §4.1). Nav items are in-page anchors on the landing page; on other
 * pages (legal) they point back to the landing page sections.
 */
export function SiteHeader({ onHome = true }: { onHome?: boolean }) {
  const href = (h: string) => (onHome ? h : `/${h}`);
  const items = nav.map((n) => ({ ...n, href: href(n.href) }));
  const cta = { label: "Enquire", href: href(`#${SECTION_IDS.enquire}`) };

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="container-camp flex h-16 items-center gap-4 xl:gap-6">
        <Logo />

        <nav aria-label="Main" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex h-11 items-center text-sm font-medium whitespace-nowrap text-ink hover:text-accent-text xl:text-[0.9375rem]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1 lg:ms-0 lg:gap-3">
          <ThemeToggle className="hidden min-[400px]:grid" />
          <a
            href={cta.href}
            className="hidden h-10 items-center rounded-lg bg-brand px-5 text-sm font-semibold whitespace-nowrap text-white hover:bg-brand-deep sm:inline-flex"
          >
            {cta.label}
          </a>
          <MobileNav items={items} cta={cta} />
        </div>
      </div>
    </header>
  );
}

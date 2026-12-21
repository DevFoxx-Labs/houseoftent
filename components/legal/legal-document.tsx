import Link from "next/link";
import { CookiePreferencesButton } from "@/components/consent/cookie-preferences-button";
import { InlineText as Inline } from "@/components/ui/inline-text";
import { isPlaceholder } from "@/lib/legal/config";
import type { ResolvedBlock, ResolvedNotice } from "@/lib/legal";
import { legalBase, noticePath } from "@/lib/legal/paths";
import type { Lang } from "@/lib/legal/types";

const ui: Record<Lang, Record<string, string>> = {
  en: {
    eyebrow: "Legal",
    version: "Version",
    updated: "Last updated",
    otherLang: "हिन्दी में पढ़ें",
    onThisPage: "On this page",
    draft: "This notice is a draft awaiting legal review. Details marked “to be confirmed” will be filled in before launch.",
    all: "All legal notices",
    name: "Name",
    email: "Email",
    phone: "Phone",
    address: "Address",
    tableHint: "Scroll sideways to see the whole table",
  },
  hi: {
    eyebrow: "कानूनी",
    version: "संस्करण",
    updated: "अंतिम अपडेट",
    otherLang: "Read in English",
    onThisPage: "इस पेज पर",
    draft: "यह सूचना एक मसौदा है और कानूनी समीक्षा की प्रतीक्षा में है। “to be confirmed” वाले विवरण लॉन्च से पहले भरे जाएँगे।",
    all: "सभी कानूनी सूचनाएँ",
    name: "नाम",
    email: "ईमेल",
    phone: "फ़ोन",
    address: "पता",
    tableHint: "पूरी तालिका देखने के लिए बगल में स्क्रॉल करें",
  },
};

export function formatNoticeDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Renders one resolved notice in the editorial reading layout (DESIGN.md §9). */
export function LegalDocument({ notice }: { notice: ResolvedNotice }) {
  const t = ui[notice.lang];
  const other: Lang = notice.lang === "en" ? "hi" : "en";

  return (
    <div lang={notice.lang} className="container-camp py-10 md:py-14">
      <header className="max-w-3xl">
        <Link href={legalBase(notice.lang)} className="eyebrow inline-flex min-h-9 items-center text-accent-text hover:underline">
          {t.eyebrow} · {t.all}
        </Link>
        <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">{notice.title}</h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">{notice.summary}</p>
        <dl className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-ink-subtle">
          <div className="flex gap-1.5">
            <dt>{t.version}:</dt>
            <dd className="font-medium text-ink">{notice.version}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt>{t.updated}:</dt>
            <dd className="font-medium text-ink">
              <time dateTime={notice.lastUpdated}>{formatNoticeDate(notice.lastUpdated, notice.lang)}</time>
            </dd>
          </div>
          <Link
            href={noticePath(notice.slug, other)}
            hrefLang={other}
            lang={other}
            className="inline-flex min-h-9 items-center font-medium text-ink underline underline-offset-4"
          >
            {t.otherLang}
          </Link>
        </dl>
        {notice.status === "draft" && (
          <p role="note" className="mt-5 rounded-lg border border-line bg-sand px-4 py-3 text-sm text-ink-muted">
            {t.draft}
          </p>
        )}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] xl:gap-16">
        <nav aria-label={t.onThisPage} className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow mb-3 text-ink-subtle">{t.onThisPage}</p>
          <ol className="space-y-1 border-s border-line text-sm">
            {notice.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="-ms-px block border-s-2 border-transparent py-1 ps-3 text-ink-muted hover:border-accent-icon hover:text-ink"
                >
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="max-w-[68ch] min-w-0">
          {notice.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24 pb-8">
              <h2 id={`${s.id}-h`} className="mb-3 font-serif text-[1.5rem] leading-tight font-bold text-ink">
                {s.heading}
              </h2>
              <div className="space-y-4 text-[0.9875rem] leading-relaxed text-ink-muted">
                {s.blocks.map((b, i) => (
                  <BlockView key={i} block={b} lang={notice.lang} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}

function BlockView({ block, lang }: { block: ResolvedBlock; lang: Lang }) {
  const t = ui[lang];
  switch (block.type) {
    case "p":
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="list-disc space-y-2 ps-5 marker:text-accent-icon">
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div role="region" aria-label={t.tableHint} tabIndex={0} className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[36rem] border-collapse text-start text-sm">
            <thead className="bg-sand text-ink">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 text-start font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-line align-top">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-3 py-2.5 ${c === 0 ? "text-ink" : ""}`}>
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cookiePreferences":
      return (
        <CookiePreferencesButton
          label={block.label}
          lang={lang}
          className="inline-flex h-11 items-center rounded-lg border border-ink/70 px-5 text-sm font-medium text-ink hover:bg-ink hover:text-paper"
        />
      );
    case "contact":
      return (
        <dl className="grid gap-x-6 gap-y-2 rounded-xl border border-line bg-paper-raised p-5 text-sm sm:grid-cols-[6rem_1fr]">
          <dt className="text-ink-subtle">{t.name}</dt>
          <dd className="font-medium text-ink">{block.name}</dd>
          <dt className="text-ink-subtle">{t.email}</dt>
          <dd className="text-ink">
            <ContactLink value={block.email} scheme="mailto:" />
          </dd>
          <dt className="text-ink-subtle">{t.phone}</dt>
          <dd className="text-ink">
            <ContactLink value={block.phone} scheme="tel:" />
          </dd>
          <dt className="text-ink-subtle">{t.address}</dt>
          <dd className="text-ink">{block.address}</dd>
        </dl>
      );
  }
}

function ContactLink({ value, scheme }: { value: string; scheme: "mailto:" | "tel:" }) {
  if (isPlaceholder(value)) return <span>{value}</span>;
  const href = scheme === "tel:" ? `tel:${value.replace(/[^\d+]/g, "")}` : `mailto:${value}`;
  return (
    <a href={href} className="underline underline-offset-2">
      {value}
    </a>
  );
}

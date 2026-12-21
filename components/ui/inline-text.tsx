import Link from "next/link";
import { parseInline } from "@/lib/legal/inline";

/**
 * Renders the safe inline syntax (`**bold**`, `[label](href)`) as React nodes; never HTML.
 * Links are allow-listed by `parseInline`; external links open in a new tab.
 */
export function InlineText({ text, boldClassName = "font-semibold text-ink" }: { text: string; boldClassName?: string }) {
  return (
    <>
      {parseInline(text).map((tok, i) => {
        if (tok.type === "text") return <span key={i}>{tok.value}</span>;
        if (tok.type === "bold")
          return (
            <strong key={i} className={boldClassName}>
              {tok.value}
            </strong>
          );
        if (tok.href.startsWith("/"))
          return (
            <Link key={i} href={tok.href} className="font-medium underline underline-offset-2">
              {tok.label}
            </Link>
          );
        const external = tok.href.startsWith("https://");
        return (
          <a
            key={i}
            href={tok.href}
            className="font-medium underline underline-offset-2"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {tok.label}
          </a>
        );
      })}
    </>
  );
}

import type { CSSProperties } from "react";

/**
 * Wraps each word of a heading in `.ht-word` so it can rise in turn as it scrolls into view
 * (app/motion.css). Spaces stay real text, so screen readers and copy-paste read normal words.
 */
export function SplitWords({ text, start = 0 }: { text: string; start?: number }) {
  let n = start;
  return text.split(/(\s+)/).map((part, i) =>
    /^\s+$/.test(part) || part === "" ? (
      part
    ) : (
      <span key={i} className="ht-word" style={{ "--i": n++ } as CSSProperties}>
        {part}
      </span>
    ),
  );
}

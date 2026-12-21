"use client";

import Link from "next/link";
import { useImperativeHandle, useRef, useState, type Ref } from "react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { allChoices, defaultChoices, type Choices } from "@/lib/consent/consent";
import { activeOptionalCategories, cookieCategories } from "@/lib/consent/cookie-registry";
import { noticePath } from "@/lib/legal/paths";
import type { Lang } from "@/lib/legal/types";
import { useConsent } from "./consent-provider";
import { consentStrings, format } from "./consent-strings";

export type PreferencesDialogHandle = { open: (lang: Lang) => void };

/** "Cookie preferences": per-category switches (optional ones off unless granted). Native modal <dialog>. */
export function CookiePreferencesDialog({ ref }: { ref: Ref<PreferencesDialogHandle> }) {
  const { state, save } = useConsent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<Choices>(defaultChoices());
  const [lang, setLang] = useState<Lang>("en");
  const t = consentStrings[lang];
  const hasOptional = activeOptionalCategories.length > 0;
  const necessary = cookieCategories.find((c) => c.required)!;

  useImperativeHandle(ref, () => ({
    open: (l: Lang) => {
      setLang(l);
      // Start from the saved choice; anything not explicitly granted shows as off.
      setDraft({ ...defaultChoices(), ...(state?.c ?? {}) });
      dialogRef.current?.showModal();
    },
  }));

  const close = () => dialogRef.current?.close();
  const commit = (choices: Choices) => {
    save(choices);
    close();
  };

  const savedAt =
    state?.t &&
    new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "medium", timeStyle: "short" }).format(
      new Date(state.t),
    );

  const primary =
    "inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-brand px-4 text-sm font-medium text-white hover:bg-brand-deep";

  return (
    <dialog
      ref={dialogRef}
      lang={lang}
      aria-labelledby="cookie-prefs-title"
      className="m-auto max-h-[min(90dvh,44rem)] w-[min(36rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-line bg-paper-raised p-0 text-ink backdrop:bg-black/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="flex max-h-[inherit] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <h2 id="cookie-prefs-title" className="font-serif text-xl font-bold">
              {t.prefsTitle}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">{hasOptional ? t.prefsIntro : t.noOptional}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={t.close}
            className="-me-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-sand"
          >
            <Icon icon={Cancel01Icon} size={20} />
          </button>
        </div>

        {/* Only the body scrolls. */}
        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          <CategoryRow
            id="necessary"
            label={necessary.label[lang]}
            description={necessary.description[lang]}
            items={necessary.items.map((i) => i.name)}
            checked
            disabled
            note={t.alwaysOn}
          />
          {activeOptionalCategories.map((cat) => (
            <CategoryRow
              key={cat.id}
              id={cat.id}
              label={cat.label[lang]}
              description={cat.description[lang]}
              items={cat.items.map((i) => i.name)}
              checked={draft[cat.id] === true}
              onChange={(v) => setDraft((d) => ({ ...d, [cat.id]: v }))}
            />
          ))}
          {savedAt && <p className="text-xs text-ink-subtle">{format(t.savedAt, { when: savedAt })}</p>}
          <Link href={noticePath("cookies", lang)} onClick={close} className="inline-block text-sm font-medium underline underline-offset-2">
            {t.policyLink}
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-line px-5 py-4">
          {hasOptional ? (
            <>
              <button type="button" onClick={() => commit(allChoices(false))} className={primary}>
                {t.rejectAll}
              </button>
              <button type="button" onClick={() => commit(allChoices(true))} className={primary}>
                {t.acceptAll}
              </button>
              <button
                type="button"
                onClick={() => commit(draft)}
                className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-ink/70 px-4 text-sm font-medium hover:bg-sand"
              >
                {t.save}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={close}
              className="ms-auto inline-flex h-11 items-center justify-center rounded-lg bg-brand px-6 text-sm font-medium text-white hover:bg-brand-deep"
            >
              {t.close}
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

function CategoryRow({
  id,
  label,
  description,
  items,
  checked,
  disabled,
  note,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  items: string[];
  checked: boolean;
  disabled?: boolean;
  note?: string;
  onChange?: (value: boolean) => void;
}) {
  const inputId = `consent-${id}`;
  return (
    <div className="rounded-lg border border-line p-4">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={inputId} className="font-semibold">
          {label}
        </label>
        <span className="flex items-center gap-2">
          {note && <span className="text-xs text-ink-subtle">{note}</span>}
          <input
            id={inputId}
            type="checkbox"
            role="switch"
            checked={checked}
            disabled={disabled}
            aria-describedby={`${inputId}-desc`}
            onChange={(e) => onChange?.(e.target.checked)}
            className="relative h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-line transition-colors duration-150 before:absolute before:start-0.5 before:top-0.5 before:size-5 before:rounded-full before:bg-white before:shadow before:transition-transform before:duration-150 checked:bg-brand checked:before:translate-x-5 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </span>
      </div>
      <p id={`${inputId}-desc`} className="mt-1 text-sm text-ink-muted">
        {description}
        {items.length > 0 && <span className="mt-1 block font-mono text-xs text-ink-subtle">{items.join(", ")}</span>}
      </p>
    </div>
  );
}

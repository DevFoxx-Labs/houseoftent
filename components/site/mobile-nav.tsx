"use client";

import { useRef } from "react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { ThemeToggle } from "./theme-toggle";

type NavItem = { label: string; href: string };

/** Full-height menu below 1024 px, on the native modal <dialog> (focus trap + Esc for free). */
export function MobileNav({ items, cta }: { items: NavItem[]; cta: NavItem }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="grid size-11 place-items-center rounded-full text-ink hover:bg-sand lg:hidden"
      >
        <Icon icon={Menu01Icon} size={24} />
      </button>

      <dialog
        ref={ref}
        aria-label="Main menu"
        className="m-0 ms-auto h-dvh max-h-none w-[min(22rem,100vw)] bg-paper p-0 text-ink backdrop:bg-black/50"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-serif text-lg font-bold">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid size-11 place-items-center rounded-full hover:bg-sand"
            >
              <Icon icon={Cancel01Icon} size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="space-y-0.5">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={close}
                    className="block rounded-lg px-3 py-2.5 font-serif text-lg font-bold hover:bg-sand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={cta.href}
              onClick={close}
              className="mt-5 flex min-h-12 items-center justify-center rounded-lg bg-brand px-4 font-medium text-white hover:bg-brand-deep"
            >
              {cta.label}
            </a>
            <div className="mt-4 border-t border-line pt-4">
              <ThemeToggle variant="row" />
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}

"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { currentTheme, setTheme, subscribeTheme, syncThemeColor } from "@/lib/theme/color-scheme";

/**
 * Header light/dark switch. A toggle button: pressed = dark. The icon is picked by CSS
 * (`dark:` variant), so the server HTML is right before hydration.
 */
export function ThemeToggle({
  label = "Dark theme",
  variant = "icon",
  className = "",
}: {
  label?: string;
  variant?: "icon" | "row";
  className?: string;
}) {
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => currentTheme() === "dark",
    () => undefined,
  );

  useEffect(() => {
    syncThemeColor();
    return subscribeTheme(syncThemeColor);
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={dark}
      title={label}
      onClick={() => setTheme(currentTheme() === "dark" ? "light" : "dark")}
      className={
        variant === "row"
          ? `flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-start font-medium text-ink hover:bg-sand ${className}`
          : `size-11 place-items-center rounded-full text-ink hover:bg-sand ${className || "grid"}`
      }
    >
      <Icon icon={Moon02Icon} size={22} className="dark:hidden" />
      <Icon icon={Sun03Icon} size={22} className="hidden dark:block" />
      {variant === "row" && <span>{label}</span>}
    </button>
  );
}

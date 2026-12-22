"use client";

import { Icon } from "@/components/ui/Icon";

/**
 * Flips the `dark` class on <html> and remembers the choice. Both icons are
 * rendered and swapped with CSS, so there is no state and nothing to hydrate
 * differently from the server. The initial class is set by the inline script
 * in app/layout.tsx before first paint.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* private mode: the choice just won't persist */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="flex h-10 w-10 items-center justify-center rounded-[3px] text-muted transition-colors duration-200 hover:text-foreground"
    >
      <Icon name="moon" className="dark:hidden" />
      <Icon name="sun" className="hidden dark:block" />
    </button>
  );
}

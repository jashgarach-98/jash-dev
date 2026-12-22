"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { nav, profile } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Track whichever section is crossing the middle of the viewport. Every
  // section is observed, including ones that are not in the nav, so the
  // highlight clears instead of going stale when the reader moves past.
  useEffect(() => {
    if (!isHome) return;
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  // Close the mobile menu on route change and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    ...nav.map((item) => ({
      key: item.id,
      label: item.label,
      href: `/#${item.id}`,
      current: isHome && active === item.id,
    })),
    { key: "blog", label: "Writing", href: "/blog", current: pathname.startsWith("/blog") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background print:hidden">
      <div className="page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display text-[1.3125rem] leading-none tracking-tight"
          aria-label={`${profile.name} — home`}
        >
          {profile.name}
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.9375rem]">
            {links.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  aria-current={link.current ? "true" : undefined}
                  className="relative py-2 text-muted transition-colors duration-200 hover:text-foreground aria-[current]:text-foreground"
                >
                  {link.label}
                  {link.current && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1.0625rem] h-px bg-foreground"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/resume"
            className="mr-2 hidden h-10 items-center rounded-[3px] border border-border px-4 text-[0.9375rem] font-medium transition-colors duration-200 hover:border-foreground sm:inline-flex"
          >
            Résumé
          </Link>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-[3px] lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
      >
        <ul className="page py-3">
          {[...links, { key: "resume", label: "Résumé", href: "/resume", current: false }].map(
            (link) => (
              <li key={link.key} className="border-b border-border last:border-b-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={link.current ? "true" : undefined}
                  className="flex items-baseline justify-between py-3.5 font-display text-2xl tracking-tight"
                >
                  {link.label}
                  <Icon name="arrow-right" size={18} className="text-muted" />
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </header>
  );
}

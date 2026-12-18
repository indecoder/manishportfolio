"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ScrollProgress } from "@/components/site/ScrollProgress";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Floating glass navigation with a pill-shaped active route and a matching
 * mobile disclosure. The content height comes from the `--header-h` token in
 * globals.css, which SmoothScroll also reads to offset same-page anchors.
 */
export function Header() {
  const pathname = usePathname() ?? "/";
  const [menu, setMenu] = useState({ pathname: "", open: false });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  // Deriving openness from the path closes the disclosure on browser back /
  // forward navigation without setting state synchronously inside an effect.
  const open = menu.open && menu.pathname === pathname;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenu({ pathname, open: false });
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMenu({ pathname, open: false });
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, pathname]);

  const closeMenu = () => setMenu({ pathname, open: false });

  return (
    <header ref={headerRef} className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="glass-strong relative flex h-(--header-h) items-center justify-between gap-3 rounded-[1.35rem] px-2.5 sm:px-3">
          <Link
            href="/"
            onClick={closeMenu}
            aria-label={`${site.author.name} — home`}
            className="flex min-h-11 items-center gap-2.5 rounded-full px-1.5 text-sm font-semibold tracking-[-0.02em] text-fg transition-colors hover:text-accent"
          >
            <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-fg text-[11px] font-semibold tracking-[-0.03em] text-white shadow-sm">
              MK
            </span>
            <span className="hidden min-[380px]:inline">{site.author.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-white/45 bg-white/30 p-1 md:flex">
            {site.nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full px-4 text-sm transition-[background-color,color,box-shadow] duration-200",
                    active
                      ? "bg-white/85 font-medium text-fg shadow-[0_2px_10px_rgba(15,23,42,0.07)]"
                      : "text-muted-fg hover:bg-white/50 hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenu({ pathname, open: !open })}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="glass-subtle inline-flex h-11 w-11 items-center justify-center rounded-full text-gray-600 transition-[background-color,color] hover:bg-white/75 hover:text-fg md:hidden"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          <ScrollProgress />
        </div>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="glass-strong absolute inset-x-0 top-[calc(100%+0.5rem)] flex flex-col gap-1 rounded-[1.5rem] p-2 md:hidden"
          >
            {site.nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center justify-between rounded-2xl px-4 text-sm transition-[background-color,color]",
                    active
                      ? "bg-white/80 font-medium text-fg shadow-sm"
                      : "text-muted-fg hover:bg-white/55 hover:text-fg",
                  )}
                >
                  {item.label}
                  {active && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}

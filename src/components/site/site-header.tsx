"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/rankings", label: "Rankings" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/dashboard", label: "My Dashboard" },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => {
    const value = typeof next === "function" ? next(open) : next;
    setMenuPath(value ? pathname : null);
  };

  // Tuck the bar away while scrolling down, bring it back on any scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    setHidden(y > 160 && y > previous && !open);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuPath(null);
    // The menu is phone-only: widening past md hides it, so close it and free the scroll.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onWide = (e: MediaQueryListEvent) => e.matches && setMenuPath(null);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname === "/login" || pathname === "/register") return null;

  // Over the home hero the bar is see-through on a dark photo, so it uses the dark palette in either theme.
  const overHero = pathname === "/" && !scrolled && !open;

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
      className={cn("fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5", overHero && "dark")}
    >
      <div
        className={cn(
          "mx-auto flex h-14 max-w-7xl items-center gap-3 rounded-2xl border px-3 transition-[background-color,border-color,box-shadow] duration-300 sm:px-4",
          scrolled || open
            ? "border-border/70 bg-background/80 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="Brunei Padel League home">
          <Logo size={36} eager />
          <span className="hidden font-mono text-[0.68rem] uppercase leading-tight tracking-[0.2em] text-muted-foreground lg:block">
            Brunei
            <br />
            Padel League
          </span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-2 font-mono text-[0.78rem] transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-muted ring-1 ring-border"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 md:ml-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden h-9 items-center rounded-lg bg-foreground px-4 text-sm font-semibold text-background transition-transform hover:-translate-y-px active:translate-y-0 sm:inline-flex"
          >
            Login
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-lg text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-border bg-background/95 p-2 backdrop-blur-xl md:hidden"
          >
            {NAV.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.25 }}
              >
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg uppercase [font-variation-settings:'wdth'_125] aria-[current=page]:bg-muted"
                >
                  {item.label}
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                </Link>
              </motion.div>
            ))}
            <Link
              href="/login"
              className="mt-2 flex h-12 items-center justify-center rounded-xl bg-foreground font-semibold text-background"
            >
              Login
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

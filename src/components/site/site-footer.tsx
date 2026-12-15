"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { CONTACT } from "@/lib/site";
import { Logo } from "./logo";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/rankings?division=Men", label: "Men's Rankings" },
  { href: "/rankings?division=Women", label: "Women's Rankings" },
  { href: "/#how-it-works", label: "About BPL" },
  { href: "/organizer-apply", label: "Organize a Tournament" },
];


export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/login" || pathname === "/register") return null;

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background-deep">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 pt-20 text-center">
        <Logo size={56} />
        <p className="display mt-6 text-lg tracking-[0.12em]">Brunei Padel League</p>
        <p className="mt-3 max-w-sm font-mono text-sm leading-relaxed text-muted-foreground">
          The home of padel in Brunei. Connecting players, powering competition and building the future of padel.
        </p>
        <div className="mt-6 flex gap-2">
          <a
            href={`mailto:${CONTACT.email}`}
            aria-label={`Email ${CONTACT.email}`}
            className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            <Mail className="size-4" />
          </a>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${CONTACT.instagramHandle}`}
            className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            <InstagramIcon className="size-4" />
          </a>
        </div>

        <nav aria-label="Footer" className="mt-12 w-full border-t border-border py-6">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Outlined wordmark, stretched to the exact page width. */}
      <svg aria-hidden viewBox="0 0 1000 118" className="pointer-events-none block w-full select-none translate-y-[14%]">
        <text
          x="6"
          y="108"
          textLength="988"
          lengthAdjust="spacingAndGlyphs"
          className="fill-transparent font-display text-[132px] font-black [font-variation-settings:'wdth'_100]"
          stroke="var(--border)"
          strokeWidth="1.2"
        >
          BruneiPadelLeague
        </text>
      </svg>
    </footer>
  );
}

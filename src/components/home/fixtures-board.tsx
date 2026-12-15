"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { LevelBadge } from "@/components/players/level-badge";
import { formatDateRange } from "@/lib/format";
import type { Tournament } from "@/lib/types";

const GLYPHS = "ABCDEFGHIJKLMNOPRSTUVWXYZ0123456789";

/** Text that flicks through letters before settling, like a split-flap board. */
function Flap({ text, active, className }: { text: string; active: boolean; className?: string }) {
  const still = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!active || still) return;
    let frame = 0;
    const total = 22;
    const id = window.setInterval(() => {
      frame += 1;
      const settled = Math.floor((frame / total) * text.length);
      setShown(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (frame >= total) {
        window.clearInterval(id);
        setShown(text);
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [active, still, text]);

  return (
    <span className={className}>
      <span aria-hidden>{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

const COLS = "grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 sm:grid-cols-[11rem_minmax(0,1fr)_auto] lg:grid-cols-[12rem_minmax(0,1fr)_minmax(0,14rem)_auto]";

/**
 * Upcoming tournaments as a courtside fixtures board: navy in either theme,
 * mono columns, and a flap-style title when the board is empty.
 */
export function FixturesBoard({ tournaments }: { tournaments: Tournament[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });

  return (
    <div
      ref={ref}
      className="dark overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-navy-deep text-white shadow-[0_40px_80px_-50px_rgb(7_15_33/0.8)]"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-white/50 sm:px-7">
        <span className="flex items-center gap-2">
          <span aria-hidden className="board-led size-1.5 rounded-full bg-ball" />
          Fixtures
        </span>
        <span className="hidden sm:inline">Gold · Silver · Bronze</span>
      </div>

      <div
        aria-hidden
        className={`${COLS} border-b border-white/10 px-5 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/35 sm:px-7`}
      >
        <span className="hidden sm:block">Dates</span>
        <span>Event</span>
        <span className="hidden lg:block">Venue</span>
        <span>Level</span>
      </div>

      {tournaments.length > 0 ? (
        <ul>
          {tournaments.map((t) => (
            <li key={t.id} className="border-b border-white/[0.06] last:border-b-0">
              <Link
                href={`/tournaments/${t.id}`}
                className={`${COLS} group items-center px-5 py-5 transition-colors hover:bg-white/[0.04] sm:px-7`}
              >
                <span className="hidden font-mono text-xs text-white/60 sm:block">
                  {formatDateRange(t.startDate, t.endDate)}
                </span>
                <span className="min-w-0">
                  <span className="display flex items-center gap-2 text-base leading-tight">
                    <span className="truncate">{t.name}</span>
                    <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </span>
                  <span className="mt-1 block font-mono text-xs text-white/50 sm:hidden">
                    {formatDateRange(t.startDate, t.endDate)}
                  </span>
                </span>
                <span className="hidden truncate font-mono text-xs text-white/60 lg:block">{t.venue}</span>
                <LevelBadge level={t.level} />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="relative px-5 py-12 text-center sm:px-7 sm:py-16">
          {/* Ghost rows: the board is ready, just waiting for fixtures. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-6 px-5 opacity-[0.05] sm:px-7">
            {[0, 1, 2].map((r) => (
              <div key={r} className={`${COLS} font-mono text-sm`}>
                <span className="hidden sm:block">-- --- ----</span>
                <span>------------------</span>
                <span className="hidden lg:block">----------</span>
                <span>------</span>
              </div>
            ))}
          </div>
          <Flap
            text="NO FIXTURES YET"
            active={inView}
            className="display relative block text-[clamp(1.5rem,4vw,2.5rem)] tracking-[0.04em]"
          />
          <p className="relative mx-auto mt-4 max-w-md font-mono text-sm leading-relaxed text-white/60">
            New BPL tournaments appear here as soon as organizers publish them. Check back soon.
          </p>
        </div>
      )}
    </div>
  );
}

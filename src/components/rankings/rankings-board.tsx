"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUp, Crown, Minus, Search, X } from "lucide-react";
import { PlayerAvatar } from "@/components/players/player-avatar";
import { LevelBadge } from "@/components/players/level-badge";
import { CountUp } from "@/components/ui/count-up";
import { cn } from "@/lib/cn";
import { displayClub, filterRanked, hasPodium, podiumLabel, podiumOrder, rankPlayers, type LevelFilter } from "@/lib/rankings";
import type { Division, Player, RankedPlayer } from "@/lib/types";

const DIVISIONS: { value: Division; label: string }[] = [
  { value: "Men", label: "Men's" },
  { value: "Women", label: "Women's" },
];
const LEVELS: LevelFilter[] = ["All", "Bronze", "Silver", "Gold"];

export function RankingsBoard({ players, initialDivision }: { players: Player[]; initialDivision: Division }) {
  const [division, setDivision] = useState<Division>(initialDivision);
  const [level, setLevel] = useState<LevelFilter>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => Object.fromEntries(DIVISIONS.map((d) => [d.value, players.filter((p) => p.division === d.value).length])),
    [players],
  );
  const ranked = useMemo(() => rankPlayers(players, division), [players, division]);
  const rows = useMemo(() => filterRanked(ranked, { level, query }), [ranked, level, query]);
  const filtering = level !== "All" || query.trim() !== "";

  function chooseDivision(next: Division) {
    setDivision(next);
    const url = new URL(window.location.href);
    url.searchParams.set("division", next);
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      <div role="tablist" aria-label="Ranking category" className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card/50 p-1.5">
        {DIVISIONS.map((d) => {
          const active = d.value === division;
          return (
            <button
              key={d.value}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => chooseDivision(d.value)}
              className="relative rounded-xl px-4 py-3 text-center"
            >
              {active && (
                <motion.span
                  layoutId="division-tab"
                  className="absolute inset-0 rounded-xl bg-card-raised ring-1 ring-border"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
                />
              )}
              <span className="relative block font-display text-sm uppercase tracking-wider [font-variation-settings:'wdth'_120]">
                {d.label}
              </span>
              <span className="relative mt-0.5 block font-mono text-xs text-muted-foreground">{counts[d.value]} ranked</span>
              {active && (
                <motion.span layoutId="division-bar" className="absolute inset-x-6 bottom-0 h-0.5 rounded-full bg-accent" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search player, club or BPL ID</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search player, club or BPL ID..."
            className="h-12 w-full rounded-xl border border-border bg-card/60 pl-11 pr-10 font-mono text-sm outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 hover:border-muted-foreground/40 focus:border-accent focus:ring-4 focus:ring-accent/15 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </label>
        <div role="group" aria-label="Level" className="flex gap-1 rounded-xl border border-border bg-card/60 p-1">
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={level === l}
              onClick={() => setLevel(l)}
              className={cn(
                "relative flex-1 rounded-lg px-3.5 py-2 font-mono text-xs transition-colors sm:flex-none",
                level === l ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {level === l && (
                <motion.span layoutId="level-pill" className="absolute inset-0 rounded-lg bg-muted ring-1 ring-border" />
              )}
              <span className="relative">{l}</span>
            </button>
          ))}
        </div>
      </div>

      {!filtering && hasPodium(ranked) && <Podium key={division} rows={ranked} />}

      <section aria-labelledby="table-title" className="mt-12">
        <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
          <h2 id="table-title" className="display text-lg">
            {DIVISIONS.find((d) => d.value === division)?.label} rankings
          </h2>
          <p className="eyebrow">52-week rolling</p>
        </div>

        <div role="table" aria-labelledby="table-title" className="mt-2">
          <div role="row" className="grid grid-cols-[3rem_1fr_auto] items-center gap-3 px-3 py-3 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,12rem)_5rem_8rem]">
            {["Rank", "Player", "Club", "Move", "RallyPoints"].map((h, i) => (
              <span
                key={h}
                role="columnheader"
                className={cn(
                  "eyebrow !text-[0.62rem]",
                  (i === 2 || i === 3) && "hidden lg:block",
                  i === 3 && "text-center",
                  i === 4 && "text-right",
                )}
              >
                {h}
              </span>
            ))}
          </div>

          <AnimatePresence mode="popLayout" initial={false}>
            {rows.map((row, i) => (
              <RankingRow key={`${division}-${row.id}`} row={row} index={i} />
            ))}
          </AnimatePresence>

          {rows.length === 0 && (
            <div className="rounded-xl border border-dashed border-border px-6 py-12 text-center">
              <p className="font-mono text-sm text-muted-foreground">
                {query ? <>No players match “{query.trim()}”.</> : <>No {level === "All" ? "" : level.toLowerCase() + " "}players ranked yet.</>}
              </p>
              {filtering && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setLevel("All");
                  }}
                  className="mt-4 font-mono text-sm text-accent underline-offset-4 hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
          <span className="eyebrow !text-[0.62rem]">Movement</span>
          <span className="inline-flex items-center gap-1.5"><ArrowUp className="size-3.5 text-emerald-400" /> Moved up</span>
          <span className="inline-flex items-center gap-1.5"><ArrowDown className="size-3.5 text-rose-400" /> Moved down</span>
          <span className="inline-flex items-center gap-1.5"><Minus className="size-3.5" /> No change</span>
          <span>· Rankings recalculate after each completed tournament.</span>
        </div>
      </section>
    </>
  );
}

function Movement({ value }: { value: number }) {
  if (value > 0)
    return (
      <span className="inline-flex items-center gap-0.5 text-emerald-400">
        <ArrowUp className="size-3.5" aria-hidden />
        {value}
        <span className="sr-only">places up</span>
      </span>
    );
  if (value < 0)
    return (
      <span className="inline-flex items-center gap-0.5 text-rose-400">
        <ArrowDown className="size-3.5" aria-hidden />
        {Math.abs(value)}
        <span className="sr-only">places down</span>
      </span>
    );
  return (
    <span className="text-muted-foreground">
      <Minus className="mx-auto size-3.5" aria-hidden />
      <span className="sr-only">No change</span>
    </span>
  );
}

function RankingRow({ row, index }: { row: RankedPlayer; index: number }) {
  const club = displayClub(row.club);
  return (
    <motion.div
      role="row"
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0, transition: { delay: Math.min(index * 0.035, 0.5), duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
    >
      <Link
        href={`/players/${row.id}`}
        className="group grid grid-cols-[3rem_1fr_auto] items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-card lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,12rem)_5rem_8rem]"
      >
        <span role="cell" className="font-display text-lg text-muted-foreground transition-colors group-hover:text-foreground">
          {row.rank}
        </span>
        <span role="cell" className="flex min-w-0 items-center gap-3">
          <PlayerAvatar name={row.name} photoUrl={row.photoUrl} size={40} />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{row.name}</span>
            <span className="flex items-center gap-2 whitespace-nowrap font-mono text-xs text-muted-foreground">
              {row.bplId}
              <LevelBadge level={row.level} className="!px-1.5 !py-0 !text-[0.55rem]" />
            </span>
          </span>
        </span>
        <span role="cell" className="hidden truncate font-mono text-sm text-muted-foreground lg:block">
          {club ?? "—"}
        </span>
        <span role="cell" className="hidden text-center font-mono text-xs lg:block">
          <Movement value={row.movement} />
        </span>
        <span role="cell" className="text-right font-display text-lg">
          {row.points.toLocaleString("en-GB")}
        </span>
      </Link>
    </motion.div>
  );
}

function Podium({ rows }: { rows: RankedPlayer[] }) {
  const ordered = podiumOrder(rows);
  const heights = ["h-24", "h-36", "h-16"];

  return (
    <ol aria-label="Top three" className="mt-14 grid grid-cols-3 items-end gap-2 sm:gap-5">
      {ordered.map((row) => {
        const place = rows.indexOf(row); // position on the podium: 0 = centre
        const club = displayClub(row.club);
        const isChampion = row.rank === 1;
        return (
          <li key={row.id} className={cn("flex flex-col items-center text-center", place === 0 ? "order-2" : place === 1 ? "order-1" : "order-3")}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + (2 - place) * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full flex-col items-center px-1"
            >
              {isChampion && <Crown className="mb-2 size-5 text-[#F0CE7A]" aria-hidden />}
              <Link href={`/players/${row.id}`} className="group flex flex-col items-center">
                <PlayerAvatar
                  name={row.name}
                  photoUrl={row.photoUrl}
                  size={isChampion ? 88 : 64}
                  className={cn("transition-transform group-hover:-translate-y-1", isChampion && "ring-2 ring-[#F0CE7A]/70")}
                />
                <span className="mt-3 line-clamp-2 text-sm font-semibold leading-tight sm:text-base">{row.name}</span>
              </Link>
              <span className="mt-1 font-mono text-[0.65rem] text-muted-foreground">
                {row.bplId}
                {club ? ` · ${club}` : ""}
              </span>
              <span className="mt-2 font-display text-xl sm:text-2xl">
                <CountUp value={row.points} />
              </span>
              <span className="eyebrow !text-[0.55rem]">RallyPoints</span>
            </motion.div>
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.1 + (2 - place) * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "mt-4 flex w-full origin-bottom items-start justify-center rounded-t-xl border border-b-0 pt-3",
                heights[ordered.indexOf(row)],
                isChampion ? "border-[#F0CE7A]/40 bg-gradient-to-b from-[#3A2F12] to-transparent" : "border-border bg-gradient-to-b from-card-raised to-transparent",
              )}
            >
              <span className="flex flex-col items-center">
                <span className="font-display text-2xl leading-none">{row.rank}</span>
                <span className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
                  {podiumLabel(row.rank)}
                </span>
              </span>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}

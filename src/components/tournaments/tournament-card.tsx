import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { LevelBadge } from "@/components/players/level-badge";
import { formatDateRange } from "@/lib/format";
import type { Tournament } from "@/lib/types";

export function TournamentCard({ tournament: t }: { tournament: Tournament }) {
  const spotsLeft = Math.max(t.spotsTotal - t.spotsTaken, 0);
  const filled = t.spotsTotal > 0 ? t.spotsTaken / t.spotsTotal : 0;

  return (
    <Link
      href={`/tournaments/${t.id}`}
      className="group relative flex flex-col rounded-[var(--radius-card)] border border-border bg-card p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/60"
    >
      <div className="flex items-start justify-between gap-4">
        <LevelBadge level={t.level} />
        <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
      <h3 className="display mt-5 text-xl leading-tight">{t.name}</h3>
      <dl className="mt-4 space-y-2 font-mono text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <dt className="sr-only">Dates</dt>
          <CalendarDays className="size-4" aria-hidden />
          <dd>{formatDateRange(t.startDate, t.endDate)}</dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="sr-only">Venue</dt>
          <MapPin className="size-4" aria-hidden />
          <dd>{t.venue}</dd>
        </div>
      </dl>
      <div className="mt-6">
        <div className="h-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-accent" style={{ width: `${filled * 100}%` }} />
        </div>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          {spotsLeft} of {t.spotsTotal} spots left
        </p>
      </div>
    </Link>
  );
}

import Link from "next/link";
import { CountUp } from "@/components/ui/count-up";
import { LevelBadge } from "./level-badge";
import { PlayerAvatar } from "./player-avatar";
import type { Player } from "@/lib/types";

export function PlayerCard({ player, position }: { player: Player; position: number }) {
  return (
    <Link
      href={`/players/${player.id}`}
      className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/60"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-3 -top-6 font-display text-[6.5rem] font-black leading-none text-foreground/[0.04] [font-variation-settings:'wdth'_125] transition-colors group-hover:text-accent/10"
      >
        {position}
      </span>
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm text-muted-foreground">#{position}</span>
        <LevelBadge level={player.level} />
      </div>
      <PlayerAvatar name={player.name} photoUrl={player.photoUrl} size={64} className="mt-6" />
      <p className="mt-4 text-lg font-semibold leading-tight">{player.name}</p>
      <p className="mt-1 font-mono text-xs text-muted-foreground">{player.bplId}</p>
      <p className="mt-5 border-t border-border pt-4 font-mono text-sm">
        <CountUp value={player.points} className="font-display text-xl" /> <span className="text-muted-foreground">pts</span>
      </p>
    </Link>
  );
}

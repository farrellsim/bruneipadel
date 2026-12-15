import type { Division, Level, Player, RankedPlayer } from "./types";

/**
 * Ranks one division by RallyPoints. Tied players share a rank and the next
 * rank is skipped (1, 2, 2, 4); ties are listed by name.
 */
export function rankPlayers(players: Player[], division: Division): RankedPlayer[] {
  const sorted = players
    .filter((p) => p.division === division)
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));

  return sorted.map((p, i) => {
    const firstWithSamePoints = sorted.findIndex((q) => q.points === p.points);
    return { ...p, rank: firstWithSamePoints === -1 ? i + 1 : firstWithSamePoints + 1 };
  });
}

export type LevelFilter = Level | "All";

/** Narrows ranked rows by level and a free-text search; national ranks stay as they are. */
export function filterRanked(
  rows: RankedPlayer[],
  { level, query }: { level: LevelFilter; query: string },
): RankedPlayer[] {
  const q = query.trim().toLowerCase();
  return rows.filter((r) => {
    if (level !== "All" && r.level !== level) return false;
    if (!q) return true;
    return [r.name, r.bplId, displayClub(r.club) ?? ""].some((field) =>
      field.toLowerCase().includes(q),
    );
  });
}

/** Top three arranged for a podium: second, first, third. */
export function podiumOrder(rows: RankedPlayer[]): RankedPlayer[] {
  const [first, second, third] = rows;
  return [second, first, third].filter((r): r is RankedPlayer => Boolean(r));
}

/** A podium only means something once someone has earned points; before that everyone ties at 0. */
export function hasPodium(rows: RankedPlayer[]): boolean {
  return (rows[0]?.points ?? 0) > 0;
}

/** Podium title from the shared rank, so tied players get the same title. */
export function podiumLabel(rank: number): "Champion" | "Runner-up" | "Third" {
  return rank === 1 ? "Champion" : rank === 2 ? "Runner-up" : "Third";
}

const NO_CLUB = new Set(["", "na", "n/a", "none", "no club", "any", "not applicable", "-", "—"]);

/** Club as it should be shown, or null when the player has none. */
export function displayClub(club: string | null): string | null {
  if (club === null) return null;
  const trimmed = club.trim();
  return NO_CLUB.has(trimmed.toLowerCase()) ? null : trimmed;
}

import type { Player, Tournament } from "../types";
import { players } from "./players";
import { tournaments } from "./tournaments";

/*
 * The only place pages read data from. Phase 2 swaps these bodies for Supabase
 * queries; the signatures stay the same.
 */

export async function getPlayers(): Promise<Player[]> {
  return players;
}

export async function getPlayer(id: string): Promise<Player | null> {
  return players.find((p) => p.id === id) ?? null;
}

/** The four newest players, newest first, as the old home page showed them. */
export async function getFeaturedPlayers(): Promise<Player[]> {
  return [...players].sort((a, b) => b.bplId.localeCompare(a.bplId)).slice(0, 4);
}

export async function getTournaments(): Promise<Tournament[]> {
  return [...tournaments].sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export async function getUpcomingTournaments(limit = 3): Promise<Tournament[]> {
  const all = await getTournaments();
  return all.filter((t) => t.status !== "completed").slice(0, limit);
}

export async function getTournament(id: string): Promise<Tournament | null> {
  return tournaments.find((t) => t.id === id) ?? null;
}

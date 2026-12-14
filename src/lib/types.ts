export type Division = "Men" | "Women";
export type Level = "Bronze" | "Silver" | "Gold";
export type CourtSide = "Left" | "Right" | "Both";

export interface PlayerStats {
  tournaments: number;
  matches: number;
  wins: number;
  losses: number;
  titles: number;
  finals: number;
  semiFinals: number;
}

export interface PointsEntry {
  tournamentId: string;
  tournamentName: string;
  date: string; // ISO date
  points: number;
  finish: string;
}

export interface ExternalResult {
  id: string;
  event: string;
  date: string; // ISO date
  finish: string;
  points: number;
}

export interface Player {
  /** Stable URL id carried over from the old site. */
  id: string;
  /** National player ID, e.g. BPL-0001. Never reused. */
  bplId: string;
  name: string;
  division: Division;
  level: Level;
  /** Club as entered by the player; null when none. */
  club: string | null;
  nationality: string | null;
  side: CourtSide | null;
  photoUrl: string | null;
  /** RallyPoints over the rolling 52 weeks. */
  points: number;
  /** Rank change since the last completed tournament (positive = moved up). */
  movement: number;
  stats: PlayerStats;
  history: PointsEntry[];
  externalResults: ExternalResult[];
}

export type TournamentStatus = "upcoming" | "ongoing" | "completed";

export interface Tournament {
  id: string;
  name: string;
  level: Level;
  status: TournamentStatus;
  startDate: string; // ISO date
  endDate: string; // ISO date
  venue: string;
  categories: string[];
  entryFee: string | null;
  spotsTotal: number;
  spotsTaken: number;
  organizer: string;
  description: string;
}

export interface RankedPlayer extends Player {
  rank: number;
}

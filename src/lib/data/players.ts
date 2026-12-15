import type { Player } from "../types";

/**
 * Players carried over from the old site (15 Dec 2026). Phase 2 replaces this
 * file with Supabase reads behind the same functions in ./index.ts.
 */
type Seed = Pick<Player, "id" | "bplId" | "name" | "division" | "level"> &
  Partial<Pick<Player, "club" | "nationality" | "side">>;

const seed: Seed[] = [
  { id: "6b0e737a17466f72d5328f96", bplId: "BPL-0001", name: "Locqminal Hakim Abd Majid", division: "Men", level: "Bronze" },
  { id: "6b0e74c439fc7ed46331fd66", bplId: "BPL-0002", name: "Mohammed Zul-Hilmi Haji Mohammad Ali", division: "Men", level: "Bronze" },
  { id: "6b0e77ab70882b3ffba98030", bplId: "BPL-0003", name: "ZakPaul", division: "Men", level: "Bronze" },
  { id: "6b0e77b9858586a24bce46bf", bplId: "BPL-0004", name: "Helmi Majid", division: "Men", level: "Silver" },
  { id: "6b0e784ffb141235904cadae", bplId: "BPL-0005", name: "Haziq Shamshul", division: "Men", level: "Bronze" },
  { id: "6b0e8494047f49e706c26521", bplId: "BPL-0006", name: "Ak Muhsin Pg Masri", division: "Men", level: "Silver" },
  { id: "6b0e8dce84c65f2f51d41a9c", bplId: "BPL-0007", name: "Shahmi Shamsul", division: "Men", level: "Bronze" },
  { id: "6b0e8fc1a2ed6d72e7160350", bplId: "BPL-0008", name: "Majeedah Muluddin", division: "Women", level: "Bronze" },
  { id: "6b0e9f4126768a5993c88aec", bplId: "BPL-0009", name: "Adib Ansrawi", division: "Men", level: "Bronze" },
  { id: "6b0ea0c25714a889c05e9e88", bplId: "BPL-0010", name: "Haziq Kasyful", division: "Men", level: "Bronze" },
  { id: "6b0eccba05004f442095d09a", bplId: "BPL-0011", name: "Mohammad Hilmi Hassan", division: "Men", level: "Bronze" },
  { id: "6b104adfa70c6a0615856a5d", bplId: "BPL-0012", name: "ejoy Metussin", division: "Men", level: "Gold", club: "None", nationality: "Brunei National", side: "Both" },
  { id: "6b10df47616fc5552062790f", bplId: "BPL-0013", name: "Azim Damit", division: "Men", level: "Bronze", club: "No club", nationality: "Brunei National", side: "Both" },
  { id: "6b110554f518c96b9e96230b", bplId: "BPL-0014", name: "Hafiz S", division: "Men", level: "Silver", club: "Any", nationality: "Brunei National", side: "Both" },
  { id: "6b110590e76b56db4921126e", bplId: "BPL-0015", name: "Hazmie H", division: "Men", level: "Bronze", club: "NA", nationality: "Brunei National", side: "Both" },
  { id: "6b19294403cb987728ddb8b3", bplId: "BPL-0016", name: "Nisa M", division: "Women", level: "Bronze", club: "Not Applicable", nationality: "Brunei National", side: "Right" },
];

export const players: Player[] = seed.map((s) => ({
  club: null,
  nationality: null,
  side: null,
  photoUrl: null,
  points: 0,
  movement: 0,
  stats: { tournaments: 0, matches: 0, wins: 0, losses: 0, titles: 0, finals: 0, semiFinals: 0 },
  history: [],
  externalResults: [],
  ...s,
}));

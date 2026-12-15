"use client";

import { useSearchParams } from "next/navigation";
import type { Division, Player } from "@/lib/types";
import { RankingsBoard } from "./rankings-board";

/** Opens the board on the division named in ?division=, Men's by default. */
export function RankingsFromUrl({ players }: { players: Player[] }) {
  const param = useSearchParams().get("division");
  const division: Division = param?.toLowerCase() === "women" ? "Women" : "Men";
  return <RankingsBoard key={division} players={players} initialDivision={division} />;
}

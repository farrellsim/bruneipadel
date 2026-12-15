import { describe, expect, it } from "vitest";
import { displayClub, filterRanked, hasPodium, podiumLabel, podiumOrder, rankPlayers } from "./rankings";
import type { Player } from "./types";

function player(overrides: Partial<Player>): Player {
  return {
    id: overrides.bplId ?? "x",
    bplId: "BPL-0000",
    name: "Player",
    division: "Men",
    level: "Bronze",
    club: null,
    nationality: null,
    side: null,
    photoUrl: null,
    points: 0,
    movement: 0,
    stats: { tournaments: 0, matches: 0, wins: 0, losses: 0, titles: 0, finals: 0, semiFinals: 0 },
    history: [],
    externalResults: [],
    ...overrides,
  };
}

const players = [
  player({ bplId: "BPL-0001", name: "Zak", points: 120, level: "Gold", club: "Rimba Padel" }),
  player({ bplId: "BPL-0002", name: "Adib", points: 300 }),
  player({ bplId: "BPL-0003", name: "Haziq", points: 120, level: "Silver" }),
  player({ bplId: "BPL-0004", name: "Helmi", points: 40 }),
  player({ bplId: "BPL-0005", name: "Nisa", points: 500, division: "Women" }),
];

describe("rankPlayers", () => {
  it("ranks one division by points, highest first", () => {
    const rows = rankPlayers(players, "Men");
    expect(rows.map((r) => r.name)).toEqual(["Adib", "Haziq", "Zak", "Helmi"]);
  });

  it("gives tied players the same rank and skips the next one", () => {
    const rows = rankPlayers(players, "Men");
    expect(rows.map((r) => r.rank)).toEqual([1, 2, 2, 4]);
  });

  it("orders tied players by name", () => {
    const rows = rankPlayers(players, "Men");
    expect(rows[1].name).toBe("Haziq");
    expect(rows[2].name).toBe("Zak");
  });

  it("keeps divisions apart", () => {
    expect(rankPlayers(players, "Women").map((r) => r.name)).toEqual(["Nisa"]);
  });

  it("ranks everyone first when nobody has points yet", () => {
    const rows = rankPlayers(players.map((p) => ({ ...p, points: 0 })), "Men");
    expect(rows.every((r) => r.rank === 1)).toBe(true);
  });
});

describe("filterRanked", () => {
  const rows = rankPlayers(players, "Men");

  it("filters by level and keeps the national rank", () => {
    const gold = filterRanked(rows, { level: "Gold", query: "" });
    expect(gold.map((r) => [r.name, r.rank])).toEqual([["Zak", 2]]);
  });

  it("searches name, club and BPL ID, ignoring case", () => {
    expect(filterRanked(rows, { level: "All", query: "hel" }).map((r) => r.name)).toEqual(["Helmi"]);
    expect(filterRanked(rows, { level: "All", query: "rimba" }).map((r) => r.name)).toEqual(["Zak"]);
    expect(filterRanked(rows, { level: "All", query: "bpl-0003" }).map((r) => r.name)).toEqual(["Haziq"]);
  });

  it("ignores surrounding spaces in the search", () => {
    expect(filterRanked(rows, { level: "All", query: "  adib " })).toHaveLength(1);
  });
});

describe("podiumOrder", () => {
  it("puts first in the middle: second, first, third", () => {
    const rows = rankPlayers(players, "Men");
    expect(podiumOrder(rows).map((r) => r.name)).toEqual(["Haziq", "Adib", "Zak"]);
  });

  it("handles fewer than three players", () => {
    const rows = rankPlayers(players, "Women");
    expect(podiumOrder(rows).map((r) => r.name)).toEqual(["Nisa"]);
  });
});

describe("hasPodium", () => {
  it("is false while nobody has earned points", () => {
    const rows = rankPlayers([player({ name: "A", points: 0 }), player({ name: "B", points: 0 })], "Men");
    expect(hasPodium(rows)).toBe(false);
  });

  it("is true once the leader has points", () => {
    expect(hasPodium(rankPlayers(players, "Men"))).toBe(true);
  });

  it("is false for an empty division", () => {
    expect(hasPodium([])).toBe(false);
  });
});

describe("podiumLabel", () => {
  it("follows the shared rank, not the position", () => {
    expect([1, 1, 3].map(podiumLabel)).toEqual(["Champion", "Champion", "Third"]);
    expect([1, 2, 2].map(podiumLabel)).toEqual(["Champion", "Runner-up", "Runner-up"]);
  });
});

describe("displayClub", () => {
  it.each(["NA", "N/A", "None", "No club", "Any", "Not Applicable", " ", null])(
    "treats %s as no club",
    (value) => {
      expect(displayClub(value)).toBeNull();
    },
  );

  it("keeps a real club name", () => {
    expect(displayClub(" Rimba Padel ")).toBe("Rimba Padel");
  });
});

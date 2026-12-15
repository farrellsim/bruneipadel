import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Medal, ShieldCheck, Trophy } from "lucide-react";
import { LevelBadge } from "@/components/players/level-badge";
import { PlayerAvatar } from "@/components/players/player-avatar";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { getPlayer, getPlayers } from "@/lib/data";
import { formatDate, winRate } from "@/lib/format";
import { displayClub, rankPlayers } from "@/lib/rankings";
import { CourtLines } from "@/components/ui/court-lines";

export async function generateStaticParams() {
  const players = await getPlayers();
  return players.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/players/[id]">): Promise<Metadata> {
  const { id } = await params;
  const player = await getPlayer(id);
  return { title: player ? `${player.name} (${player.bplId})` : "Player not found" };
}

function Panel({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-[var(--radius-card)] border border-border bg-card p-6 ${className}`}>
      <h2 className="eyebrow mb-5">{title}</h2>
      {children}
    </section>
  );
}

export default function PlayerPage({ params }: PageProps<"/players/[id]">) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <PlayerProfile params={params} />
    </Suspense>
  );
}

function ProfileSkeleton() {
  return (
    <div aria-busy className="mx-auto max-w-6xl animate-pulse px-5 pb-24 pt-40 sm:px-8">
      <div className="flex items-center gap-5">
        <div className="size-24 rounded-full bg-muted" />
        <div className="h-10 w-64 rounded-lg bg-muted" />
      </div>
      <div className="mt-12 grid gap-5 lg:grid-cols-[22rem_1fr]">
        <div className="h-80 rounded-2xl bg-muted" />
        <div className="h-80 rounded-2xl bg-muted" />
      </div>
    </div>
  );
}

async function PlayerProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [player, players] = await Promise.all([getPlayer(id), getPlayers()]);
  if (!player) notFound();

  const rank = rankPlayers(players, player.division).find((r) => r.id === player.id)?.rank;
  const club = displayClub(player.club);
  const s = player.stats;
  const stats = [
    ["Tournaments", s.tournaments],
    ["Matches", s.matches],
    ["Wins", s.wins],
    ["Losses", s.losses],
    ["Win rate", winRate(s.wins, s.matches)],
    ["Titles", s.titles],
    ["Finals", s.finals],
    ["Semi-finals", s.semiFinals],
  ] as const;
  const details = [
    player.division,
    `${player.level} level`,
    player.nationality,
    player.side ? `${player.side} side` : null,
  ].filter(Boolean);

  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-border bg-background-deep pb-12 pt-32 sm:pt-40">
        <CourtLines className="[mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div aria-hidden className="absolute -left-32 top-0 -z-10 size-[28rem] rounded-full bg-accent/10 blur-[110px]" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link href="/rankings" className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> Rankings
          </Link>
          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-5">
              <PlayerAvatar name={player.name} photoUrl={player.photoUrl} size={96} className="ring-2 ring-accent/40" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="display text-[clamp(1.75rem,5vw,3rem)]">{player.name}</h1>
                  <span className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">{player.bplId}</span>
                </div>
                <p className="mt-2 font-mono text-sm">
                  <span aria-label="Brunei">🇧🇳</span> Brunei #{rank ?? "—"} · {club ?? "Independent"}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                  <LevelBadge level={player.level} />
                  {details.join(" · ")}
                </p>
              </div>
            </div>
            <div className="sm:text-right">
              <CountUp value={player.points} className="display block text-6xl" />
              <span className="eyebrow">RallyPoints</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-5 px-5 py-12 sm:px-8 lg:grid-cols-[22rem_1fr]">
        <div className="space-y-5">
          <Reveal>
            <Panel title="Statistics">
              <dl className="grid grid-cols-2 gap-2">
                {stats.map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-muted/60 p-3">
                    <dt className="font-mono text-[0.68rem] text-muted-foreground">{label}</dt>
                    <dd className="mt-1 font-display text-xl">{value}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          </Reveal>
          <Reveal delay={0.06}>
            <Panel title="Achievements">
              <ul className="space-y-3 font-mono text-sm">
                <li className="flex items-center gap-3"><Trophy className="size-4 text-[#F0CE7A]" aria-hidden /> {s.titles} Tournament Titles</li>
                <li className="flex items-center gap-3"><Medal className="size-4 text-[#D3DBE6]" aria-hidden /> {s.finals} Finals</li>
                <li className="flex items-center gap-3"><Award className="size-4 text-[#E5A87E]" aria-hidden /> {s.semiFinals} Semi-finals</li>
              </ul>
            </Panel>
          </Reveal>
        </div>

        <div className="space-y-5">
          <Reveal delay={0.04}>
            <Panel title="RallyPoint history">
              {player.history.length === 0 ? (
                <p className="py-8 text-center font-mono text-sm text-muted-foreground">No points earned yet.</p>
              ) : (
                <ul className="divide-y divide-border">
                  {player.history.map((h) => (
                    <li key={h.tournamentId + h.date} className="flex items-center justify-between gap-4 py-3">
                      <span>
                        <span className="block font-semibold">{h.tournamentName}</span>
                        <span className="font-mono text-xs text-muted-foreground">{formatDate(h.date)} · {h.finish}</span>
                      </span>
                      <span className="font-display">+{h.points}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-4 flex items-center justify-between border-t border-border pt-4 font-semibold">
                Total <span className="font-display">{player.points.toLocaleString("en-GB")} RallyPoints</span>
              </p>
            </Panel>
          </Reveal>
          <Reveal delay={0.1}>
            <Panel title="External tournament results">
              <p className="flex gap-2 font-mono text-xs leading-relaxed text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                Verified results from tournaments outside the BPL circuit. External points count towards the official
                RallyPoints total.
              </p>
              {player.externalResults.length === 0 ? (
                <p className="py-8 text-center font-mono text-sm text-muted-foreground">No verified external results yet.</p>
              ) : (
                <ul className="mt-4 divide-y divide-border">
                  {player.externalResults.map((r) => (
                    <li key={r.id} className="flex items-center justify-between gap-4 py-3">
                      <span>
                        <span className="block font-semibold">{r.event}</span>
                        <span className="font-mono text-xs text-muted-foreground">{formatDate(r.date)} · {r.finish}</span>
                      </span>
                      <span className="font-display">+{r.points}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </Reveal>
        </div>
      </div>
    </>
  );
}

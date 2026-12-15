import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Intro } from "@/components/home/intro";
import { Hero } from "@/components/home/hero";
import { Journey } from "@/components/home/journey";
import { NumberOne } from "@/components/home/number-one";
import { OrganizerCallout } from "@/components/home/organizer-callout";
import { JoinCallout } from "@/components/home/join-callout";
import { PlayerCard } from "@/components/players/player-card";
import { TournamentCard } from "@/components/tournaments/tournament-card";
import { EmptyCourt } from "@/components/tournaments/empty-court";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedPlayers, getPlayers, getUpcomingTournaments } from "@/lib/data";

export default async function HomePage() {
  const [players, featured, upcoming] = await Promise.all([
    getPlayers(),
    getFeaturedPlayers(),
    getUpcomingTournaments(3),
  ]);

  return (
    <>
      <Intro />
      <Hero playerCount={players.length} />

      <section id="how-it-works" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Player Journey" title="From first serve to national rank.">
              A clean, verified path for every Bruneian padel player. Four steps. No shortcuts.
            </SectionHeading>
          </Reveal>
          <Journey />
        </div>
      </section>

      <NumberOne />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-5 sm:px-8">
          <div>
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title="Upcoming tournaments" />
              <Link
                href="/tournaments"
                className="group inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-foreground"
              >
                View all <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
            <Reveal delay={0.08} className="mt-10">
              {upcoming.length > 0 ? (
                <div className="grid gap-5 md:grid-cols-3">
                  {upcoming.map((t) => (
                    <TournamentCard key={t.id} tournament={t} />
                  ))}
                </div>
              ) : (
                <EmptyCourt title="No upcoming tournaments.">
                  New BPL tournaments appear here as soon as organizers publish them. Check back soon.
                </EmptyCourt>
              )}
            </Reveal>
            <Reveal delay={0.12} className="mt-6">
              <OrganizerCallout />
            </Reveal>
          </div>

          <div>
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title="Featured players" />
              <Link
                href="/rankings"
                className="group inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-foreground"
              >
                Full rankings <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={0.06 * i}>
                  <PlayerCard player={p} position={i + 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <JoinCallout />
    </>
  );
}

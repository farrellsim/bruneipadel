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

      <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
            <SectionHeading eyebrow="Player Journey" title="From first serve to national rank." />
            <p className="max-w-md font-mono text-sm leading-relaxed text-muted-foreground lg:justify-self-end lg:pb-1">
              A clean, verified path for every Bruneian padel player. Four steps. No shortcuts.
            </p>
          </Reveal>
          <Journey />
        </div>
      </section>

      <NumberOne />

      {/* Tournaments: on desktop the heading and organizer card hold a side column and the fixtures fill the rest;
          on a phone the fixtures come straight after the heading. */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14">
          <Reveal>
            <SectionHeading title="Upcoming tournaments" />
            <Link
              href="/tournaments"
              className="group mt-5 inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-foreground"
            >
              View all <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {upcoming.length > 0 ? (
              <div className="grid gap-4">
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
          <Reveal delay={0.12} className="lg:col-start-1 lg:row-start-2">
            <OrganizerCallout stacked />
          </Reveal>
        </div>
      </section>

      {/* Featured players: a centred heading over a single row of passes. */}
      <section className="border-t border-border bg-background-deep py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-center text-center">
            <SectionHeading title="Featured players" className="flex flex-col items-center" />
            <Link
              href="/rankings"
              className="group mt-5 inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-foreground"
            >
              Full rankings <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={0.06 * i}>
                <PlayerCard player={p} position={i + 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <JoinCallout />
    </>
  );
}

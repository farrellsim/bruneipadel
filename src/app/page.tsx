import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Intro } from "@/components/home/intro";
import { Hero } from "@/components/home/hero";
import { Journey } from "@/components/home/journey";
import { NumberOne } from "@/components/home/number-one";
import { FixturesBoard } from "@/components/home/fixtures-board";
import { PlayerPasses } from "@/components/home/player-passes";
import { OrganizerCallout } from "@/components/home/organizer-callout";
import { JoinCallout } from "@/components/home/join-callout";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedPlayers, getUpcomingTournaments } from "@/lib/data";

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-foreground"
    >
      {children} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export default async function HomePage() {
  const [featured, upcoming] = await Promise.all([getFeaturedPlayers(), getUpcomingTournaments(3)]);

  return (
    <>
      <Intro />
      <Hero />
      <Journey />
      <NumberOne />

      {/* Tournaments: a courtside fixtures board, then the organizer invitation as a wide band. */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <SectionHeading title="Upcoming tournaments" />
            <MoreLink href="/tournaments">View all</MoreLink>
          </Reveal>
          <Reveal delay={0.08} className="mt-8">
            <FixturesBoard tournaments={upcoming} />
          </Reveal>
          <Reveal delay={0.12} className="mt-4">
            <OrganizerCallout />
          </Reveal>
        </div>
      </section>

      {/* Featured players: the newest passes, dealt onto the table. */}
      <section className="overflow-hidden border-t border-border bg-background-deep py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-center gap-5 text-center">
            <SectionHeading title="Featured players" className="flex flex-col items-center" />
            <MoreLink href="/rankings">Full rankings</MoreLink>
          </Reveal>
          <PlayerPasses players={featured} />
        </div>
      </section>

      <JoinCallout />
    </>
  );
}

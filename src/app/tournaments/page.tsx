import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { OrganizerCallout } from "@/components/home/organizer-callout";
import { TournamentCard } from "@/components/tournaments/tournament-card";
import { EmptyCourt } from "@/components/tournaments/empty-court";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { getTournaments } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tournaments",
  description:
    "Compete in official BPL tournaments across Brunei. Find your next event, register your pair and climb the national rankings.",
};

export default async function TournamentsPage() {
  const tournaments = await getTournaments();

  return (
    <>
      <PageHeader eyebrow="Brunei Padel League · Official calendar" title="Tournaments">
        <p className="mt-6 max-w-xl font-mono text-[0.95rem] leading-relaxed text-muted-foreground">
          Compete in official BPL tournaments across Brunei. Find your next event, register your pair and climb the
          national rankings.
        </p>
        <a
          href="#calendar"
          className="group mt-8 inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card/60 px-5 text-sm font-semibold transition-colors hover:border-accent"
        >
          Explore Tournaments
          <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
        </a>
      </PageHeader>

      <div id="calendar" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-5 py-12 sm:px-8 sm:py-16">
        <Reveal>
          <OrganizerCallout />
        </Reveal>
        <Reveal delay={0.08}>
          {tournaments.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tournaments.map((t) => (
                <TournamentCard key={t.id} tournament={t} />
              ))}
            </div>
          ) : (
            <EmptyCourt title="No tournaments published yet">
              New BPL tournaments appear here as soon as organizers publish them. Check back soon.
            </EmptyCourt>
          )}
        </Reveal>
      </div>
    </>
  );
}

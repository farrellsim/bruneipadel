import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Ticket, Users } from "lucide-react";
import { LevelBadge } from "@/components/players/level-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { getTournament, getTournaments } from "@/lib/data";
import { formatDateRange } from "@/lib/format";

const PLACEHOLDER = "__none__";

export async function generateStaticParams() {
  const tournaments = await getTournaments();
  // Cache Components needs at least one param at build time; the placeholder 404s.
  return tournaments.length ? tournaments.map((t) => ({ id: t.id })) : [{ id: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/tournaments/[id]">): Promise<Metadata> {
  const { id } = await params;
  const t = await getTournament(id);
  return { title: t?.name ?? "Tournament not found" };
}

export default function TournamentPage({ params }: PageProps<"/tournaments/[id]">) {
  return (
    <Suspense fallback={<div aria-busy className="mx-auto h-[70vh] max-w-5xl animate-pulse px-5 pt-40"><div className="h-14 w-2/3 rounded-xl bg-muted" /></div>}>
      <TournamentDetails params={params} />
    </Suspense>
  );
}

async function TournamentDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTournament(id);
  if (!t) notFound();

  const facts = [
    { icon: CalendarDays, label: "Dates", value: formatDateRange(t.startDate, t.endDate) },
    { icon: MapPin, label: "Venue", value: t.venue },
    { icon: Users, label: "Spots", value: `${Math.max(t.spotsTotal - t.spotsTaken, 0)} of ${t.spotsTotal} left` },
    { icon: Ticket, label: "Entry", value: t.entryFee ?? "Free" },
  ];

  return (
    <article className="mx-auto max-w-5xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <Link href="/tournaments" className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Tournaments
      </Link>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <LevelBadge level={t.level} />
        <span className="eyebrow">Organised by {t.organizer}</span>
      </div>
      <h1 className="display mt-5 text-[clamp(2.25rem,7vw,4.5rem)]">{t.name}</h1>
      <dl className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-border bg-border sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="bg-card p-5">
            <dt className="eyebrow flex items-center gap-2 !text-[0.62rem]">
              <f.icon className="size-3.5" aria-hidden /> {f.label}
            </dt>
            <dd className="mt-2 font-semibold">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_18rem]">
        <p className="font-mono text-[0.95rem] leading-relaxed text-muted-foreground">{t.description}</p>
        <div className="space-y-4">
          <h2 className="eyebrow">Categories</h2>
          <ul className="flex flex-wrap gap-2">
            {t.categories.map((c) => (
              <li key={c} className="rounded-full border border-border px-3 py-1 font-mono text-xs">
                {c}
              </li>
            ))}
          </ul>
          <ButtonLink href="/login" className="w-full">
            Register your pair
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

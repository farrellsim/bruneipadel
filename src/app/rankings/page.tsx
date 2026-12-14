import type { Metadata } from "next";
import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { RankingsBoard } from "@/components/rankings/rankings-board";
import { RankingsFromUrl } from "@/components/rankings/rankings-from-url";
import { PageHeader } from "@/components/ui/page-header";
import { getPlayers } from "@/lib/data";

export const metadata: Metadata = {
  title: "National Rankings",
  description: "Official BPL ranking. Rolling 52-week RallyPoints for the men's and women's divisions.",
};

export default async function RankingsPage() {
  const players = await getPlayers();

  return (
    <>
      <PageHeader
        title="National Rankings"
        eyebrow={
          <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
            <ShieldCheck className="size-3.5" aria-hidden /> Official BPL ranking <span aria-hidden>·</span> Rolling 52-week RallyPoints
          </span>
        }
      />
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <Suspense fallback={<RankingsBoard players={players} initialDivision="Men" />}>
          <RankingsFromUrl players={players} />
        </Suspense>
      </div>
    </>
  );
}

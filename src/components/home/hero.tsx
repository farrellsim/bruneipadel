import { ArrowRight, TrendingUp } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { ButtonLink } from "@/components/ui/button-link";
import { CONTACT } from "@/lib/site";
import { HeroBackdrop } from "./hero-backdrop";
import { ScoreTicker } from "./score-ticker";

export function Hero({ playerCount }: { playerCount: number }) {
  const ticker = [
    `${playerCount} registered players`,
    "Men's & Women's divisions",
    "Gold · Silver · Bronze",
    "RallyPoints over a rolling 52 weeks",
    "Only verified results count",
    `Follow ${CONTACT.instagramHandle}`,
  ];

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep text-white lg:min-h-[min(100svh,54rem)]">
      <HeroBackdrop />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-14 pt-28 sm:px-8">
        <p className="hero-rise eyebrow !text-white/60" style={{ "--d": "0s" } as React.CSSProperties}>
          Brunei · Official national league
        </p>
        <h1
          className="hero-rise display mt-5 max-w-[12ch] text-[clamp(2.5rem,5.6vw,5rem)] text-white"
          style={{ "--d": "0.08s" } as React.CSSProperties}
        >
          Brunei Padel League
        </h1>
        <p
          className="hero-rise mt-5 font-mono text-base tracking-[0.18em] text-[#7DA6E6]"
          style={{ "--d": "0.18s" } as React.CSSProperties}
        >
          Play. Earn. Rise.
        </p>
        <p
          className="hero-rise mt-3 max-w-md font-mono text-sm leading-relaxed text-white/70"
          style={{ "--d": "0.24s" } as React.CSSProperties}
        >
          Brunei&apos;s national padel tournament &amp; ranking platform. Compete in official tournaments, earn RallyPoints,
          and climb the national rankings.
        </p>
        <div
          className="hero-rise mt-8 flex flex-wrap gap-3 [&_a]:max-sm:w-full"
          style={{ "--d": "0.32s" } as React.CSSProperties}
        >
          <ButtonLink href="/tournaments" className="bg-white text-navy">
            Find a Tournament
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
          <ButtonLink href="/rankings" variant="outline" className="border-white/20 bg-white/5 text-white">
            View Rankings
            <TrendingUp className="size-4" />
          </ButtonLink>
          <ButtonLink href={CONTACT.instagram} external variant="ghost" className="text-white/70 hover:text-white">
            Follow
            <InstagramIcon className="size-4" />
            {CONTACT.instagramHandle}
          </ButtonLink>
        </div>
      </div>

      {/* Scoreboard strip: the league facts roll past on their own. */}
      <div
        className="hero-rise relative border-y border-white/10 bg-navy-deep/60 py-4 backdrop-blur-sm"
        style={{ "--d": "0.42s" } as React.CSSProperties}
      >
        <ScoreTicker items={ticker} />
      </div>
    </section>
  );
}

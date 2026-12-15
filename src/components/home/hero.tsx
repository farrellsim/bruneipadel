import { ArrowRight, TrendingUp } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { ButtonLink } from "@/components/ui/button-link";
import { CONTACT } from "@/lib/site";
import { HeroBackdrop } from "./hero-backdrop";

export function Hero({ playerCount }: { playerCount: number }) {
  const stats = [
    { label: "Registered players", value: String(playerCount) },
    { label: "Divisions", value: "Men · Women" },
    { label: "Levels", value: "Gold · Silver · Bronze" },
    { label: "Ranking window", value: "52 weeks" },
  ];

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep text-white">
      <HeroBackdrop />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-16 pt-32 sm:px-8">
        <p className="hero-rise eyebrow !text-white/60" style={{ "--d": "0s" } as React.CSSProperties}>
          Brunei · Official national league
        </p>
        <h1
          className="hero-rise display mt-6 max-w-[14ch] text-[clamp(3rem,11vw,8.75rem)] text-white"
          style={{ "--d": "0.08s" } as React.CSSProperties}
        >
          Brunei Padel League
        </h1>
        <p
          className="hero-rise mt-6 font-mono text-lg tracking-[0.18em] text-[#7DA6E6]"
          style={{ "--d": "0.18s" } as React.CSSProperties}
        >
          Play. Earn. Rise.
        </p>
        <p
          className="hero-rise mt-4 max-w-md font-mono text-[0.95rem] leading-relaxed text-white/70"
          style={{ "--d": "0.24s" } as React.CSSProperties}
        >
          Brunei&apos;s national padel tournament &amp; ranking platform. Compete in official tournaments, earn RallyPoints,
          and climb the national rankings.
        </p>
        <div
          className="hero-rise mt-9 flex flex-wrap gap-3 [&_a]:max-sm:w-full"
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

      <dl
        className="hero-rise relative mx-auto grid w-full max-w-7xl grid-cols-2 border-t border-white/10 px-5 sm:px-8 lg:grid-cols-4"
        style={{ "--d": "0.42s" } as React.CSSProperties}
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-5 pr-4 ${i % 2 === 1 ? "pl-4 max-lg:border-l max-lg:border-white/10" : ""} ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-6" : ""} ${i > 1 ? "max-lg:border-t max-lg:border-white/10" : ""}`}
          >
            <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/45">{s.label}</dt>
            <dd className="mt-1.5 font-display text-sm uppercase tracking-wide text-white [font-variation-settings:'wdth'_112] sm:text-base">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

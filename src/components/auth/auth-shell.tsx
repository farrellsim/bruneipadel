import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, TrendingUp, Trophy } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";

const PERKS = [
  { icon: Trophy, text: "Compete in BPL tournaments" },
  { icon: TrendingUp, text: "Climb the national rankings" },
  { icon: BadgeCheck, text: "Verified results and player identity" },
];

/** Split screen for login and sign-up: the league on the left, the form on the right. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative isolate hidden flex-col justify-between overflow-hidden bg-navy-deep p-10 text-white lg:flex xl:p-14">
        <Image src="/images/hero-court.webp" alt="" fill sizes="50vw" className="-z-20 object-cover object-[65%_center] opacity-35" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,#070f21_20%,rgb(7_15_33/0.75)_60%,rgb(13_35_82/0.6))]" />

        <Link href="/" className="flex items-center gap-3">
          <Logo size={44} />
          <span>
            <span className="block font-display text-sm uppercase tracking-[0.14em] [font-variation-settings:'wdth'_120]">
              Brunei Padel League
            </span>
            <span className="eyebrow !text-[0.6rem] !text-white/50">Play. Earn. Rise.</span>
          </span>
        </Link>

        <div>
          <p className="display text-[clamp(2.25rem,3.8vw,3.5rem)]">
            Your game.
            <br />
            Your rank.
            <br />
            <span className="text-[#60A5FA]">Your legacy.</span>
          </p>
          <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-white/65">
            Join Brunei&apos;s growing padel community. Create your player identity, compete in tournaments and climb
            the national rankings.
          </p>
          <ul className="mt-8 space-y-3">
            {PERKS.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-sm text-white/85">
                <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/5">
                  <p.icon className="size-4" aria-hidden />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>

        <p className="eyebrow !text-[0.6rem] !text-white/40">Brunei Darussalam · Padel League Platform</p>
      </aside>

      <div className="relative flex flex-col px-5 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 lg:invisible" aria-label="Brunei Padel League home">
            <Logo size={36} />
            <span className="font-mono text-[0.68rem] uppercase leading-tight tracking-[0.2em] text-muted-foreground">
              Brunei
              <br />
              Padel League
            </span>
          </Link>
          <ThemeToggle />
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">{children}</div>
      </div>
    </div>
  );
}

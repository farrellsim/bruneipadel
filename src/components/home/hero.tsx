import { ArrowRight, ArrowUpRight, TrendingUp } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { ButtonLink } from "@/components/ui/button-link";
import { CONTACT } from "@/lib/site";
import { HeroBackdrop } from "./hero-backdrop";

const rise = (d: string) => ({ "--d": d }) as React.CSSProperties;

/**
 * Everything on one centre line, like the net: the tagline, the name, the
 * pitch and both buttons, with the Instagram handle resting at the baseline.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep text-white lg:min-h-[min(100svh,56rem)]">
      <HeroBackdrop />
      {/* A soft pool of navy behind the copy so it reads over the bright turf. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_52%,rgb(7_15_33/0.72),rgb(7_15_33/0.25)_70%,transparent)]"
      />

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pb-24 pt-32 text-center sm:px-8">
        <p className="hero-rise flex items-center gap-3 font-mono text-sm tracking-[0.24em] text-[#7DA6E6]" style={rise("0s")}>
          <span aria-hidden className="h-px w-8 bg-current opacity-60" />
          PLAY. EARN. RISE.
          <span aria-hidden className="h-px w-8 bg-current opacity-60" />
        </p>
        <h1
          className="hero-rise display mt-6 text-[clamp(2.6rem,7.4vw,6.5rem)] text-white [text-shadow:0_4px_40px_rgb(7_15_33/0.5)]"
          style={rise("0.08s")}
        >
          Brunei
          <br />
          Padel League
        </h1>
        <p className="hero-rise mt-6 max-w-lg font-mono text-sm leading-relaxed text-white/75" style={rise("0.2s")}>
          Brunei&apos;s national padel tournament &amp; ranking platform. Compete in official tournaments, earn
          RallyPoints, and climb the national rankings.
        </p>
        <div
          className="hero-rise mt-9 flex w-full flex-wrap justify-center gap-3 [&_a]:max-sm:w-full"
          style={rise("0.3s")}
        >
          <ButtonLink href="/tournaments" className="bg-white text-navy">
            Find a Tournament
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
          <ButtonLink href="/rankings" variant="outline" className="border-white/25 bg-white/5 text-white backdrop-blur-sm">
            View Rankings
            <TrendingUp className="size-4" />
          </ButtonLink>
        </div>
      </div>

      <a
        href={CONTACT.instagram}
        target="_blank"
        rel="noreferrer"
        className="hero-rise group relative mx-auto mb-8 inline-flex items-center gap-2.5 font-mono text-xs text-white/60 transition-colors hover:text-white"
        style={rise("0.45s")}
      >
        <InstagramIcon className="size-4" />
        <span className="underline decoration-white/25 underline-offset-4 transition-[text-decoration-color] group-hover:decoration-white">
          {CONTACT.instagramHandle}
        </span>
        <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </section>
  );
}

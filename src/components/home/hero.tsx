import { ArrowRight, ArrowUpRight, TrendingUp } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { ButtonLink } from "@/components/ui/button-link";
import { CONTACT } from "@/lib/site";
import { HeroBackdrop } from "./hero-backdrop";

const rise = (d: string) => ({ "--d": d }) as React.CSSProperties;

/**
 * The name sits low on the left like a broadcast caption; the pitch, buttons
 * and Instagram link stand in a column on the right, split by a hairline.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep text-white lg:min-h-[min(100svh,54rem)]">
      <HeroBackdrop />
      {/* Deepens the lower half so the copy reads over the lighter turf. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-navy-deep/85 via-navy-deep/40 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 content-end gap-10 px-5 pb-12 pt-32 sm:px-8 sm:pb-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-14 lg:pb-20">
        <div>
          <p className="hero-rise eyebrow !text-white/60" style={rise("0s")}>
            Brunei · Official national league
          </p>
          <h1
            className="hero-rise display mt-5 max-w-[12ch] text-[clamp(2.5rem,6vw,5.25rem)] text-white"
            style={rise("0.08s")}
          >
            Brunei Padel League
          </h1>
        </div>

        <div className="lg:border-l lg:border-white/15 lg:pb-2 lg:pl-10">
          <p className="hero-rise font-mono text-base tracking-[0.18em] text-[#7DA6E6]" style={rise("0.18s")}>
            Play. Earn. Rise.
          </p>
          <p className="hero-rise mt-3 max-w-sm font-mono text-sm leading-relaxed text-white/70" style={rise("0.24s")}>
            Brunei&apos;s national padel tournament &amp; ranking platform. Compete in official tournaments, earn
            RallyPoints, and climb the national rankings.
          </p>
          <div className="hero-rise mt-7 flex flex-wrap gap-3 [&_a]:max-sm:w-full" style={rise("0.32s")}>
            <ButtonLink href="/tournaments" className="bg-white text-navy">
              Find a Tournament
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/rankings" variant="outline" className="border-white/20 bg-white/5 text-white">
              View Rankings
              <TrendingUp className="size-4" />
            </ButtonLink>
          </div>

          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
            className="hero-rise group mt-8 flex items-center gap-3 border-t border-white/10 pt-5 text-white/70 transition-colors hover:text-white"
            style={rise("0.4s")}
          >
            <InstagramIcon className="size-4 shrink-0" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">Instagram</span>
            <span className="text-sm font-medium underline decoration-white/25 underline-offset-4 transition-[text-decoration-color] group-hover:decoration-white">
              {CONTACT.instagramHandle}
            </span>
            <ArrowUpRight className="ml-auto size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

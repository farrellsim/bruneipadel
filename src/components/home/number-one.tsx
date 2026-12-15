"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { CourtLines } from "@/components/ui/court-lines";

const EASE = [0.16, 1, 0.3, 1] as const;
const DIGITS = Array.from({ length: 30 }, (_, i) => i % 10);

// The rank rolls down from #128 to #001, odometer-style, then the spare zeros fold away.
const COLUMNS = [
  { from: 1, to: 10, duration: 1.6, fold: true },
  { from: 2, to: 20, duration: 1.9, fold: true },
  { from: 8, to: 21, duration: 2.2, fold: false },
];

/** The "#1" moment: a ranking counter that climbs all the way to the top under the floodlights. */
export function NumberOne() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -30% 0px" });
  const still = useReducedMotion();

  return (
    <section ref={ref} className="dark relative isolate overflow-hidden bg-navy-deep py-24 text-white sm:py-28">
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 -z-10"
      >
        <div className="floodlights absolute inset-0 bg-[radial-gradient(ellipse_40%_75%_at_20%_-15%,rgb(96_165_250/0.24),transparent_70%),radial-gradient(ellipse_40%_75%_at_80%_-15%,rgb(96_165_250/0.24),transparent_70%),radial-gradient(ellipse_45%_40%_at_50%_60%,rgb(53_111_201/0.28),transparent_70%)]" />
      </motion.div>
      <CourtLines strong className="opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <p className="eyebrow flex items-center gap-2 !text-white/55">
          <span aria-hidden className="size-1.5 rounded-full bg-ball shadow-[0_0_10px_var(--ball)]" />
          National ranking
        </p>

        <p
          aria-hidden
          className="mt-4 flex font-display text-[clamp(6rem,22vw,14rem)] font-black leading-none tracking-[-0.06em] tabular-nums [font-variation-settings:'wdth'_125]"
        >
          <span className="chrome-numeral">#</span>
          {still ? (
            <span className="chrome-numeral">1</span>
          ) : (
            COLUMNS.map((c, i) => (
              <motion.span
                key={i}
                className="inline-block h-[1em] overflow-hidden"
                initial={{ width: "auto", opacity: 1 }}
                animate={inView && c.fold ? { width: 0, opacity: 0 } : {}}
                transition={{ duration: 0.55, delay: 2.35, ease: EASE }}
              >
                <motion.span
                  className="block"
                  initial={{ y: `-${c.from}em` }}
                  animate={inView ? { y: `-${c.to}em` } : {}}
                  transition={{ duration: c.duration, delay: 0.2, ease: [0.45, 0, 0.15, 1] }}
                >
                  {DIGITS.map((d, k) => (
                    <span key={k} className="chrome-numeral block h-[1em]">
                      {d}
                    </span>
                  ))}
                </motion.span>
              </motion.span>
            ))
          )}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: still ? 0 : 2.5, ease: EASE }}
          className="flex flex-col items-center"
        >
          <h2 className="display mt-6 max-w-2xl text-[clamp(1.5rem,3vw,2.5rem)]">
            <span className="sr-only">#1. </span>Your journey to the top starts here
          </h2>
          <p className="eyebrow mt-5 !text-white/55">Compete. Earn RallyPoints. Claim the top spot.</p>
          <ButtonLink
            href="/rankings"
            variant="outline"
            className="mt-8 h-11 border-white/20 bg-white/5 text-white max-sm:w-full"
          >
            View Rankings
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}

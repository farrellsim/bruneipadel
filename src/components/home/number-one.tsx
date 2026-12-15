"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { CourtLines } from "@/components/ui/court-lines";

/**
 * The "#1" moment: floodlights come up over a chrome numeral as it scrolls in,
 * then keep breathing, and a glint runs across the numeral every few seconds.
 */
export function NumberOne() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const numeralY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const still = useReducedMotion();

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-deep py-20 text-white sm:py-24">
      {/* Floodlight cones from the top corners. */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 -z-10"
      >
        <div className="floodlights absolute inset-0 bg-[radial-gradient(ellipse_45%_70%_at_15%_-10%,rgb(96_165_250/0.22),transparent_70%),radial-gradient(ellipse_45%_70%_at_85%_-10%,rgb(96_165_250/0.22),transparent_70%),radial-gradient(ellipse_50%_45%_at_30%_70%,rgb(53_111_201/0.25),transparent_70%)]" />
      </motion.div>
      <CourtLines strong className="opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 text-center sm:px-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-16 lg:text-left">
        <motion.p
          aria-hidden
          style={still ? undefined : { y: numeralY }}
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={inView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="chrome-numeral relative mx-auto inline-block font-display text-[clamp(6rem,20vw,13rem)] font-black leading-none tracking-[-0.06em] [font-variation-settings:'wdth'_125]"
        >
          #1
          {/* A glint across the glyphs only: once on arrival, then every few seconds. */}
          <span
            className={`numeral-glint pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_40%,rgb(255_255_255/0.85)_50%,transparent_60%)] bg-[length:300%_100%] bg-clip-text text-transparent ${inView ? "is-on" : ""}`}
          >
            #1
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-xl lg:mx-0"
        >
          <span
            aria-hidden
            className="mx-auto mb-6 block h-px w-20 bg-gradient-to-r from-transparent via-white/70 to-transparent lg:mx-0 lg:from-white/70"
          />
          <h2 className="display text-[clamp(1.5rem,3vw,2.5rem)]">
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

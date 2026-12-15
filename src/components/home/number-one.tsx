"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { CourtLines } from "@/components/ui/court-lines";

/** The "#1" moment: floodlights come up over a chrome numeral as it scrolls in. */
export function NumberOne() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const numeralY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const still = useReducedMotion();

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-navy-deep py-28 text-center text-white sm:py-36"
    >
      {/* Floodlight cones from the top corners. */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_70%_at_20%_-10%,rgb(96_165_250/0.22),transparent_70%),radial-gradient(ellipse_45%_70%_at_80%_-10%,rgb(96_165_250/0.22),transparent_70%),radial-gradient(ellipse_60%_40%_at_50%_70%,rgb(53_111_201/0.25),transparent_70%)]"
      />
      <CourtLines strong className="opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <motion.p
        aria-hidden
        style={still ? undefined : { y: numeralY }}
        initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
        animate={inView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="chrome-numeral relative mx-auto inline-block font-display text-[clamp(8rem,30vw,20rem)] font-black leading-none tracking-[-0.06em] [font-variation-settings:'wdth'_125]"
      >
        #1
        {/* A light sweep across the glyphs only, once. */}
        <motion.span
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_40%,rgb(255_255_255/0.85)_50%,transparent_60%)] bg-[length:300%_100%] bg-clip-text text-transparent"
          initial={{ backgroundPositionX: "100%" }}
          animate={inView ? { backgroundPositionX: "0%" } : {}}
          transition={{ duration: 1.4, delay: 0.55, ease: [0.65, 0, 0.35, 1] }}
        >
          #1
        </motion.span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto -mt-4 max-w-3xl px-5"
      >
        <span aria-hidden className="mx-auto mb-8 block h-px w-24 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <h2 className="display text-[clamp(1.6rem,4.4vw,3rem)]">
          <span className="sr-only">#1. </span>Your journey to the top starts here
        </h2>
        <p className="eyebrow mt-6 !text-white/55">Compete. Earn RallyPoints. Claim the top spot.</p>
      </motion.div>
    </section>
  );
}

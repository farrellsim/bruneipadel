"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * The court photo with a slow parallax, plus a top-down padel court drawn in
 * fine lines that settles in after the intro and drifts as you scroll.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const courtY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const courtRotate = useTransform(scrollYProgress, [0, 1], [-8, -2]);
  // Scroll-linked styles bypass MotionConfig, so reduced motion pins them here.
  const still = useReducedMotion();

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10">
      <motion.div className="absolute inset-0" style={still ? { scale: 1.04 } : { y: photoY, scale: photoScale }}>
        {/* A slow camera drift that keeps the photo breathing while the page sits still. */}
        <div className="hero-drift absolute inset-0">
          <Image
            src="/images/hero-court.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-[70%_center] opacity-70 max-md:object-[62%_center]"
          />
        </div>
      </motion.div>

      {/* Navy wash: solid behind the copy, opening up to the photo on the right. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#070f21_0%,rgb(7_15_33/0.92)_34%,rgb(13_35_82/0.45)_70%,rgb(13_35_82/0.2)_100%)] max-md:bg-[linear-gradient(180deg,rgb(7_15_33/0.55)_0%,rgb(7_15_33/0.85)_55%,#070f21_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-deep to-transparent" />

      <motion.svg
        viewBox="0 0 200 400"
        className="hero-court absolute -left-[6%] top-[8%] h-[115%] w-auto opacity-[0.16] max-md:-left-[30%] max-md:opacity-[0.07]"
        style={still ? { rotate: -8 } : { y: courtY, rotate: courtRotate }}
        fill="none"
        stroke="white"
        strokeWidth="0.6"
      >
        {/* 10 m × 20 m court: outline, net, service lines and centre service line. */}
        <rect x="1" y="1" width="198" height="398" pathLength={1} />
        <line x1="0" y1="200" x2="200" y2="200" pathLength={1} strokeWidth="1.4" />
        <line x1="1" y1="62" x2="199" y2="62" pathLength={1} />
        <line x1="1" y1="338" x2="199" y2="338" pathLength={1} />
        <line x1="100" y1="62" x2="100" y2="338" pathLength={1} />
      </motion.svg>
    </div>
  );
}

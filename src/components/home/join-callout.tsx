"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { CourtLines } from "@/components/ui/court-lines";
import { RallyCourt } from "./rally-court";

const LINES = ["Your game.", "Your rank.", "Your legacy."];

export function JoinCallout() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#070f21] via-[#0a1730] to-[#0d2352] py-20 text-white sm:py-24">
      <CourtLines strong className="[mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[32rem] rounded-full bg-[#356fc9]/20 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div>
          <p className="eyebrow !text-white/55">— Join BPL today</p>
          {/* The heading starts the reveal, so a line still tucked out of sight can't block its own. */}
          <motion.h2
            className="display mt-5 text-[clamp(2rem,4vw,3.5rem)]"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          >
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === LINES.length - 1 ? "text-[#60A5FA]" : ""}`}
                  variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
                  transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-white/70">
              Be part of Brunei&apos;s growing padel community. Create your player identity, compete in tournaments and
              make your mark on the national rankings.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 [&_a]:max-sm:w-full">
              <ButtonLink href="/register" className="bg-white text-navy">
                Create your player account
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="/tournaments" variant="outline" className="border-white/20 bg-white/5 text-white">
                Explore tournaments
              </ButtonLink>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden sm:block"
        >
          <RallyCourt className="mx-auto max-w-lg" />
        </motion.div>
      </div>
    </section>
  );
}

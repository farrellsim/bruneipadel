"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { CourtLines } from "@/components/ui/court-lines";

const LINES = ["Your game.", "Your rank.", "Your legacy."];

export function JoinCallout() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#070f21] via-[#0a1730] to-[#0d2352] py-28 text-white sm:py-36">
      <CourtLines strong className="[mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[36rem] rounded-full bg-[#356fc9]/20 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="eyebrow !text-white/55">— Join BPL today</p>
        <h2 className="display mt-6 text-[clamp(2.75rem,9vw,7rem)]">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === LINES.length - 1 ? "text-[#60A5FA]" : ""}`}
                initial={{ y: "105%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mt-8 max-w-lg font-mono text-[0.95rem] leading-relaxed text-white/70">
            Be part of Brunei&apos;s growing padel community. Create your player identity, compete in tournaments and make
            your mark on the national rankings.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 [&_a]:max-sm:w-full">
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
    </section>
  );
}

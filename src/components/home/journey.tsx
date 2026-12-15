"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/section-heading";

const STEPS = [
  {
    title: "Create your player pass",
    body: "Register, add your club and preferred category. Get your official BPL player profile with a unique national ID.",
  },
  {
    title: "Register for tournaments",
    body: "Browse sanctioned Gold, Silver and Bronze events across Brunei. Enter solo or with a pair in minutes.",
  },
  {
    title: "Compete & earn RallyPoints",
    body: "Every match, every win contributes verified RallyPoints. The deeper you run, the bigger the climb.",
  },
  {
    title: "Rise in the national rankings",
    body: "Watch your ranking move in real time. Only verified organizers can submit results — your points are protected.",
  },
];

// The desktop track, in vw: four panels with the first and last centred at the ends of the scroll.
const PANEL = 34;
const GAP = 4;
const PAD = (100 - PANEL) / 2;
const TRAVEL = (STEPS.length - 1) * (PANEL + GAP);
const ARCS = STEPS.length - 1;

const heading = (
  <SectionHeading eyebrow="Player Journey" title="From first serve to national rank." className="mx-auto text-center">
    A clean, verified path for every Bruneian padel player. Four steps. No shortcuts.
  </SectionHeading>
);

/**
 * Desktop: the section pins while the steps slide sideways under a ball that
 * rallies in the middle of the screen, landing on each step as it arrives.
 * Phone, and anyone who prefers less motion: the steps simply stack.
 */
export function Journey() {
  const reduce = useReducedMotion();
  return (
    <section id="how-it-works" className="scroll-mt-24">
      <div className={cn(reduce ? "hidden" : "hidden lg:block")}>
        <Rally />
      </div>
      <div className={cn("py-20 sm:py-24", !reduce && "lg:hidden")}>
        <Stacked />
      </div>
    </section>
  );
}

function Rally() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.35 });
  const [lit, setLit] = useState(1);

  const x = useTransform(p, (v) => `${-v * TRAVEL}vw`);
  // Height above the court, 0 on each landing and 1 at the top of each arc.
  const height = useTransform(p, (v) => Math.abs(Math.sin(v * ARCS * Math.PI)));
  useMotionValueEvent(p, "change", (v) => setLit(Math.min(STEPS.length, Math.floor(v * ARCS + 0.15) + 1)));

  return (
    <div ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16">
        <div className="px-8">{heading}</div>

        <div className="relative mt-[calc(var(--arc)+2.5rem)] [--arc:min(15vh,8.5rem)]">
          <Ball height={height} progress={p} />

          <motion.div style={{ x }} className="relative">
            {/* The court runs the length of the track; the net sits halfway, between steps two and three. */}
            <div
              aria-hidden
              className="absolute inset-y-[-1.5rem] border-y border-[var(--line)]"
              style={{ left: `${PAD / 2}vw`, width: `${TRAVEL + PANEL + PAD}vw` }}
            />
            <div
              aria-hidden
              className="absolute inset-y-[-2.5rem] w-[3px] bg-[var(--line)]"
              style={{ left: `${PAD + TRAVEL / 2 + PANEL / 2}vw` }}
            >
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[0.65rem] tracking-[0.3em] text-muted-foreground">
                NET
              </span>
            </div>

            <ol className="relative flex" style={{ paddingLeft: `${PAD}vw`, gap: `${GAP}vw` }}>
              {STEPS.map((step, i) => (
                <Panel key={step.title} index={i} step={step} on={i < lit} current={i === lit - 1} />
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Ball({ height, progress }: { height: MotionValue<number>; progress: MotionValue<number> }) {
  const y = useTransform(height, (h) => `calc(${-h} * var(--arc))`);
  // Squash on contact while the rally is moving; at rest the ball is round.
  const speed = useVelocity(progress);
  const scaleY = useTransform([height, speed], ([h, v]: number[]) => {
    const contact = h < 0.1 ? (0.1 - h) / 0.1 : 0;
    return 1 - contact * Math.min(Math.abs(v) * 0.8, 1) * 0.3;
  });
  const scaleX = useTransform(scaleY, (s) => 2 - s);
  const shadow = useTransform(height, (h) => 1 - h * 0.6);
  const shadowOpacity = useTransform(height, (h) => 0.35 - h * 0.25);

  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-full">
      <motion.span
        style={{ scaleX: shadow, opacity: shadowOpacity }}
        className="absolute -bottom-1 left-1/2 -ml-4 block h-2 w-8 rounded-[50%] bg-foreground blur-[2px]"
      />
      <motion.span
        style={{ y, scaleX, scaleY, originY: 1 }}
        className="relative block size-6 rounded-full bg-[radial-gradient(circle_at_35%_30%,#f3ffb0,var(--ball)_55%,#9db81f)] shadow-[0_0_24px_rgb(217_242_74/0.45)]"
      >
        <svg viewBox="0 0 24 24" className="absolute inset-0" fill="none" stroke="#8fa81a" strokeWidth="1.3">
          <path d="M5 3 Q12 12 5 21 M19 3 Q12 12 19 21" />
        </svg>
      </motion.span>
    </div>
  );
}

function Panel({
  index,
  step,
  on,
  current,
}: {
  index: number;
  step: (typeof STEPS)[number];
  on: boolean;
  current: boolean;
}) {
  return (
    <li
      className={cn(
        "relative shrink-0 rounded-[var(--radius-card)] border bg-card p-[clamp(1.5rem,2.2vw,2.25rem)] transition-[border-color,opacity,box-shadow] duration-500",
        current
          ? "border-accent/70 shadow-[0_30px_80px_-40px_var(--accent)]"
          : on
            ? "border-border"
            : "border-border opacity-45",
      )}
      style={{ width: `${PANEL}vw` }}
    >
      {/* The spot the ball lands on. */}
      <span
        aria-hidden
        className={cn(
          "absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-300",
          on ? "border-accent bg-accent" : "border-border bg-background",
        )}
      />
      <div className="flex items-start justify-between gap-6">
        <span
          aria-hidden
          className={cn(
            "font-display text-[clamp(3.5rem,6vw,6rem)] font-black leading-[0.8] tracking-[-0.04em] text-transparent [font-variation-settings:'wdth'_125] transition-[-webkit-text-stroke-color] duration-500 [-webkit-text-stroke:1.5px_var(--border)]",
            on && "[-webkit-text-stroke:1.5px_var(--accent)]",
          )}
        >
          0{index + 1}
        </span>
        <span className="font-mono text-xs text-muted-foreground">Step {index + 1} of 4</span>
      </div>
      <h3 className="display mt-8 text-[clamp(1.15rem,1.7vw,1.6rem)] leading-tight">{step.title}</h3>
      <p className="mt-3 max-w-md font-mono text-sm leading-relaxed text-muted-foreground">{step.body}</p>
    </li>
  );
}

function Stacked() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 70%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      {heading}
      <ol
        ref={list}
        className="relative mx-auto mt-12 grid max-w-xl gap-4 lg:max-w-none lg:grid-cols-4"
      >
        <div aria-hidden className="absolute bottom-6 left-[1.1rem] top-6 w-px bg-border lg:hidden">
          <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: reduce ? 1 : fill }} />
        </div>
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative pl-12 lg:pl-0">
            <span
              aria-hidden
              className="absolute left-[0.7rem] top-6 size-3.5 rounded-full border-2 border-accent bg-background lg:hidden"
            />
            <div className="rounded-[var(--radius-card)] border border-border bg-card p-6">
              <span
                aria-hidden
                className="font-display text-5xl font-black leading-[0.8] tracking-[-0.04em] text-transparent [font-variation-settings:'wdth'_125] [-webkit-text-stroke:1.5px_var(--accent)]"
              >
                0{i + 1}
              </span>
              <h3 className="display mt-5 text-lg leading-tight">{step.title}</h3>
              <p className="mt-3 font-mono text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

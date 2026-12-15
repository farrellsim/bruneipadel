"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/cn";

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

// One rally across the four steps: the ball drops in, then bounces once on each card.
// viewBox 1200 × 200, card centres at x = 150, 450, 750, 1050, ground at y = 170.
const SEGMENTS = [
  "M 20 30 Q 110 10 150 170",
  "Q 300 -40 450 170",
  "Q 600 -40 750 170",
  "Q 900 -40 1050 170",
];
const PATH = SEGMENTS.join(" ");

export function Journey() {
  const section = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduce = useReducedMotion();
  const [bounces, setBounces] = useState([0.13, 0.42, 0.71, 1]);
  const [lit, setLit] = useState(reduce ? 4 : 0);
  const ballX = useMotionValue(20);
  const ballY = useMotionValue(30);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start 70%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const railScale = useTransform(progress, (v) => (reduce ? 1 : v));

  // Where each bounce falls along the path, so a step lights exactly as the ball lands on it.
  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const svgNs = "http://www.w3.org/2000/svg";
    const probe = document.createElementNS(svgNs, "path");
    const marks: number[] = [];
    let d = "";
    for (const seg of SEGMENTS) {
      d = d ? `${d} ${seg}` : seg;
      probe.setAttribute("d", d);
      marks.push(probe.getTotalLength() / total);
    }
    setBounces(marks);
  }, []);

  useMotionValueEvent(progress, "change", (p) => {
    const path = pathRef.current;
    if (!path) return;
    const clamped = Math.min(Math.max(p, 0), 1);
    const point = path.getPointAtLength(clamped * path.getTotalLength());
    ballX.set(point.x);
    ballY.set(point.y);
    setLit(bounces.filter((b) => clamped >= b - 0.015).length);
  });

  const shown = reduce ? 4 : lit;

  return (
    <div ref={section} className="relative mt-10">
      {/* Desktop: a rally drawn over the cards. */}
      <svg viewBox="0 0 1200 200" className="hidden w-full overflow-visible md:block" aria-hidden>
        <line x1="0" y1="170" x2="1200" y2="170" stroke="var(--line)" strokeWidth="2" strokeDasharray="2 10" />
        <path d={PATH} fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 9" />
        <motion.path
          ref={pathRef}
          d={PATH}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ pathLength: railScale }}
        />
        {bounces.map((b, i) => (
          <circle
            key={b}
            cx={150 + i * 300}
            cy={170}
            r={i < shown ? 14 : 4}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            className="transition-[r,opacity] duration-500 ease-out"
            opacity={i < shown ? 0.35 : 0.2}
          />
        ))}
        {!reduce && (
          <motion.g style={{ x: ballX, y: ballY }}>
            <circle r="16" fill="var(--ball)" opacity="0.18" />
            <circle r="9" fill="var(--ball)" />
            <path d="M -6 -6 Q 0 0 -6 6 M 6 -6 Q 0 0 6 6" stroke="#9db81f" strokeWidth="1.2" fill="none" />
          </motion.g>
        )}
      </svg>

      <div className="relative grid gap-4 md:-mt-6 md:grid-cols-4 md:gap-5">
        {/* Phone: a rail that fills as you scroll. */}
        <div aria-hidden className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-border md:hidden">
          <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: railScale }} />
        </div>

        {STEPS.map((step, i) => {
          const on = i < shown;
          return (
            <article
              key={step.title}
              className={cn(
                "relative rounded-[var(--radius-card)] border p-5 pl-14 transition-[border-color,background-color,transform] duration-500 md:pl-5",
                on ? "border-accent/50 bg-card md:-translate-y-1" : "border-border bg-card/40",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute left-[0.95rem] top-6 size-3.5 rounded-full border-2 transition-colors duration-500 md:hidden",
                  on ? "border-accent bg-accent" : "border-border bg-background",
                )}
              />
              <p
                className={cn(
                  "font-mono text-2xl transition-colors duration-500",
                  on ? "text-accent" : "text-muted-foreground/70",
                )}
              >
                0{i + 1}
              </p>
              <h3 className="display mt-4 text-[0.95rem] leading-tight">{step.title}</h3>
              <p className="mt-2.5 font-mono text-[0.8rem] leading-relaxed text-muted-foreground">{step.body}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

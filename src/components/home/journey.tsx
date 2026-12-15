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

// A rally down the court, side to side: one bounce per step.
// viewBox 200 × 400, bounces alternate between x = 50 and x = 150.
const BOUNCE_POINTS = [
  { x: 50, y: 90 },
  { x: 150, y: 180 },
  { x: 50, y: 270 },
  { x: 150, y: 360 },
];
const SEGMENTS = ["M 110 0 Q 70 8 50 90", "Q 100 70 150 180", "Q 100 160 50 270", "Q 100 250 150 360"];
const PATH = SEGMENTS.join(" ");

/**
 * Desktop: the heading and the rally stay pinned on the left while the steps
 * scroll past on the right; the ball lands on each bounce as its step arrives.
 * Phone: the steps stack with a rail that fills as you scroll.
 */
export function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduce = useReducedMotion();
  const [bounces, setBounces] = useState([0.2, 0.45, 0.72, 1]);
  const [lit, setLit] = useState(0);
  const ballX = useMotionValue(110);
  const ballY = useMotionValue(0);

  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 85%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const fill = useTransform(progress, (v) => (reduce ? 1 : v));

  // Where each bounce falls along the path, so a step lights exactly as the ball lands on it.
  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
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
    const clamped = Math.min(Math.max(p, 0), 1);
    if (path) {
      const point = path.getPointAtLength(clamped * path.getTotalLength());
      ballX.set(point.x);
      ballY.set(point.y);
    }
    setLit(bounces.filter((b) => clamped >= b - 0.02).length);
  });

  const shown = reduce ? STEPS.length : lit;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading eyebrow="Player Journey" title="From first serve to national rank.">
          A clean, verified path for every Bruneian padel player. Four steps. No shortcuts.
        </SectionHeading>

        <svg viewBox="0 0 200 400" className="mt-10 hidden h-[min(22rem,42vh)] w-auto overflow-visible lg:block" aria-hidden>
          {/* Half a court, faintly: side lines and the net. */}
          <line x1="20" y1="0" x2="20" y2="400" stroke="var(--line)" strokeWidth="1.5" />
          <line x1="180" y1="0" x2="180" y2="400" stroke="var(--line)" strokeWidth="1.5" />
          <line x1="100" y1="0" x2="100" y2="400" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="2 8" />
          <path d={PATH} fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 8" />
          <motion.path
            ref={pathRef}
            d={PATH}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: fill }}
          />
          {BOUNCE_POINTS.map((b, i) => {
            const on = i < shown;
            const left = b.x < 100;
            return (
              <g key={i}>
                <circle
                  cx={b.x}
                  cy={b.y}
                  r={on ? 12 : 4}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  opacity={on ? 0.4 : 0.25}
                  className="transition-[r,opacity] duration-500 ease-out"
                />
                <text
                  x={left ? b.x - 22 : b.x + 22}
                  y={b.y + 4}
                  textAnchor={left ? "end" : "start"}
                  className={cn(
                    "font-mono text-[11px] transition-[fill] duration-500",
                    on ? "fill-accent" : "fill-muted-foreground",
                  )}
                >
                  0{i + 1}
                </text>
              </g>
            );
          })}
          {!reduce && (
            <motion.g style={{ x: ballX, y: ballY }}>
              <circle r="15" fill="var(--ball)" opacity="0.18" />
              <circle r="8" fill="var(--ball)" />
              <path d="M -5 -5 Q 0 0 -5 5 M 5 -5 Q 0 0 5 5" stroke="#9db81f" strokeWidth="1.2" fill="none" />
            </motion.g>
          )}
        </svg>
      </div>

      <ol ref={list} className="relative">
        {/* Phone: a rail that fills as you scroll. */}
        <div aria-hidden className="absolute bottom-8 left-[0.4rem] top-8 w-px bg-border lg:hidden">
          <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: fill }} />
        </div>

        {STEPS.map((step, i) => {
          const on = i < shown;
          return (
            <li
              key={step.title}
              className={cn(
                "relative border-border py-8 pl-9 first:pt-0 lg:min-h-[14rem] lg:border-t lg:pl-0 lg:first:border-t-0 lg:first:pt-0 lg:[&:not(:first-child)]:pt-10",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-9 size-3.5 rounded-full border-2 transition-colors duration-500 lg:hidden [li:first-child>&]:top-1",
                  on ? "border-accent bg-accent" : "border-border bg-background",
                )}
              />
              <div className="flex items-baseline gap-4">
                <span
                  className={cn(
                    "font-mono text-sm transition-colors duration-500",
                    on ? "text-accent" : "text-muted-foreground",
                  )}
                >
                  0{i + 1} / 04
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "h-px flex-1 origin-left bg-accent transition-transform duration-700 ease-out",
                    on ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </div>
              <h3 className="display mt-4 text-[clamp(1.1rem,1.8vw,1.5rem)] leading-tight">{step.title}</h3>
              <p className="mt-3 max-w-md font-mono text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

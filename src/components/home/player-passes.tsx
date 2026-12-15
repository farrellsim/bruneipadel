"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { PlayerCard } from "@/components/players/player-card";
import type { Player } from "@/lib/types";

/**
 * The newest passes are dealt from a stack in the middle of the table as the
 * row scrolls in, then tilt towards the pointer with a sheen across the card.
 */
export function PlayerPasses({ players }: { players: Player[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const still = useReducedMotion();
  const middle = (players.length - 1) / 2;

  return (
    <div ref={ref} className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 [perspective:1200px] sm:gap-4 lg:grid-cols-4">
      {players.map((p, i) => {
        const offset = middle - i;
        return (
          <motion.div
            key={p.id}
            initial={still ? false : { opacity: 0, x: `${offset * 70}%`, y: 60, rotate: -offset * 7 }}
            animate={inView ? { opacity: 1, x: "0%", y: 0, rotate: 0 } : {}}
            transition={{ type: "spring", stiffness: 90, damping: 16, mass: 0.9, delay: 0.08 * i }}
            style={{ zIndex: players.length - Math.abs(Math.round(offset)) }}
          >
            <Tilt>
              <PlayerCard player={p} position={i + 1} />
            </Tilt>
          </motion.div>
        );
      })}
    </div>
  );
}

function Tilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--rx", `${(0.5 - py) * 10}deg`);
    ref.current.style.setProperty("--ry", `${(px - 0.5) * 12}deg`);
    ref.current.style.setProperty("--sx", `${px * 100}%`);
    ref.current.style.setProperty("--sy", `${py * 100}%`);
    ref.current.dataset.tilt = "on";
  };
  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
    delete ref.current.dataset.tilt;
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="pass-tilt">
      {children}
    </div>
  );
}

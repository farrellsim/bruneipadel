"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * A padel court in 3D, built from CSS planes: turf with markings, glass back
 * walls, mesh side walls with glass ends, and the net. A ball plays a rally
 * on a loop, including a shot off the back glass, and the court turns slowly
 * and leans a little towards the pointer. Under reduced motion it holds still.
 *
 * Sizes are in court metres times --u (the court is 20 m × 10 m, walls 3 m).
 */
export function Court3D({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
        const y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
        el.style.setProperty("--lean-x", `${x * 6}deg`);
        el.style.setProperty("--lean-y", `${y * -4}deg`);
      });
    };
    const onLeave = () => {
      el.style.setProperty("--lean-x", "0deg");
      el.style.setProperty("--lean-y", "0deg");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className={cn("court3d", className)}>
      <div className="court3d__lean">
        <div className="court3d__turn">
          {/* Turf and markings. */}
          <div className="court3d__floor">
            <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <g stroke="rgb(255 255 255 / 0.85)" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke">
                <rect x="0.25" y="0.25" width="199.5" height="99.5" vectorEffect="non-scaling-stroke" />
                <line x1="30.5" y1="0" x2="30.5" y2="100" vectorEffect="non-scaling-stroke" />
                <line x1="169.5" y1="0" x2="169.5" y2="100" vectorEffect="non-scaling-stroke" />
                <line x1="30.5" y1="50" x2="169.5" y2="50" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>
          </div>

          {/* Back walls: full glass. */}
          <div className="court3d__wall court3d__wall--end court3d__glass" style={{ left: 0 }} />
          <div className="court3d__wall court3d__wall--end court3d__glass" style={{ left: "calc(var(--u) * 20)" }} />

          {/* Side walls: glass for 4 m at each end, mesh between. */}
          {[0, 10].map((y) => (
            <div key={y} className="court3d__side" style={{ top: `calc(var(--u) * ${y})` }}>
              <div className="court3d__glass" style={{ width: "calc(var(--u) * 4)" }} />
              <div className="court3d__mesh flex-1" />
              <div className="court3d__glass" style={{ width: "calc(var(--u) * 4)" }} />
            </div>
          ))}

          {/* Net, with its posts. */}
          <div className="court3d__wall court3d__net" style={{ left: "calc(var(--u) * 10)" }} />

          {/* Ball: its floor shadow, and the ball lifted to its height. */}
          <div className="court3d__ballpath">
            <div className="court3d__shadow" />
            <div className="court3d__lift">
              <div className="court3d__ball" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

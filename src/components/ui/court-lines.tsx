import { cn } from "@/lib/cn";

/**
 * Real padel court markings (10 m × 20 m: outline, net, service lines, centre
 * line) as a faint backdrop, in place of a generic grid.
 */
export function CourtLines({ className, strong }: { className?: string; strong?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 -z-10 h-full w-full", className)}
      fill="none"
      stroke={strong ? "rgb(255 255 255 / 0.07)" : "var(--line)"}
      strokeWidth="0.6"
      vectorEffect="non-scaling-stroke"
    >
      <rect x="0.5" y="0.5" width="399" height="199" vectorEffect="non-scaling-stroke" />
      <line x1="200" y1="0" x2="200" y2="200" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      <line x1="61" y1="0" x2="61" y2="200" vectorEffect="non-scaling-stroke" />
      <line x1="339" y1="0" x2="339" y2="200" vectorEffect="non-scaling-stroke" />
      <line x1="61" y1="100" x2="339" y2="100" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

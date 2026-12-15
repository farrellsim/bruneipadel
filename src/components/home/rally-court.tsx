import { cn } from "@/lib/cn";

// Where the ball lands on each shot (court is 400 × 200, net at x = 200).
// The timings match the rally-ball keyframes in globals.css.
const BOUNCES = [
  { x: 300, y: 70 },
  { x: 110, y: 130 },
  { x: 290, y: 150 },
  { x: 105, y: 75 },
];

/**
 * A padel court seen from the stands, with a rally that plays on a loop:
 * four shots, each with a small ring where the ball lands. Under reduced
 * motion the ball rests on the service line.
 */
export function RallyCourt({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("[perspective:900px]", className)}>
      <svg
        viewBox="-12 -12 424 224"
        className="w-full [transform:rotateX(52deg)_rotateZ(-6deg)] [transform-origin:50%_70%]"
        fill="none"
      >
        {/* Turf, glass walls and markings. */}
        <rect x="0" y="0" width="400" height="200" rx="2" fill="rgb(53 111 201 / 0.16)" />
        <rect x="-8" y="-8" width="416" height="216" rx="6" stroke="rgb(255 255 255 / 0.12)" />
        <g stroke="rgb(255 255 255 / 0.55)" strokeWidth="1.2">
          <rect x="0" y="0" width="400" height="200" />
          <line x1="61" y1="0" x2="61" y2="200" />
          <line x1="339" y1="0" x2="339" y2="200" />
          <line x1="61" y1="100" x2="339" y2="100" />
        </g>
        <line x1="200" y1="-10" x2="200" y2="210" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

        {BOUNCES.map((b, i) => (
          <circle
            key={i}
            cx={b.x}
            cy={b.y}
            r="10"
            stroke="var(--ball)"
            strokeWidth="1.5"
            className="rally-ping"
            style={{ animationDelay: `${0.75 + i * 1.5}s` }}
          />
        ))}

        <g className="rally-ball">
          <circle r="11" fill="var(--ball)" opacity="0.2" />
          <circle r="5.5" fill="var(--ball)" />
        </g>
      </svg>
    </div>
  );
}

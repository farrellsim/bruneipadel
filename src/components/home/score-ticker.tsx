import { cn } from "@/lib/cn";

/**
 * A stadium scoreboard strip that scrolls on its own. Each row holds the list
 * twice so it is wider than any screen, and a second row fills the seam; the
 * repeats are hidden from screen readers. It pauses on hover and sits still
 * under reduced motion.
 */
export function ScoreTicker({ items, className }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="ticker__row flex shrink-0 items-center">
      {[...items, ...items].map((item, i) => (
        <li key={i} aria-hidden={i >= items.length || undefined} className="flex items-center whitespace-nowrap">
          <span className="px-6">{item}</span>
          <span aria-hidden className="size-1.5 rounded-full bg-ball shadow-[0_0_10px_var(--ball)]" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "ticker relative flex overflow-hidden font-mono text-[0.7rem] uppercase tracking-[0.22em] text-white/60 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      {row(false)}
      {row(true)}
    </div>
  );
}

import { cn } from "@/lib/cn";
import type { Level } from "@/lib/types";

const tone: Record<Level, string> = {
  Gold: "border-[#F0CE7A]/40 bg-[#3A2F12] text-[#F0CE7A]",
  Silver: "border-[#D3DBE6]/30 bg-[#26303B] text-[#D3DBE6]",
  Bronze: "border-[#E5A87E]/35 bg-[#3A2A1E] text-[#E5A87E]",
};

export function LevelBadge({ level, className }: { level: Level; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.14em]",
        tone[level],
        className,
      )}
    >
      {level}
    </span>
  );
}

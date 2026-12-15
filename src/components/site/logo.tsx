import Image from "next/image";
import { cn } from "@/lib/cn";

/** The BPL roundel. It is white artwork, so light mode puts it on a navy disc. */
export function Logo({ size = 40, className, eager }: { size?: number; className?: string; eager?: boolean }) {
  return (
    <span
      className={cn("inline-grid shrink-0 place-items-center rounded-full bg-navy", className)}
      style={{ width: size, height: size }}
    >
      <Image
        src="/brand/bpl-roundel.png"
        alt="Brunei Padel League logo"
        width={size}
        height={size}
        loading={eager ? "eager" : undefined}
        className="size-[88%]"
      />
    </span>
  );
}

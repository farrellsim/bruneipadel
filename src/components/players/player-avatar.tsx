import Image from "next/image";
import { cn } from "@/lib/cn";
import { initials } from "@/lib/format";

export function PlayerAvatar({
  name,
  photoUrl,
  size = 48,
  className,
}: {
  name: string;
  photoUrl: string | null;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#16233F] to-[#0d2352] font-display text-white ring-1 ring-white/10",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {photoUrl ? (
        <Image src={photoUrl} alt="" fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <span aria-hidden>{initials(name)}</span>
      )}
    </span>
  );
}

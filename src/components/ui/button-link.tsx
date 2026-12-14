import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  solid:
    "bg-foreground text-background hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_var(--accent)]",
  outline: "border border-border bg-background/40 text-foreground backdrop-blur hover:border-accent hover:-translate-y-0.5",
  ghost: "text-muted-foreground hover:text-foreground",
};

export function ButtonLink({
  href,
  variant = "solid",
  className,
  children,
  external,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const classes = cn(
    "group inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-[transform,box-shadow,border-color,color] duration-200 ease-out active:translate-y-0 active:scale-[0.98]",
    styles[variant],
    className,
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

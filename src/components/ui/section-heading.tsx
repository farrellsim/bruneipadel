import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <p className="eyebrow mb-4">— {eyebrow}</p>}
      <Tag className="display text-[clamp(2rem,5vw,3.75rem)]">{title}</Tag>
      {children && <p className="mt-5 max-w-xl font-mono text-[0.95rem] leading-relaxed text-muted-foreground">{children}</p>}
    </div>
  );
}

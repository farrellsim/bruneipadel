import { cn } from "@/lib/cn";
import { CourtLines } from "@/components/ui/court-lines";

/** Top of an inner page: sits under the fixed header, with a faint court grid. */
export function PageHeader({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow?: React.ReactNode;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("relative isolate overflow-hidden border-b border-border bg-background-deep pb-14 pt-36 sm:pb-20 sm:pt-44", className)}>
      <CourtLines className="[mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[32rem] rounded-full bg-accent/10 blur-[110px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {eyebrow && <div className="eyebrow mb-5">{eyebrow}</div>}
        <h1 className="display text-[clamp(1.75rem,8.6vw,6.5rem)]">{title}</h1>
        {children}
      </div>
    </header>
  );
}

/** Empty state: a quiet court waiting for its first match. */
export function EmptyCourt({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-dashed border-border bg-card/40 px-6 py-14 text-center">
      <svg
        aria-hidden
        viewBox="0 0 400 200"
        className="mx-auto h-24 w-auto text-border"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="10" y="10" width="380" height="180" rx="2" />
        <line x1="200" y1="4" x2="200" y2="196" strokeWidth="3" />
        <line x1="72" y1="10" x2="72" y2="190" />
        <line x1="328" y1="10" x2="328" y2="190" />
        <line x1="72" y1="100" x2="328" y2="100" />
        <circle cx="132" cy="70" r="7" className="empty-ball" fill="var(--ball)" stroke="none" />
      </svg>
      <p className="display mt-6 text-lg">{title}</p>
      {children && <p className="mx-auto mt-3 max-w-md font-mono text-sm leading-relaxed text-muted-foreground">{children}</p>}
    </div>
  );
}

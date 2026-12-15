import { ArrowRight, ClipboardCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export function OrganizerCallout() {
  return (
    <div className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-border bg-gradient-to-br from-card to-card-raised p-6 sm:flex-row sm:items-center sm:p-8">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
        <ClipboardCheck className="size-6" aria-hidden />
      </span>
      <div className="flex-1">
        <h3 className="display text-lg">Become a BPL Organizer</h3>
        <p className="mt-2 max-w-xl font-mono text-sm leading-relaxed text-muted-foreground">
          Run official BPL tournaments, manage registrations, and submit results. Apply for verification to get started.
        </p>
      </div>
      <ButtonLink href="/organizer-apply" className="shrink-0">
        Apply Now
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </ButtonLink>
    </div>
  );
}

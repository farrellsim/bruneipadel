import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { CourtLines } from "@/components/ui/court-lines";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pt-24">
      <CourtLines className="[mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="mx-auto max-w-3xl px-5 text-center">
        <p className="eyebrow">Out of bounds</p>
        <h1 className="display mt-5 text-[clamp(4rem,18vw,10rem)]">404</h1>
        <p className="mx-auto mt-4 max-w-md font-mono text-sm leading-relaxed text-muted-foreground">
          That ball landed outside the court. The page you&apos;re after doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/">
            <ArrowLeft className="size-4" /> Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

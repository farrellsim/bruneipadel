"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";

// Two themes only, light first. The storage key is new so a saved "system"
// or "dark" from the earlier three-way toggle doesn't carry over.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      themes={["light", "dark"]}
      defaultTheme="light"
      enableSystem={false}
      storageKey="bpl-theme"
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}

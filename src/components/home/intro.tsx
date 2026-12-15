"use client";

import { useEffect, useState } from "react";

const INTRO_MS = 2700;

/**
 * Opening sequence on the home page: a ball bounces in along the net line, the
 * roundel's ring draws around where it lands, the logo settles, then the screen
 * splits along the net to reveal the hero. The animation itself is CSS (see
 * globals.css) so it plays before hydration; this component only remembers the
 * visit, lets a click or key skip it, and removes the overlay when it ends.
 */
export function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let seen = false;
    try {
      seen = sessionStorage.getItem("bpl-intro") === "1";
    } catch {
      // Storage blocked: fall back to the gate script's flag.
    }
    if (root.dataset.intro === "skip" || seen) {
      root.dataset.intro = "skip";
      // eslint-disable-next-line react-hooks/set-state-in-effect -- skipped before paint by the gate script
      setDone(true);
      return;
    }
    try {
      sessionStorage.setItem("bpl-intro", "1");
    } catch {
      // Storage can be blocked; the intro then simply plays again next visit.
    }

    const skip = () => {
      root.dataset.intro = "skip";
      setDone(true);
    };
    const timer = window.setTimeout(skip, INTRO_MS);
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchmove", skip, { once: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className="intro"
      aria-hidden
      onClick={() => {
        document.documentElement.dataset.intro = "skip";
        setDone(true);
      }}
    >
      <div className="intro__half intro__half--top" />
      <div className="intro__half intro__half--bottom" />
      <div className="intro__net" />
      <div className="intro__stage">
        <svg className="intro__ring" viewBox="0 0 168 168">
          <circle cx="84" cy="84" r="80" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element -- must paint before hydration, no layout shift */}
        <img className="intro__logo" src="/brand/bpl-roundel.png" alt="" width={168} height={168} />
        <span className="intro__ball" />
      </div>
      <span className="intro__skip">Tap to skip</span>
    </div>
  );
}

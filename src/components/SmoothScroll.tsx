"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "@/lib/smooth";

/**
 * Smooth, slightly slowed mouse-wheel scrolling (Lenis). Still the browser's own scrollbar and
 * window scroll, so the pinned sections, scroll reveals and keyboard scrolling keep working.
 * Touch devices keep native scrolling, and everything stays off when the visitor asks for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let frame = 0;

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        lerp: 0.085, // lower = longer glide
        wheelMultiplier: 0.8, // a notch of the wheel moves a little less
        smoothWheel: true,
        allowNestedScroll: true, // text areas and the quote dialog scroll normally
      });
      setLenis(lenis);
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
      setLenis(null);
    };
    const sync = () => (query.matches ? stop() : start());

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return null;
}

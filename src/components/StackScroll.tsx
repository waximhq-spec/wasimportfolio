"use client";

import { useEffect } from "react";
import { getLenis } from "@/lib/smooth";

/**
 * Stacked scroll: every panel in `[data-stack]` is sticky, so the next section slides
 * over the one before it, which stays put underneath. A panel taller than the screen
 * scrolls all the way to its bottom first, then pins there (its sticky `top` is
 * negative by the overflow). Hash links jump to a panel's resting place, not to where
 * a pinned panel happens to sit.
 */
export function StackScroll() {
  useEffect(() => {
    const stack = document.querySelector<HTMLElement>("[data-stack]");
    if (!stack) return;
    const panels = Array.from(stack.querySelectorAll<HTMLElement>(":scope > main > header, :scope > main > section, :scope > footer"));

    const measure = () => {
      const vh = window.innerHeight;
      for (const p of panels) p.style.setProperty("--stick", `${Math.min(0, vh - p.offsetHeight)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    panels.forEach((p) => ro.observe(p));
    window.addEventListener("resize", measure);

    // Resting top of a panel = top of the stack + the heights of the panels before it
    const restingTop = (el: HTMLElement) => {
      const i = panels.indexOf(el);
      if (i < 0) return null;
      let y = stack.getBoundingClientRect().top + window.scrollY;
      for (let k = 0; k < i; k++) y += panels[k].offsetHeight;
      return y;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
      const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      const panel = target?.closest<HTMLElement>("[data-stack] main > header, [data-stack] main > section, [data-stack] > footer");
      if (!target || !panel) return;
      const top = restingTop(panel);
      if (top == null) return;
      e.preventDefault();
      e.stopPropagation(); // keep next/link from scrolling to the pinned position
      const offset = target === panel ? 0 : target.offsetTop;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(top + offset, { duration: 1.3 });
      else window.scrollTo({ top: top + offset, behavior: reduce ? "auto" : "smooth" });
      history.pushState(null, "", a.hash);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}

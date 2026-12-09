"use client";

import { useEffect } from "react";

/**
 * Page-level motion, kept in one place:
 * - starts the hero entrance (`html.ready`) once the portrait has loaded
 * - reveals `[data-reveal]` elements as they scroll into view
 * - lights up the statement words as the heading scrolls through
 * Respects prefers-reduced-motion (the CSS also disables all of it).
 */
export function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Hero entrance
    let readyFrame = 0;
    const ready = () => {
      cancelAnimationFrame(readyFrame);
      readyFrame = requestAnimationFrame(() => root.classList.add("ready"));
    };
    const portrait = document.querySelector<HTMLElement>("[data-portrait]");
    const img = portrait?.querySelector("img");
    // Safety net: never leave the hero hidden, even if animation frames are paused
    const fallback = window.setTimeout(() => root.classList.add("ready"), 1200);
    if (!img || img.complete) ready();
    else {
      img.addEventListener("load", ready, { once: true });
      img.addEventListener("error", ready, { once: true });
    }

    // Scroll reveal. Sections stack (see StackScroll), so an element only reveals once
    // its own section has slid most of the way up (top quarter of the screen), and then once it is itself on screen.
    const panelOf = (el: Element) =>
      el.closest<HTMLElement>("[data-stack] main > header, [data-stack] main > section, [data-stack] > footer");
    let pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).map((el) => ({
      el,
      panel: panelOf(el),
    }));
    const reveal = () => {
      if (!pending.length) return;
      const vh = window.innerHeight;
      // The last sections can't reach the top of the screen, so the page end counts as landed
      const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 2;
      pending = pending.filter(({ el, panel }) => {
        const landed = !panel || atEnd || panel.getBoundingClientRect().top <= vh * 0.25;
        const r = el.getBoundingClientRect();
        const visible = r.top < vh * 0.92 && r.bottom > 0;
        if (landed && visible) {
          el.classList.add("in");
          return false;
        }
        return true;
      });
    };

    // Statement words
    const heading = document.querySelector<HTMLElement>("[data-words]");
    const words = heading ? Array.from(heading.querySelectorAll(".w")) : [];
    let ticking = false;
    let scrollFrame = 0;

    const update = () => {
      ticking = false;
      reveal();
      if (heading) {
        const r = heading.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        const n = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        scrollFrame = requestAnimationFrame(update);
      }
    };

    if (reduce) {
      words.forEach((w) => w.classList.add("on"));
      pending.forEach(({ el }) => el.classList.add("in"));
      pending = [];
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    }

    return () => {
      window.clearTimeout(fallback);
      cancelAnimationFrame(readyFrame);
      cancelAnimationFrame(scrollFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}

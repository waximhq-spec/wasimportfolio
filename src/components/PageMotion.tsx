"use client";

import { useEffect } from "react";

/**
 * Page-level motion, kept in one place:
 * - starts the hero entrance (`html.ready`) once the portrait has loaded
 * - reveals `[data-reveal]` elements as they scroll into view
 * - lights up the statement words and adds a light parallax to the portrait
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
    const fallback = window.setTimeout(ready, 1200);
    if (!img || img.complete) ready();
    else {
      img.addEventListener("load", ready, { once: true });
      img.addEventListener("error", ready, { once: true });
    }

    // Scroll reveal
    const revealer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealer.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revealer.observe(el));

    // Statement words + portrait parallax
    const heading = document.querySelector<HTMLElement>("[data-words]");
    const words = heading ? Array.from(heading.querySelectorAll(".w")) : [];
    let ticking = false;
    let scrollFrame = 0;

    const update = () => {
      ticking = false;
      if (heading) {
        const r = heading.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        const n = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      }
      if (portrait && img) {
        const pr = portrait.getBoundingClientRect();
        if (pr.bottom > 0) img.style.transform = `translateY(${Math.max(-40, Math.min(40, -pr.top * 0.12))}px)`;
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
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    }

    return () => {
      window.clearTimeout(fallback);
      cancelAnimationFrame(readyFrame);
      cancelAnimationFrame(scrollFrame);
      revealer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}

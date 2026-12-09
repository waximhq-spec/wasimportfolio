"use client";

import { useEffect, useState } from "react";
import { getLenis } from "@/lib/smooth";

/** A small square button, bottom right, that appears once the page has been scrolled and glides back to the top. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={show ? undefined : true}
      className={`fixed right-5 bottom-5 z-40 grid size-12 cursor-pointer place-items-center border border-paper bg-ink text-xl leading-none text-paper transition-[opacity,translate,background-color] duration-300 hover:bg-black sm:right-10 sm:bottom-10 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { nav } from "@/content/site";

/**
 * Phone-only menu: a square button on the right of the nav that opens a full-width panel
 * with every link and the Start a project button. Closes on Escape, on outside tap and
 * when a link is chosen; focus moves into the panel on open and back to the button on Escape.
 */
export function MobileMenu({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !button.current?.contains(t)) setOpen(false);
    };
    const close = () => setOpen(false);
    // Capture on window: StackScroll handles hash links in document capture and stops propagation,
    // so a React onClick on the link would never fire for same-page anchors.
    const onLink = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a") && panel.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("click", onLink, true);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", close);
      window.removeEventListener("click", onLink, true);
    };
  }, [open]);

  return (
    <div className="sm:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="grid size-11 cursor-pointer place-items-center border border-ink bg-transparent text-ink"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
          {open ? (
            <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" stroke="currentColor" strokeWidth="1.6" fill="none" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" fill="none" />
          )}
        </svg>
      </button>

      <div
        ref={panel}
        id={id}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-hairline bg-paper"
      >
        <ul className="wrap m-0 list-none py-2">
          {nav.links.map((item) => (
            <li key={item.href} className="border-b border-hairline">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={item.label === current ? "page" : undefined}
                className="flex min-h-14 items-center justify-between text-lg text-ink no-underline"
              >
                {item.label}
                <span aria-hidden="true" className="text-muted">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="wrap pb-6">
          <Link
            href={nav.cta.href}
            onClick={() => setOpen(false)}
            className="flex min-h-12 w-full items-center justify-center gap-2 bg-ink text-base font-medium text-paper no-underline"
          >
            {nav.cta.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

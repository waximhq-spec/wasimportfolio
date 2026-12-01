"use client";

import { useEffect, useId, useRef, useState } from "react";
import { floatingQuote } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { LeadForm } from "./LeadForm";

/**
 * Persistent floating action button that opens the fixed-price quote form modal
 * from anywhere on the site.
 */
export function FloatingQuote() {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const openModal = () => setOpen(true);

    const checkHash = () => {
      if (window.location.hash === "#quote") {
        setOpen(true);
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href='#quote'], a[href='/#quote']");
      if (!anchor) return;
      if (window.location.pathname === "/") {
        e.preventDefault();
        setOpen(true);
      }
    };

    checkHash();
    window.addEventListener("wf-open-quote", openModal);
    window.addEventListener("hashchange", checkHash);
    document.addEventListener("click", onAnchorClick);

    return () => {
      window.removeEventListener("wf-open-quote", openModal);
      window.removeEventListener("hashchange", checkHash);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const frame = requestAnimationFrame(() => {
      const emailInput = dialogRef.current?.querySelector<HTMLInputElement>("input[type='email']");
      emailInput?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="group fixed right-4 bottom-4 z-40 inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-obsidian px-5 text-sm font-medium text-off-white shadow-[0_12px_32px_rgba(0,0,0,0.28)] ring-1 ring-off-white/15 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-graphite hover:shadow-[0_16px_40px_rgba(0,0,0,0.38)] sm:right-6 sm:bottom-6"
      >
        <span>{floatingQuote.trigger}</span>
        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="on-light w-full max-w-[580px] overflow-hidden rounded-md bg-white text-obsidian shadow-[0_24px_64px_rgba(0,0,0,0.4)] ring-1 ring-obsidian/10"
          >
            <div className="flex items-center justify-between border-b border-paper-2 px-4 py-3 sm:px-5">
              <span id={titleId} className="mono text-ink-soft">
                {floatingQuote.title}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close quote form"
                className="grid size-9 cursor-pointer place-items-center rounded-full bg-off-white text-lg leading-none text-obsidian transition-colors hover:bg-paper"
              >
                ×
              </button>
            </div>
            <LeadForm className="rounded-none" />
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { quoteModal } from "@/content/site";
import { LeadForm } from "./LeadForm";

/**
 * Accessible modal dialog for the fixed-price quote form, triggered by
 * `#quote` / `/#quote` links (e.g. from SiteNav and case study CTAs).
 */
export function QuoteModal() {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const openModal = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
    previousFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#quote") {
        openModal();
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href='#quote'], a[href='/#quote']");
      if (!anchor) return;
      if (window.location.pathname === "/") {
        e.preventDefault();
        openModal();
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    document.addEventListener("click", onAnchorClick);

    return () => {
      window.removeEventListener("hashchange", checkHash);
      document.removeEventListener("click", onAnchorClick);
    };
  }, [openModal]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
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
  }, [open, closeModal]);

  if (!open) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="on-light w-full max-w-[580px] overflow-hidden rounded-2xl bg-paper text-ink ring-1 ring-hairline"
      >
        <div className="flex items-center justify-between border-b border-hairline px-4 py-3 sm:px-5">
          <span id={titleId} className="mono text-muted">
            {quoteModal.title}
          </span>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close quote form"
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-hairline bg-paper text-lg leading-none text-ink transition-colors hover:border-ink"
          >
            ×
          </button>
        </div>
        <LeadForm className="rounded-none" />
      </div>
    </div>
  );
}

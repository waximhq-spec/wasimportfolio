"use client";

import { ArrowUpRight } from "./icons";

/** Secondary hero CTA that opens the global quote form modal. */
export function HeroQuoteButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("wf-open-quote"))}
      className="btn w-full justify-center border border-obsidian/25 bg-white text-obsidian hover:border-obsidian hover:bg-paper sm:w-auto"
    >
      {label}
      <ArrowUpRight />
    </button>
  );
}

"use client";

import { useState } from "react";

/** Scrolling list of services. Decorative (hidden from screen readers) with a pause control (WCAG 2.2.2). */
export function Marquee({ words }: { words: readonly string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee flex items-stretch border-b border-line" data-paused={paused}>
      <div className="flex-1 overflow-hidden whitespace-nowrap" aria-hidden="true">
        <div className="marquee-track inline-flex py-[22px]">
          {[...words, ...words].map((word, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-12 pr-12 font-display text-[clamp(22px,2.4vw,34px)] leading-none font-medium text-[#5d615a] after:h-2.5 after:w-[18px] after:bg-lime after:skew-brand after:content-['']"
            >
              {word}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="mono min-h-11 min-w-20 cursor-pointer border-0 border-l border-solid border-line bg-transparent px-4 text-muted transition-colors hover:text-off-white motion-reduce:hidden"
      >
        {paused ? "Play" : "Pause"}
        <span className="sr-only"> scrolling list of services</span>
      </button>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState<"Copy" | "Copied" | "Copy failed">("Copy");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel("Copy"), 1800);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="min-h-11 cursor-pointer rounded-xs border border-hairline-dark bg-transparent px-3.5 text-sm font-medium text-ink-dark transition-colors hover:border-ink-dark"
      >
        {label}
        {label === "Copy" && <span className="sr-only"> email address</span>}
      </button>
      <span role="status" className="sr-only">
        {label === "Copied" ? "Email address copied" : label === "Copy failed" ? "Could not copy email address" : ""}
      </span>
    </>
  );
}

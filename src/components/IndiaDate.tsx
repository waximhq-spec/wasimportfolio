"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const subscribe = () => () => {};

function getSnapshot() {
  const now = new Date();
  const day = now.toLocaleDateString("en-GB", { weekday: "long", timeZone: site.timeZone });
  const full = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: site.timeZone,
  });
  return `${day}|${full} · ${site.location}`;
}

/** Today's date in India. Rendered on the client so the static export never shows a stale date. */
export function IndiaDate({ className }: { className?: string }) {
  const value = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const [day, full] = value ? value.split("|") : ["Today", site.location];
  return (
    <p className={className}>
      <b className="block font-medium text-obsidian">{day}</b>
      <span>{full}</span>
    </p>
  );
}

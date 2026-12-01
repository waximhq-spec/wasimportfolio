import Link from "next/link";
import { nav, site } from "@/content/site";

/**
 * Floating pill navigation, fixed at the top of every page.
 * `current` marks the active link (e.g. "Work" on case study pages).
 */
export function SiteNav({ current }: { current?: string }) {
  const link =
    "flex min-h-11 items-center rounded-full px-4 text-sm no-underline transition-colors hover:text-obsidian";
  return (
    <header className="on-light fixed inset-x-0 top-3 z-50 flex justify-center px-(--m) sm:top-4">
      <nav
        aria-label="Main"
        className="flex items-center gap-0.5 rounded-full bg-white/85 p-1 shadow-[0_8px_30px_rgba(0,0,0,0.08)] ring-1 ring-obsidian/5 backdrop-blur-xl"
      >
        <Link
          href="/"
          className="flex min-h-11 items-center rounded-full px-4 font-display text-[15px] font-semibold text-obsidian no-underline"
        >
          {site.name}
        </Link>
        {nav.links.map((item) => {
          const active = item.label === current;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`${link} ${active ? "font-medium text-obsidian" : "text-ink-soft"} ${"hide" in item ? item.hide : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href={nav.cta.href}
          className="ml-1 flex min-h-11 items-center rounded-full bg-obsidian px-4 text-sm font-medium text-off-white no-underline transition-colors hover:bg-graphite"
        >
          {nav.cta.label}
        </Link>
      </nav>
    </header>
  );
}

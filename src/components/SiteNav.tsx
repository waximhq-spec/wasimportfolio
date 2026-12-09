import Link from "next/link";
import { nav, site } from "@/content/site";
import { HomeIcon } from "./icons";
import { MobileMenu } from "./MobileMenu";

/**
 * Fixed top bar on every page: name mark on the left, links and quote button on the right,
 * hairline underneath. `current` marks the active link (e.g. "Work" on case study pages).
 */
export function SiteNav({ current, isHome = false }: { current?: string; isHome?: boolean }) {
  const link = "flex min-h-11 items-center px-3 text-sm no-underline transition-colors hover:text-ink";
  return (
    <header className="on-light fixed inset-x-0 top-0 z-50 border-b border-hairline bg-paper/90 backdrop-blur-xl">
      <nav aria-label="Main" className="wrap flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 items-center gap-3 text-[15px] font-medium tracking-[-0.02em] text-ink no-underline">
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center border border-ink text-[15px] leading-none font-medium"
          >
            W
          </span>
          <span className="max-sm:sr-only">{site.name}</span>
        </Link>
        <div className="flex items-center gap-1">
          {/* On every page except home: a house that goes back to the home page */}
          {!isHome && (
            <Link
              href="/"
              aria-label="Home"
              title="Home"
              className="grid size-11 place-items-center text-muted no-underline transition-colors hover:text-ink"
            >
              <HomeIcon className="size-5" />
            </Link>
          )}
          {nav.links.map((item) => {
            const active = item.label === current;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${link} ${active ? "text-ink" : "text-muted"} max-sm:hidden ${"hide" in item ? item.hide : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={nav.cta.href}
            aria-current={current === nav.cta.label ? "page" : undefined}
            className="ml-2 flex min-h-11 items-center whitespace-nowrap max-sm:hidden bg-ink px-4 text-sm font-medium text-paper no-underline transition-colors hover:bg-black"
          >
            {nav.cta.label} <span aria-hidden="true" className="ml-2">→</span>
          </Link>
          <MobileMenu current={current} />
        </div>
      </nav>
    </header>
  );
}

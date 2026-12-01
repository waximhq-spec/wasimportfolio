import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { hero, site } from "@/content/site";
import { LeadForm } from "./LeadForm";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/**
 * One-screen hero (100svh): sized so the quote form is visible without scrolling,
 * down to a 375x667 phone. Featured work panel balances the desktop split.
 */
export function Hero() {
  const shortYear = String(site.year).slice(-2);

  return (
    // Top padding leaves room for the fixed pill nav (SiteNav)
    <header id="top" className="on-light relative flex min-h-svh flex-col bg-off-white px-(--m) pt-16 text-obsidian sm:pt-[72px]">
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 content-center items-center gap-x-(--g) gap-y-6 py-6 sm:gap-y-8 sm:py-[clamp(12px,3svh,40px)] lg:grid-cols-12 lg:gap-x-10 xl:gap-x-12">
        {/* Main column: portrait, title, about, quote form. Sizes scale with screen height too. */}
        <div className="flex flex-col lg:col-span-7">
          <div className="flex items-center gap-4 sm:gap-5">
            <figure data-portrait className="relative m-0 shrink-0">
              <div className="portrait relative size-16 overflow-hidden rounded-full bg-obsidian sm:size-[clamp(72px,11svh,112px)]">
                <Image
                  src="/images/portrait.jpg"
                  width={900}
                  height={1599}
                  alt="Portrait of Wasim Fayaz"
                  preload
                  sizes="112px"
                  className="size-full object-cover object-[50%_28%]"
                />
              </div>
              <figcaption className="sr-only">
                {site.name}, {site.role}
              </figcaption>
            </figure>
            <div className="flex min-w-0 flex-col items-start gap-2">
              <span
                data-reveal
                style={delay(".3s")}
                className="inline-flex items-center gap-2.5 rounded-sm bg-white py-2 pr-3.5 pl-2 text-sm"
              >
                <i aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-obsidian">
                  <span className="size-2 rounded-full bg-off-white" />
                </i>
                {hero.availability}
              </span>
              <p data-reveal style={delay(".38s")} className="hidden text-sm text-ink-soft sm:block">
                {hero.where}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2 sm:mt-[clamp(16px,3svh,32px)]">
            <h1 className="text-[clamp(44px,min(7.5vw,9.5svh),100px)] leading-[0.95] tracking-[-0.03em] whitespace-nowrap">
              <span className="hero-line">
                <span>{hero.titleLines[0]}</span>
              </span>{" "}
              <span className="hero-line text-ink-mid" style={delay(".08s")}>
                <span>{hero.titleLines[1]}</span>
              </span>
            </h1>
            <sup className="mt-1 font-display text-base leading-none font-medium sm:mt-2.5 sm:text-lg">
              (&apos;{shortYear})
            </sup>
          </div>

          <p data-reveal style={delay(".35s")} className="mt-4 max-w-[54ch] text-ink-soft sm:mt-[clamp(14px,2.5svh,24px)]">
            {hero.about}
          </p>

          <div data-reveal style={delay(".45s")} id="quote" className="mt-5 w-full max-w-[640px] scroll-mt-6 sm:mt-[clamp(16px,3svh,28px)]">
            <LeadForm />
          </div>
        </div>

        {/* Right column (stacks below form on mobile/tablet): selected work preview + fixed-scope regions */}
        <aside
          aria-label="Selected work and regions"
          data-reveal
          style={delay(".5s")}
          className="flex flex-col rounded-md bg-white p-3.5 ring-1 ring-obsidian/6 sm:p-4 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="mono text-ink-soft">Selected work</span>
            <Link
              href="/#work"
              className="mono text-obsidian no-underline transition-colors hover:text-ink-soft"
            >
              All projects ↓
            </Link>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
            {hero.featuredWork.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-sm bg-off-white no-underline ring-1 ring-obsidian/5 transition-shadow duration-200 hover:shadow-[0_12px_30px_-16px_rgba(0,0,0,0.28)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-obsidian">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 240px, 45vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-1.5 px-2 py-2 sm:gap-2 sm:px-3 sm:py-2.5">
                  <div className="min-w-0">
                    <span className="block truncate font-display text-sm leading-tight font-medium text-obsidian">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[10px] leading-tight font-medium tracking-[0.03em] text-ink-soft uppercase sm:text-[11px] sm:tracking-[0.04em]">
                      {item.meta}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="grid size-6 shrink-0 place-items-center rounded-full bg-obsidian text-xs text-off-white transition-transform duration-200 group-hover:translate-x-0.5 sm:size-7"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-sm bg-obsidian px-3 py-2.5 text-off-white sm:gap-3 sm:px-3.5 sm:py-3">
            <div className="min-w-0">
              <span className="mono block text-[11px] text-muted">{hero.scopeLabel}</span>
              <span className="mt-0.5 block text-sm font-medium text-off-white">{hero.scopeValue}</span>
            </div>
            <ul className="m-0 flex list-none items-center gap-1 p-0" aria-label="Client regions">
              {hero.regions.map((r) => (
                <li key={r} className="mono rounded-xs bg-raised px-2 py-1 text-[11px] text-off-white">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </header>
  );
}

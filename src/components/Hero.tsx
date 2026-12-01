import Image from "next/image";
import type { CSSProperties } from "react";
import { hero, nav, site } from "@/content/site";
import { ElyntLogo } from "./ElyntLogo";
import { ArrowUpRight } from "./icons";
import { IndiaDate } from "./IndiaDate";
import { LeadForm } from "./LeadForm";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/**
 * One-screen hero (100svh): sized so the quote form is visible without scrolling,
 * down to a 375x667 phone. Secondary cards only show on large screens.
 */
export function Hero() {
  const shortYear = String(site.year).slice(-2);

  return (
    <header id="top" className="on-light relative flex min-h-svh flex-col bg-off-white px-(--m) pt-4 text-obsidian sm:pt-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Main" className="flex gap-1 rounded-sm bg-white p-1">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={i === 0 ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-xs px-4 text-sm no-underline transition-colors ${
                i === 0 ? "bg-obsidian text-off-white" : "text-ink-soft hover:text-obsidian"
              } ${i >= 2 ? "max-sm:hidden" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <IndiaDate className="hidden text-right text-[13px] leading-[1.35] text-ink-soft sm:block" />
          <a className="btn btn-dark" href="#contact">
            Contact <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 content-center gap-x-(--g) gap-y-10 py-6 sm:py-[clamp(12px,3svh,40px)] lg:grid-cols-12">
        {/* Main column: portrait, title, about, quote form. Sizes scale with screen height too. */}
        <div className="flex flex-col lg:col-span-8">
          <div className="flex items-center gap-4 sm:gap-5">
            <figure data-portrait className="relative m-0 shrink-0">
              <div className="portrait relative size-16 overflow-hidden rounded-full bg-obsidian sm:size-[clamp(72px,12svh,128px)]">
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
              {/* Signature move: two bands slide in from opposite sides */}
              <div aria-hidden="true" className="band-a absolute -bottom-1 -left-3 h-2.5 w-[55%] bg-lime skew-brand sm:h-3" />
              <div aria-hidden="true" className="band-b absolute -right-3 -bottom-1 h-2.5 w-[30%] bg-obsidian skew-brand sm:h-3" />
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
            <h1 className="text-[clamp(44px,min(8vw,9.5svh),104px)] leading-[0.95] tracking-[-0.03em] whitespace-nowrap">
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

          <p data-reveal style={delay(".35s")} className="mt-4 max-w-[52ch] text-ink-soft sm:mt-[clamp(14px,2.5svh,24px)]">
            {hero.about}
          </p>

          <div data-reveal style={delay(".45s")} id="quote" className="mt-5 max-w-[600px] scroll-mt-6 sm:mt-[clamp(16px,3svh,28px)]">
            <LeadForm />
          </div>
        </div>

        {/* Side column (large screens only): latest work and quick facts */}
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:flex lg:max-w-[360px] lg:justify-self-end lg:flex-col lg:justify-center lg:gap-6">
          <div data-reveal style={delay(".55s")}>
            <div className="mb-2.5 flex items-center justify-between">
              <b className="font-display text-lg leading-none font-semibold">Latest work</b>
              <span className="rounded-xs bg-obsidian px-2.5 py-1 text-xs text-off-white">{hero.latestWork.year}</span>
            </div>
            <a
              href="#work"
              aria-label={`Latest work: ${hero.latestWork.label}`}
              className="group relative block rounded-sm bg-obsidian p-5 no-underline"
            >
              <ElyntLogo decorative />
              <span
                aria-hidden="true"
                className="absolute right-3.5 bottom-3.5 grid size-9 place-items-center rounded-xs bg-raised text-off-white transition-colors group-hover:bg-lime group-hover:text-obsidian"
              >
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </div>

          <div data-reveal style={delay(".65s")} className="grid grid-cols-2 gap-2 rounded-sm bg-paper p-2">
            <div className="flex min-h-[132px] flex-col justify-between rounded-xs bg-obsidian p-3.5 text-off-white">
              <b className="font-display text-4xl leading-none font-medium">{hero.packagesCount}</b>
              <small className="text-sm leading-[1.35] text-muted">{hero.packagesNote}</small>
            </div>
            <div className="flex min-h-[132px] flex-col justify-between rounded-xs bg-paper-2 p-3.5">
              <b className="font-display text-base leading-tight font-medium">Working with</b>
              <ul className="m-0 flex list-none flex-wrap gap-1 p-0" aria-label="Regions">
                {hero.regions.map((r) => (
                  <li key={r} className="mono rounded-xs bg-off-white px-1.5 py-1">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

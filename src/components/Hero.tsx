import Image from "next/image";
import type { CSSProperties } from "react";
import { hero, nav, site } from "@/content/site";
import { ElyntLogo } from "./ElyntLogo";
import { ArrowUpRight } from "./icons";
import { IndiaDate } from "./IndiaDate";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

export function Hero() {
  const shortYear = String(site.year).slice(-2);

  return (
    <header id="top" className="on-light relative bg-off-white px-(--m) pt-5 text-obsidian">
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

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 pt-6 sm:grid-cols-2 sm:gap-(--g) lg:min-h-[min(780px,calc(100svh-88px))] lg:grid-cols-12">
        {/* Left column: title, about, call to action, mini cards. On mobile its children join the main flow. */}
        <div className="contents sm:flex sm:flex-col sm:pb-8 lg:col-span-4">
          <div className="order-1 mt-6 flex items-start gap-2 sm:order-none sm:mt-[clamp(40px,8vh,96px)]">
            <h1 className="text-[clamp(56px,7.4vw,112px)] leading-[0.9] tracking-[-0.03em]">
              <span className="hero-line">
                <span>{hero.titleLines[0]}</span>
              </span>{" "}
              <span className="hero-line text-ink-mid" style={delay(".08s")}>
                <span>{hero.titleLines[1]}</span>
              </span>
            </h1>
            <sup className="mt-2.5 font-display text-lg leading-none font-medium">(&apos;{shortYear})</sup>
          </div>

          <div data-reveal style={delay(".35s")} className="order-3 mt-1 max-w-[34ch] sm:order-none sm:mt-10">
            <span className="mono mb-2.5 flex items-center gap-2.5 text-obsidian">
              <span aria-hidden="true" className="size-2 rounded-full bg-obsidian" />
              About
            </span>
            <p className="text-ink-soft">{hero.about}</p>
          </div>

          <a
            className="btn btn-dark order-4 self-start sm:order-none sm:mt-7"
            data-reveal
            style={delay(".45s")}
            href="#contact"
          >
            Start a project <ArrowUpRight />
          </a>

          <div
            data-reveal
            style={delay(".55s")}
            className="order-5 mt-6 grid grid-cols-2 gap-2 rounded-sm bg-paper p-2 sm:order-none sm:mt-8 sm:max-w-[360px] lg:mt-auto"
          >
            <div className="flex min-h-[150px] flex-col justify-between rounded-xs bg-obsidian p-3.5 text-off-white">
              <b className="font-display text-4xl leading-none font-medium">{hero.packagesCount}</b>
              <small className="text-sm leading-[1.35] text-muted">{hero.packagesNote}</small>
            </div>
            <div className="flex min-h-[150px] flex-col justify-between rounded-xs bg-paper-2 p-3.5">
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

        {/* Centre: portrait cut with the brand bands */}
        <div className="relative order-2 min-h-[480px] sm:order-none sm:min-h-[520px] lg:col-span-4 lg:min-h-0">
          <figure data-portrait className="portrait absolute inset-0 m-0 overflow-hidden bg-obsidian">
            <Image
              src="/images/portrait.jpg"
              width={900}
              height={1599}
              alt="Portrait of Wasim Fayaz"
              preload
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="absolute inset-x-0 top-[-6%] h-[112%] w-full max-w-none object-cover object-[50%_22%] will-change-transform"
            />
            <div aria-hidden="true" className="band-a absolute top-[74%] left-[-8%] h-11 w-[34%] bg-lime skew-brand" />
            <div
              aria-hidden="true"
              className="band-b absolute top-[calc(74%+56px)] right-[-8%] h-11 w-[22%] bg-off-white opacity-90 skew-brand"
            />
            <figcaption className="absolute inset-x-6 bottom-6 z-10 flex items-end justify-between text-off-white">
              <b className="font-display text-[28px] leading-none font-medium">{site.name}</b>
              <span className="mono text-muted">{site.role}</span>
            </figcaption>
          </figure>
        </div>

        {/* Right column: availability, location, latest work */}
        <div className="order-6 flex flex-col gap-6 pb-8 sm:order-none sm:col-span-2 sm:grid sm:grid-cols-2 sm:items-end sm:justify-items-start sm:gap-x-6 sm:gap-y-3 lg:col-span-4 lg:flex lg:flex-col lg:items-end">
          <span
            data-reveal
            style={delay(".5s")}
            className="inline-flex items-center gap-2.5 self-start rounded-sm bg-white py-2 pr-3.5 pl-2 text-sm sm:col-start-1 lg:mt-[clamp(40px,8vh,96px)] lg:self-auto"
          >
            <i aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-obsidian">
              <span className="size-2 rounded-full bg-off-white" />
            </i>
            {hero.availability}
          </span>
          <p data-reveal style={delay(".6s")} className="max-w-[24ch] text-ink-soft sm:col-start-1 lg:text-right">
            {hero.where}
          </p>
          <div
            data-reveal
            style={delay(".7s")}
            className="w-full sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:w-[min(100%,340px)] sm:justify-self-end lg:mt-auto"
          >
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
        </div>
      </div>
    </header>
  );
}

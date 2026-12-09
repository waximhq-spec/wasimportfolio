import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { hero, site } from "@/content/site";
import { ArrowUpRight, BriefcaseIcon, MailIcon } from "./icons";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;
const mailIconBtn =
  "grid size-12 shrink-0 place-items-center rounded-full border border-hairline bg-white text-accent transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ink";

/**
 * Editorial two-column hero: personal introduction + primary CTA on the left,
 * prominent Selected Work showcase on the right.
 */
export function Hero() {
  return (
    // Top padding leaves room for the fixed pill nav (SiteNav)
    <header
      id="top"
      className="on-light relative flex min-h-svh flex-col bg-white px-(--m) pt-20 text-ink sm:pt-24"
    >
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 content-center items-center gap-x-(--g) gap-y-10 py-6 sm:py-[clamp(20px,4svh,48px)] lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
        {/* Left column: portrait, availability, location, editorial headline, intro & CTAs */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <figure data-portrait className="relative m-0 shrink-0">
              <div className="portrait relative size-[72px] overflow-hidden rounded-full bg-ink sm:size-[88px] lg:size-[96px]">
                <Image
                  src="/images/portrait.jpg"
                  width={900}
                  height={1599}
                  alt="Portrait of Wasim Fayaz"
                  preload
                  sizes="(min-width: 1024px) 96px, 88px"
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
                style={delay(".25s")}
                className="inline-flex items-center gap-2.5 rounded-full bg-surface py-1.5 pr-3.5 pl-2.5 text-sm"
              >
                <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center text-accent">
                  <BriefcaseIcon className="size-4" />
                </span>
                <span>{hero.availability}</span>
              </span>
              <p data-reveal style={delay(".32s")} className="text-xs leading-snug text-muted sm:text-sm">
                {hero.where}
              </p>
            </div>
          </div>

          <h1 className="mt-6 text-[clamp(34px,min(4.6vw,6.8svh),64px)] leading-[1.02] tracking-[-0.03em] sm:mt-8">
            <span className="block">
              <span className="hero-line">
                <span>{hero.headlineLines[0]}</span>
              </span>
            </span>
            <span className="block">
              <span className="hero-line" style={delay(".07s")}>
                <span>{hero.headlineLines[1]}</span>
              </span>
            </span>
            <span className="block">
              <span className="hero-line text-accent" style={delay(".14s")}>
                <span>{hero.headlineLines[2]}</span>
              </span>
            </span>
          </h1>

          <p
            data-reveal
            style={delay(".35s")}
            className="mt-5 max-w-[50ch] text-base leading-[1.6] text-muted sm:mt-6 sm:text-[17px]"
          >
            {hero.about}
          </p>

          <div data-reveal style={delay(".42s")} className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            <a href="#work" className="btn btn-dark w-full justify-center sm:w-auto">
              {hero.primaryCta}
              <ArrowUpRight />
            </a>
            <div className="flex items-center gap-2.5" aria-label="Direct profiles and email">
              {site.behance && (
                <a
                  href={site.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost px-4"
                >
                  Behance <ArrowUpRight />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              <a href={site.upwork} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-4">
                Upwork <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label={`Email ${site.email}`}
                title={`Email ${site.email}`}
                className={mailIconBtn}
              >
                <MailIcon className="size-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Selected work showcase centerpiece */}
        <aside
          aria-label="Selected work showcase"
          data-reveal
          style={delay(".45s")}
          className="flex flex-col rounded-2xl bg-surface p-3.5 sm:p-4 lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-2 px-0.5">
            <span className="mono text-accent">Selected work</span>
            <Link
              href="/#work"
              className="mono inline-flex items-center gap-1.5 text-ink no-underline transition-colors hover:text-accent"
            >
              All projects <span aria-hidden="true">↓</span>
            </Link>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            {hero.featuredWork.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-xl bg-white no-underline transition-colors duration-250"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-3 sm:p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono text-[11px] text-muted">
                      {item.category}
                    </span>
                    <span className="mono text-[11px] text-muted">
                      {item.year}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block truncate text-base leading-tight font-semibold tracking-[-0.01em] text-ink">
                        {item.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted">{item.location}</span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-white transition-[transform,background-color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-black"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 rounded-xl bg-black px-3.5 py-3 text-ink-dark sm:px-4">
            <div className="min-w-0">
              <span className="mono block text-[11px] text-accent-dark">{hero.scopeLabel}</span>
              <span className="mt-0.5 block text-sm font-medium text-ink-dark">{hero.scopeValue}</span>
            </div>
            <ul className="m-0 flex list-none items-center gap-1 p-0" aria-label="Client regions">
              {hero.regions.map((r) => (
                <li key={r} className="mono rounded-full bg-surface-dark px-2.5 py-1 text-[11px] text-ink-dark">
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

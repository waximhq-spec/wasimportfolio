import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { hero, site } from "@/content/site";
import { ArrowUpRight, BriefcaseIcon, MailIcon } from "./icons";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;
const brandIconBtn = "block size-12 shrink-0 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5";
const mailIconBtn =
  "grid size-12 shrink-0 place-items-center rounded-xs border border-obsidian/15 bg-white text-obsidian transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-obsidian hover:bg-paper";

/**
 * Editorial two-column hero: personal introduction + primary CTA on the left,
 * prominent Selected Work showcase on the right.
 */
export function Hero() {
  return (
    // Top padding leaves room for the fixed pill nav (SiteNav)
    <header
      id="top"
      className="on-light relative flex min-h-svh flex-col bg-off-white px-(--m) pt-20 text-obsidian sm:pt-24"
    >
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 content-center items-center gap-x-(--g) gap-y-10 py-6 sm:py-[clamp(20px,4svh,48px)] lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
        {/* Left column: portrait, availability, location, editorial headline, intro & CTAs */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <figure data-portrait className="relative m-0 shrink-0">
              <div className="portrait relative size-[72px] overflow-hidden rounded-full bg-obsidian sm:size-[88px] lg:size-[96px]">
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
                className="inline-flex items-center gap-2.5 rounded-sm bg-white py-1.5 pr-3.5 pl-2 text-sm ring-1 ring-obsidian/5"
              >
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <BriefcaseIcon className="size-3.5" />
                </span>
                <span>{hero.availability}</span>
              </span>
              <p data-reveal style={delay(".32s")} className="text-xs leading-snug text-ink-soft sm:text-sm">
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
              <span className="hero-line text-ink-mid" style={delay(".14s")}>
                <span>{hero.headlineLines[2]}</span>
              </span>
            </span>
          </h1>

          <p
            data-reveal
            style={delay(".35s")}
            className="mt-5 max-w-[50ch] text-base leading-[1.6] text-ink-soft sm:mt-6 sm:text-[17px]"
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
                  aria-label="Behance portfolio (opens in a new tab)"
                  title="Behance"
                  className={brandIconBtn}
                  style={{ backgroundColor: "#0057FF" }}
                >
                  <Image
                    src="/images/icons/behance.png"
                    width={225}
                    height={225}
                    alt=""
                    className="size-full object-cover"
                  />
                </a>
              )}
              <a
                href={site.upwork}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Upwork profile (opens in a new tab)"
                title="Upwork"
                className={brandIconBtn}
                style={{ backgroundColor: "#14A800" }}
              >
                <Image
                  src="/images/icons/upwork.png"
                  width={1023}
                  height={1024}
                  alt=""
                  className="size-full object-contain"
                />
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
          className="flex flex-col rounded-md bg-white p-3.5 ring-1 ring-obsidian/6 sm:p-4 lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-2 px-0.5">
            <span className="mono text-ink-soft">Selected work</span>
            <Link
              href="/#work"
              className="mono inline-flex items-center gap-1.5 text-obsidian no-underline transition-colors hover:text-accent"
            >
              All projects <span aria-hidden="true">↓</span>
            </Link>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            {hero.featuredWork.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-sm bg-off-white no-underline ring-1 ring-obsidian/6 transition-shadow duration-250 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.3)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-obsidian">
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
                    <span className="font-mono text-[11px] leading-4 font-medium tracking-[0.04em] text-ink-soft uppercase">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] leading-4 font-medium tracking-[0.04em] text-ink-mid uppercase">
                      {item.year}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block truncate font-display text-base leading-tight font-medium text-obsidian">
                        {item.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-ink-soft">{item.location}</span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-obsidian text-off-white transition-[transform,background-color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-accent group-hover:text-white"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 rounded-sm bg-obsidian px-3.5 py-3 text-off-white sm:px-4">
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

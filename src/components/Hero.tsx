import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { hero, nav, site } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { IconLinks } from "./IconLinks";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/**
 * Editorial two-column hero: personal introduction + primary CTA on the left,
 * prominent Selected Work showcase on the right.
 */
export function Hero() {
  return (
    // Top padding leaves room for the fixed pill nav (SiteNav)
    <header
      id="top"
      className="on-light relative flex min-h-svh flex-col bg-paper pt-20 text-ink sm:pt-24"
    >
      <div className="wrap grid w-full flex-1 grid-cols-1 content-center items-center gap-x-(--g) gap-y-10 py-6 sm:py-[clamp(20px,4svh,48px)] lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
        {/* Left column: portrait, availability, location, editorial headline, intro & CTAs */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <figure data-portrait className="relative m-0 shrink-0">
              <div className="portrait relative size-[72px] overflow-hidden rounded-full bg-ink sm:size-[88px] lg:size-[96px]">
                <Image
                  src="/images/portrait.jpg"
                  width={900}
                  height={1599}
                  alt="Portrait of Wasim Pakhtoon"
                  preload
                  sizes="(min-width: 1024px) 96px, 88px"
                  className="size-full object-cover object-[50%_28%] grayscale"
                />
              </div>
              <figcaption className="sr-only">
                {site.name}, {site.role}
              </figcaption>
            </figure>

            <span
              data-reveal
              style={delay(".25s")}
              className="inline-flex items-center gap-2.5 border border-hairline py-1.5 px-3 text-sm"
            >
              <span className="mono">{hero.availability}</span>
            </span>
          </div>

          <h1 className="mt-8 text-[clamp(36px,min(4.6vw,6.8svh),64px)] leading-[1.04] tracking-[-0.03em] sm:mt-10">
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
              <span className="hero-line text-muted" style={delay(".14s")}>
                <span>{hero.headlineLines[2]}</span>
              </span>
            </span>
          </h1>

          <p
            data-reveal
            style={delay(".35s")}
            className="mt-6 max-w-[40ch] text-lg leading-[1.5] text-muted sm:mt-7 sm:text-xl"
          >
            {hero.about}
          </p>

          <div data-reveal style={delay(".42s")} className="mt-9 flex flex-wrap items-center gap-3 sm:mt-10">
            {/* Phones: the nav CTA is inside the menu, so the hero carries it. Larger screens have it in the nav. */}
            <Link href={nav.cta.href} className="btn btn-dark flex-1 justify-center gap-2 px-3.5 text-[15px] min-[380px]:px-5 min-[380px]:text-base sm:hidden">
              {nav.cta.label}
              <span aria-hidden="true">→</span>
            </Link>
            <IconLinks
              links={[
                ...(site.behance ? [{ id: "behance" as const, label: "Behance", href: site.behance }] : []),
                { id: "upwork", label: "Upwork", href: site.upwork },
                { id: "email", label: `Email ${site.email}`, href: `mailto:${site.email}` },
              ]}
              className="flex-nowrap"
            />
          </div>
        </div>

        {/* Right column: Selected work showcase centerpiece */}
        <aside
          aria-label="Selected work showcase"
          data-reveal
          style={delay(".45s")}
          className="flex flex-col border border-hairline p-3.5 sm:p-4 lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-2 px-0.5">
            <span className="mono text-muted">Selected work</span>
            <Link
              href="/#work"
              className="mono inline-flex items-center gap-1.5 text-ink no-underline transition-colors hover:text-muted"
            >
              All projects <span aria-hidden="true">↓</span>
            </Link>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            {hero.featuredWork.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col overflow-hidden border border-hairline bg-paper no-underline transition-colors duration-250 hover:border-ink"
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
                  <span className="mono text-[11px] text-muted">{item.category}</span>
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block truncate text-base leading-tight font-medium tracking-[-0.01em] text-ink">
                        {item.name}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-paper transition-[transform,background-color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-black"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </aside>
      </div>
    </header>
  );
}

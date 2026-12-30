import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroVideo } from "./HeroVideo";
import { Product3D } from "./Product3D";
import { casePages } from "@/content/cases";
import { work, type CaseStudy } from "@/content/site";

// Projects without their own page yet: listed as plain (non-clickable) rows
const otherProjects = (work.cases as CaseStudy[]).filter((c) => !c.showcase);

export function Work() {
  return (
    <section id="work" aria-label={work.label} className="on-light border-t border-hairline bg-paper text-ink">
      <div className="wrap py-[clamp(96px,12vw,176px)]">
        {work.showCases && (
          <>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mono text-muted">{work.label}</span>
            <h2 id="h-work" className="mt-4 max-w-[16ch] text-[clamp(36px,4.6vw,64px)] leading-[1.02] tracking-[-0.02em]">
              {work.heading}
            </h2>
          </div>
          <p className="max-w-[40ch] text-muted">{work.intro}</p>
        </div>

        {/* Case studies: the whole card is one link */}
        <ul className="m-0 mt-14 grid list-none gap-6 p-0 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {casePages.map((item, i) => (
            <li key={item.showcase.id} data-reveal style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
              <Link
                href={`/work/${item.showcase.id}`}
                className="group flex h-full flex-col border border-hairline bg-paper p-2 text-ink no-underline transition-colors duration-250 hover:border-ink"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <Image
                    src={item.showcase.hero.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-4 pt-6 sm:px-6">
                  <span className="mono text-muted">{item.tag}</span>
                  <h3 className="mt-2 text-[clamp(26px,2.6vw,34px)] leading-tight tracking-[-0.01em]">{item.name}</h3>
                  <p className="mt-2 max-w-[44ch] text-muted">{item.summary}</p>
                </div>
                <div className="mx-4 mt-6 flex items-center justify-between border-t border-hairline py-4 sm:mx-6">
                  <span className="font-medium">View case study</span>
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-full bg-ink text-paper transition-[transform,background-color] duration-250 group-hover:translate-x-1 group-hover:bg-black"
                  >
                    →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

          </>
        )}

        {/* Motion graphics: a tall video beside a short note */}
        <div id="motion" data-reveal className={work.showCases ? "mt-16 lg:mt-24" : ""}>
          <div className="grid grid-cols-1 gap-8 pt-8 md:grid-cols-12 md:gap-(--g)">
            <div className="mx-auto w-full max-w-[340px] border border-hairline p-2 md:col-span-5 md:mx-0 lg:col-span-4">
              <HeroVideo
                src={work.motion.src}
                poster={work.motion.poster}
                className="aspect-[9/16]"
                label={work.motion.alt}
              />
            </div>
            <div className="flex flex-col justify-center md:col-span-7 lg:col-span-6 lg:col-start-6">
              <span className="mono text-muted">{work.motion.label}</span>
              <h3 className="mt-2 text-[clamp(26px,2.6vw,34px)] leading-tight tracking-[-0.01em]">{work.motion.heading}</h3>
              <p className="mt-4 max-w-[44ch] text-muted">{work.motion.note}</p>
              <dl className="m-0 mt-8 grid max-w-[44ch] grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t border-hairline pt-5">
                {work.motion.facts.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="mono text-muted">{k}</dt>
                    <dd className="m-0">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* One live 3D product */}
        <div id="product-3d" data-reveal className="mt-16 lg:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
            <div>
              <span className="mono text-muted">{work.product3d.label}</span>
              <h3 className="mt-2 text-[clamp(26px,2.6vw,34px)] leading-tight tracking-[-0.01em]">{work.product3d.heading}</h3>
            </div>
            <p className="max-w-[44ch] text-muted">{work.product3d.note}</p>
          </div>
          <div className="mt-6 border border-hairline p-2">
            <Product3D model={work.product3d.model} poster={work.product3d.poster} alt={work.product3d.alt} labels={work.product3d.showLabels} />
          </div>
        </div>

        {work.showCases && (
          <>
        {/* Other projects: plain rows, clearly not links */}
        {otherProjects.length > 0 && (
          <div data-reveal className="mt-16 lg:mt-24">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-4">
              <h3 className="text-xl">{work.moreLabel}</h3>
              <span className="mono text-muted">{work.moreNote}</span>
            </div>
            <ul className="m-0 list-none p-0">
              {otherProjects.map((p) => (
                <li
                  key={p.name}
                  className="grid gap-1 border-b border-hairline py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)] sm:items-baseline sm:gap-6"
                >
                  <span className="text-xl font-medium tracking-[-0.01em]">{p.name}</span>
                  <span className="mono text-muted">{p.tag}</span>
                  <span className="text-muted">{p.summary}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
          </>
        )}
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { casePages } from "@/content/cases";
import { work, type CaseStudy } from "@/content/site";

// Projects without their own page yet: listed as plain (non-clickable) rows
const otherProjects = (work.cases as CaseStudy[]).filter((c) => !c.showcase);

export function Work() {
  return (
    <section id="work" aria-labelledby="h-work" className="on-light bg-white text-obsidian">
      <div className="wrap py-[clamp(72px,9vw,128px)]">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mono text-ink-soft">{work.label}</span>
            <h2 id="h-work" className="mt-4 max-w-[16ch] text-[clamp(36px,4.6vw,64px)] leading-[1.02] tracking-[-0.02em]">
              {work.heading}
            </h2>
          </div>
          <p className="max-w-[40ch] text-ink-soft">{work.intro}</p>
        </div>

        {/* Case studies: the whole card is one link */}
        <ul className="m-0 mt-12 grid list-none gap-5 p-0 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {casePages.map((item, i) => (
            <li key={item.showcase.id} data-reveal style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
              <Link
                href={`/work/${item.showcase.id}`}
                className="group flex h-full flex-col rounded-2xl bg-mist p-2 text-obsidian no-underline transition-shadow duration-250 hover:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-paper">
                  <Image
                    src={item.showcase.hero.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-4 pt-6 sm:px-6">
                  <span className="mono text-ink-soft">{item.tag}</span>
                  <h3 className="mt-2 text-[clamp(26px,2.6vw,34px)] leading-tight tracking-[-0.01em]">{item.name}</h3>
                  <p className="mt-2 max-w-[44ch] text-ink-soft">{item.summary}</p>
                </div>
                <div className="mx-4 mt-6 flex items-center justify-between border-t border-paper-2 py-4 sm:mx-6">
                  <span className="font-medium">View case study</span>
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-full bg-obsidian text-off-white transition-[transform,background-color] duration-250 group-hover:translate-x-1 group-hover:bg-accent group-hover:text-white"
                  >
                    →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {/* Other projects: plain rows, clearly not links */}
        {otherProjects.length > 0 && (
          <div data-reveal className="mt-16 lg:mt-24">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-paper-2 pb-4">
              <h3 className="text-xl">{work.moreLabel}</h3>
              <span className="mono text-ink-soft">{work.moreNote}</span>
            </div>
            <ul className="m-0 list-none p-0">
              {otherProjects.map((p) => (
                <li
                  key={p.name}
                  className="grid gap-1 border-b border-paper-2 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)] sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-xl font-medium">{p.name}</span>
                  <span className="mono text-ink-soft">{p.tag}</span>
                  <span className="text-ink-soft">{p.summary}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

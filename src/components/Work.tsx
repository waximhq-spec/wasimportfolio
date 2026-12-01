"use client";

import Image from "next/image";
import { useRef, type KeyboardEvent } from "react";
import { work, type CaseStudy, type CaseTone } from "@/content/site";
import { ElyntLogo } from "./ElyntLogo";
import { ChevronLeft, ChevronRight } from "./icons";

const tones: Record<CaseTone, { card: string; cut: string }> = {
  dark: { card: "border border-line bg-obsidian text-off-white", cut: "bg-off-white/5" },
  light: { card: "bg-paper text-obsidian", cut: "bg-obsidian/5" },
  graphite: { card: "bg-graphite text-off-white", cut: "bg-off-white/5" },
};

function CaseCard({ item }: { item: CaseStudy }) {
  const tone = tones[item.tone];
  return (
    <article
      className={`lift group relative isolate flex aspect-[3/4] w-[clamp(240px,24vw,300px)] shrink-0 snap-start flex-col justify-between rounded-sm p-5 transition-[translate] duration-250 hover:-translate-y-1.5 ${tone.card}`}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-sm">
        <span
          className={`absolute inset-y-0 -right-[30%] w-[60%] skew-brand transition-[translate] duration-500 group-hover:-translate-x-[12%] ${tone.cut}`}
        />
      </span>
      <div>
        <span className="mono opacity-75">{item.tag}</span>
        {item.elyntLogo && <ElyntLogo className="mt-4" />}
        {item.image && (
          <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xs">
            <Image src={item.image.src} alt={item.image.alt} fill sizes="300px" className="object-cover" />
          </div>
        )}
      </div>
      <div>
        <h3 className="text-2xl leading-[1.1]">
          {item.showcase ? (
            <a
              href={`#${item.showcase.id}`}
              className="no-underline after:absolute after:inset-0 after:rounded-sm after:content-['']"
            >
              {item.name}
            </a>
          ) : (
            item.name
          )}
        </h3>
        <p className="mt-2 leading-[1.45] opacity-80">{item.summary}</p>
        {item.showcase && (
          <span className="mono mt-2 block opacity-75" aria-hidden="true">
            View case study ↓
          </span>
        )}
        {!item.elyntLogo && !item.image && <span className="mono mt-2 block opacity-70">Image coming</span>}
      </div>
    </article>
  );
}

export function Work() {
  const rowRef = useRef<HTMLDivElement>(null);

  const step = (dir: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.querySelector("article");
    if (!row || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
    }
  };

  const ctrl =
    "grid size-11 cursor-pointer place-items-center rounded-sm border border-line bg-transparent text-off-white transition-colors hover:border-off-white";

  return (
    <section id="work" aria-labelledby="h-work" className="py-[clamp(64px,8vw,120px)]">
      <div className="wrap">
        <div
          data-reveal
          className="grid grid-cols-1 gap-8 rounded-md border border-line p-5 sm:p-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
        >
          <div className="flex flex-col justify-between gap-6">
            <div>
              <span className="mono text-muted">{work.label}</span>
              <h2 id="h-work" className="mt-4 text-[clamp(32px,3.4vw,48px)] leading-[1.02] tracking-[-0.02em]">
                {work.heading}
              </h2>
            </div>
            <p className="max-w-[36ch] text-muted">{work.intro}</p>
            <div className="flex gap-2">
              <button type="button" className={ctrl} aria-label="Previous project" onClick={() => step(-1)}>
                <ChevronLeft className="size-4" />
              </button>
              <button type="button" className={ctrl} aria-label="Next project" onClick={() => step(1)}>
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
          <div
            ref={rowRef}
            role="region"
            tabIndex={0}
            aria-label="Projects, scroll sideways"
            onKeyDown={onKeyDown}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pt-2 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {work.cases.map((item) => (
              <CaseCard key={item.name} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

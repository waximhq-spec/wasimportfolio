import Image from "next/image";
import type { CSSProperties } from "react";
import { work, type CaseStudy, type Showcase } from "@/content/site";

type WithShowcase = CaseStudy & { showcase: Showcase };

const allCases: CaseStudy[] = work.cases;
const cases = allCases.filter((c): c is WithShowcase => Boolean(c.showcase));

function CaseStudySection({ item, index }: { item: WithShowcase; index: number }) {
  const { showcase } = item;
  const headingId = `h-${showcase.id}`;

  return (
    <section id={showcase.id} aria-labelledby={headingId} className="scroll-mt-6 border-t border-line">
      <div className="wrap py-[clamp(64px,8vw,120px)]">
        <div data-reveal className="mb-10 grid grid-cols-1 items-end gap-(--g) lg:mb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="mono text-muted">
              Case study {String(index + 1).padStart(2, "0")} · {item.tag}
            </span>
            <h2 id={headingId} className="mt-4 text-[clamp(32px,3.4vw,48px)] leading-[1.05] tracking-[-0.02em]">
              {item.name}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-muted">{showcase.intro}</p>
            <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0" aria-label="Deliverables">
              {showcase.deliverables.map((d) => (
                <li key={d} className="rounded-sm border border-line px-3 py-1.5 text-sm text-off-white">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4 sm:gap-4">
          {showcase.gallery.map((img, i) => (
            <li key={img.src} data-reveal style={{ "--d": `${(i % 4) * 0.06}s` } as CSSProperties}>
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1440px) 320px, (min-width: 640px) 25vw, 50vw"
                className="block h-auto w-full rounded-sm bg-graphite"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CaseStudies() {
  return (
    <>
      {cases.map((item, i) => (
        <CaseStudySection key={item.showcase.id} item={item} index={i} />
      ))}
    </>
  );
}

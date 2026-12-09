import type { CSSProperties } from "react";
import { process } from "@/content/site";

export function Process() {
  return (
    <section id="process" aria-labelledby="h-how" className="on-light bg-surface text-ink">
      <div className="wrap py-[clamp(64px,8vw,120px)]">
        <div data-reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mono text-accent">{process.label}</span>
            <h2 id="h-how" className="mt-4 text-[clamp(32px,3.4vw,48px)] leading-[1.05] tracking-[-0.02em]">
              {process.heading}
            </h2>
          </div>
          <p className="max-w-[40ch] text-muted">{process.intro}</p>
        </div>

        <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s, i) => (
            <li key={s.name} data-reveal style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
              <div className="lift flex h-full flex-col gap-3 rounded-2xl bg-white p-6 transition-[translate] duration-250 hover:-translate-y-1 sm:min-h-[220px]">
                <span className="mono text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-auto text-[22px]">{s.name}</h3>
                <p className="text-muted">{s.summary}</p>
              </div>
            </li>
          ))}
        </ol>

        <ul data-reveal className="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3">
          {process.terms.map((t) => (
            <li
              key={t.title}
              className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-white px-6 py-5 text-ink"
            >
              <b className="text-xl leading-tight font-bold tracking-[-0.02em]">{t.title}</b>
              <span className="text-right text-sm text-muted">{t.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

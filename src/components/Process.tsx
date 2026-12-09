import type { CSSProperties } from "react";
import { process } from "@/content/site";

export function Process() {
  return (
    <section id="process" aria-labelledby="h-how" className="on-dark bg-black text-ink-dark">
      <div className="wrap grid grid-cols-1 gap-(--g) py-[clamp(96px,12vw,176px)] lg:grid-cols-12">
        <div data-reveal className="lg:col-span-4">
          <span className="mono text-muted-dark">{process.label}</span>
          <h2 id="h-how" className="mt-4 text-[clamp(32px,3.4vw,48px)] leading-[1.05]">
            {process.heading}
          </h2>
          {process.intro && <p className="mt-5 max-w-[34ch] text-muted-dark">{process.intro}</p>}
        </div>

        <ol className="m-0 list-none p-0 lg:col-span-7 lg:col-start-6">
          {process.steps.map((s, i) => (
            <li
              key={s.name}
              data-reveal
              style={{ "--d": `${i * 0.08}s` } as CSSProperties}
              className="border-t border-hairline-dark last:border-b"
            >
              <div className="grid grid-cols-[40px_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2 py-8 sm:py-9 sm:grid-cols-[56px_minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-6">
                <span className="mono text-muted-dark">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl">{s.name}</h3>
                <p className="col-start-2 text-muted-dark sm:col-start-auto">{s.summary}</p>
              </div>
            </li>
          ))}
        </ol>

        {process.terms.length > 0 && (
        <ul
          data-reveal
          className="m-0 mt-6 grid list-none grid-cols-1 gap-0 p-0 sm:grid-cols-3 lg:col-span-7 lg:col-start-6"
        >
          {process.terms.map((t) => (
            <li key={t.title} className="flex flex-col gap-1 border-l border-hairline-dark py-2 pl-4 first:border-l-0 first:pl-0 max-sm:border-l-0 max-sm:pl-0">
              <b className="text-lg leading-tight font-medium">{t.title}</b>
              <span className="text-sm text-muted-dark">{t.note}</span>
            </li>
          ))}
        </ul>
        )}
      </div>
    </section>
  );
}

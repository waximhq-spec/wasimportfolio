import type { CSSProperties } from "react";
import { services } from "@/content/site";

export function Services() {
  return (
    <section id="services" aria-labelledby="h-svc" className="on-light bg-paper text-ink">
      <div className="wrap grid grid-cols-1 gap-(--g) py-[clamp(96px,12vw,176px)] lg:grid-cols-12">
        <div data-reveal className="lg:col-span-4">
          <span className="mono text-muted">{services.label}</span>
          <h2 id="h-svc" className="mt-4 text-[clamp(32px,3.4vw,48px)] leading-[1.05] tracking-[-0.02em]">
            {services.heading}
          </h2>
          <p className="mt-5 max-w-[34ch] text-muted">{services.intro}</p>
        </div>

        <ol className="m-0 list-none p-0 lg:col-span-7 lg:col-start-6">
          {services.items.map((s, i) => (
            <li
              key={s.name}
              data-reveal
              style={{ "--d": `${i * 0.08}s` } as CSSProperties}
              className="border-t border-hairline last:border-b"
            >
              <div className="group grid grid-cols-[40px_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2 py-8 sm:py-9 transition-[padding] duration-250 hover:pl-3 sm:grid-cols-[56px_minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-6">
                <span className="mono text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl transition-colors duration-250 group-hover:text-black">{s.name}</h3>
                <p className="col-start-2 text-muted sm:col-start-auto">{s.summary}</p>
              </div>
            </li>
          ))}
        </ol>

        {services.addOns.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-muted lg:col-span-7 lg:col-start-6">
          <span className="mono">Also</span>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {services.addOns.map((a) => (
              <li key={a} className="rounded-sm border border-hairline px-3 py-1.5 text-sm text-ink">
                {a}
              </li>
            ))}
          </ul>
        </div>
        )}
      </div>
    </section>
  );
}

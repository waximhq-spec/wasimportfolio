import type { CSSProperties } from "react";
import { tools } from "@/content/site";
import { ToolIcon } from "./icons";

export function Tools() {
  return (
    <section id="tools" aria-labelledby="h-tools" className="border-b border-line bg-obsidian text-off-white">
      <div className="wrap py-12 sm:py-16">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mono text-muted">{tools.label}</span>
            <h2 id="h-tools" className="mt-3 text-[clamp(24px,2.5vw,34px)] leading-[1.1] tracking-[-0.02em]">
              {tools.heading}
            </h2>
          </div>
          <span className="mono text-muted">{tools.note}</span>
        </div>

        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-6">
          {tools.items.map((tool, i) => (
            <li key={tool.id} data-reveal style={{ "--d": `${i * 0.05}s` } as CSSProperties}>
              <div className="lift flex h-full flex-col justify-between gap-5 rounded-sm border border-line bg-graphite/60 p-4 transition-[border-color,background-color,translate] duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-raised">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-10 place-items-center rounded-xs bg-obsidian text-off-white ring-1 ring-line">
                    <ToolIcon id={tool.id} className="size-6" />
                  </span>
                  <span className="mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <h3 className="font-display text-base leading-tight font-medium text-off-white">{tool.name}</h3>
                  <p className="mt-1 text-xs leading-snug text-muted">{tool.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

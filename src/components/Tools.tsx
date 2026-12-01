import { tools } from "@/content/site";
import { ToolIcon } from "./icons";

export function Tools() {
  return (
    <section id="tools" aria-labelledby="h-tools" className="border-b border-line bg-obsidian text-off-white">
      <div className="wrap flex flex-col gap-3 py-4 sm:gap-5 sm:py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div data-reveal className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="mono text-muted sm:hidden">{tools.labelMobile}</span>
          <span className="mono hidden text-muted sm:inline">{tools.labelDesktop}</span>
          <h2 id="h-tools" className="hidden text-lg leading-tight font-medium tracking-[-0.01em] text-off-white sm:inline">
            {tools.heading}
          </h2>
        </div>

        <ul
          data-reveal
          className="m-0 grid list-none grid-cols-4 gap-x-2 gap-y-2 p-0 sm:gap-x-6 lg:flex lg:items-center lg:gap-10"
        >
          {tools.items.map((tool) => (
            <li
              key={tool.id}
              className="group flex flex-col items-center text-center lg:flex-row lg:items-center lg:gap-2.5 lg:text-left"
            >
              <span
                title={tool.name}
                className="text-off-white/90 transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:text-white lg:group-hover:translate-y-0"
              >
                <ToolIcon id={tool.id} className="size-6 sm:size-7" />
              </span>
              <span className="mt-1 max-w-full truncate text-[10px] leading-tight text-muted transition-colors duration-200 group-hover:text-off-white sm:hidden">
                {tool.short}
              </span>
              <span className="mt-1.5 hidden text-xs leading-tight text-muted transition-colors duration-200 group-hover:text-off-white sm:block lg:mt-0 lg:text-sm">
                {tool.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

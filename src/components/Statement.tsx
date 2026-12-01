import { statement, strip } from "@/content/site";

/** Splits text into word spans so the scroll effect can light them up one by one. */
function Words({ text }: { text: string }) {
  return text.split(/(\s+)/).map((part, i) =>
    /^\s*$/.test(part) ? (
      part
    ) : (
      <span key={i} className="w">
        {part}
      </span>
    ),
  );
}

export function Strip() {
  return (
    <div className="border-y border-line">
      <div className="wrap mono flex min-h-16 items-center justify-between gap-4 text-muted">
        <span>{strip.left}</span>
        <a href="#statement" className="group flex min-h-11 items-center gap-2.5 text-off-white no-underline">
          Scroll down
          <i
            aria-hidden="true"
            className="grid size-5 place-items-center rounded-full bg-off-white text-xs not-italic text-obsidian transition-[translate] duration-250 group-hover:translate-y-[3px]"
          >
            ↓
          </i>
        </a>
        <span className="max-sm:hidden">{strip.right}</span>
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <section
      id="statement"
      aria-label="Approach"
      className="statement pt-[clamp(96px,14vw,200px)] pb-[clamp(64px,8vw,120px)] text-center"
    >
      <div className="wrap">
        <h2
          data-words
          className="mx-auto max-w-[24ch] text-[clamp(28px,3.6vw,52px)] leading-[1.18] tracking-[-0.01em]"
        >
          <Words text={statement.lead} /> <Words text={statement.rest} />
        </h2>
        <p data-reveal className="mx-auto mt-14 max-w-[40ch]">
          {statement.body} <span className="text-muted">{statement.bodyMuted}</span>
        </p>
      </div>
    </section>
  );
}

import { statement, strip } from "@/content/site";

/** Splits text into word spans so the scroll effect can light them up one by one. */
function Words({ text, highlight = [] }: { text: string; highlight?: readonly string[] }) {
  return text.split(/(\s+)/).map((part, i) =>
    /^\s*$/.test(part) ? (
      part
    ) : (
      <span key={i} className={highlight.includes(part.replace(/[.,]/g, "")) ? "w hl" : "w"}>
        {part}
      </span>
    ),
  );
}

export function Strip() {
  return (
    <div className="border-y border-hairline">
      <div className="wrap mono flex min-h-16 items-center justify-between gap-4 text-muted">
        <span>{strip.left}</span>
        <a href="#tools" className="group flex min-h-11 items-center gap-2.5 text-ink no-underline">
          Scroll down
          <i
            aria-hidden="true"
            className="grid size-5 place-items-center rounded-full bg-ink text-xs not-italic text-white transition-[translate] duration-250 group-hover:translate-y-[3px]"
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
      className="statement pt-[clamp(72px,10vw,140px)] pb-[clamp(64px,8vw,120px)] text-center"
    >
      <div className="wrap">
        <h2
          data-words
          className="mx-auto max-w-[24ch] text-[clamp(28px,3.6vw,52px)] leading-[1.12] tracking-[-0.03em]"
        >
          <Words text={statement.lead} highlight={statement.highlight} /> <Words text={statement.rest} />
        </h2>
        <p data-reveal className="mx-auto mt-14 max-w-[40ch]">
          {statement.body} <span className="text-muted">{statement.bodyMuted}</span>
        </p>
      </div>
    </section>
  );
}

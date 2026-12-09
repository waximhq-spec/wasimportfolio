import type { CSSProperties, ReactNode } from "react";
import { story } from "@/content/site";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/**
 * One story section, laid out like a v3 carousel slide, in code (no images):
 * W mark top left, stacked capital label top right, content, then a numbered footer
 * (number, 64 x 2 rule) with a typed arrow on the right.
 */
function Slide({
  id,
  number,
  label,
  dark,
  labelledBy,
  backdrop,
  children,
}: {
  id: string;
  number: string;
  label: readonly string[];
  dark?: boolean;
  labelledBy: string;
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  const muted = dark ? "text-muted-dark" : "text-muted";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative overflow-hidden ${dark ? "on-dark bg-black text-ink-dark" : "on-light bg-paper text-ink"}`}
    >
      {backdrop}
      <div className="wrap relative flex min-h-[min(100svh,960px)] flex-col py-[clamp(40px,6vw,88px)]">
        <div className="flex items-start justify-between gap-6">
          <span aria-hidden="true" className="text-[clamp(28px,3vw,40px)] leading-none font-medium tracking-[-0.04em]">
            W
          </span>
          <span className="mono text-right text-[13px] leading-[1.35]">
            {label.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center py-[clamp(48px,8vw,112px)]">{children}</div>

        <div className={`flex items-center justify-between gap-6 ${muted}`}>
          <span className="flex items-center gap-5">
            <span className="text-[15px] font-medium tracking-[0.04em] tabular-nums">{number}</span>
            <span aria-hidden="true" className="block h-0.5 w-16 bg-current" />
          </span>
          <span aria-hidden="true" className="mono">
            Scroll ↓
          </span>
        </div>
      </div>
    </section>
  );
}

const display = "text-[clamp(52px,7.6vw,112px)] leading-none";

/** 02 · "I'm Wasim." Dark, headline anchored low, a numbered index of what I do on the right,
 * and a ghost W cropped at the right edge behind it. */
export function Hello() {
  const h = story.hello;
  return (
    <Slide
      id="about"
      number="02"
      label={h.label}
      dark
      labelledBy="h-hello"
      backdrop={
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-0 hidden translate-x-[22%] -translate-y-1/2 text-[clamp(360px,62vw,980px)] leading-[0.8] font-medium tracking-[-0.06em] text-[#161617] select-none sm:block"
        >
          W
        </span>
      }
    >
      <div className="mt-auto grid grid-cols-1 gap-x-(--g) gap-y-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id="h-hello" data-reveal className={display}>
            {h.heading}
          </h2>
          <p data-reveal style={delay(".08s")} className="mt-8 max-w-[38ch] text-[clamp(18px,1.8vw,26px)] leading-[1.4] text-muted-dark">
            {h.body[0]}
            <br />
            {h.body[1]}
          </p>
        </div>
        <ol aria-label="What I do" className="m-0 list-none p-0 lg:col-span-4 lg:col-start-9">
          {h.index.map((item, i) => (
            <li
              key={item}
              data-reveal
              style={delay(`${0.12 + i * 0.06}s`)}
              className="border-t border-hairline-dark last:border-b"
            >
              <div className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline py-[clamp(14px,1.6vw,22px)]">
                <span className="text-[15px] font-medium tracking-[0.04em] text-muted-dark tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[clamp(20px,1.9vw,28px)] leading-tight tracking-[-0.015em]">{item}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Slide>
  );
}

/** 03 · "It Started In The Edit." Light, headline then a numbered hairline list. */
export function Edit() {
  const e = story.edit;
  return (
    <Slide id="started" number="03" label={e.label} labelledBy="h-edit">
      <div className="grid grid-cols-1 gap-x-(--g) gap-y-12 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-6">
          <h2 id="h-edit" className={display}>
            It Started
            <br />
            In The Edit.
          </h2>
          <p className="mt-8 max-w-[34ch] text-[clamp(18px,1.8vw,26px)] leading-[1.4] text-muted">{e.intro}</p>
        </div>
        <ol className="m-0 list-none p-0 lg:col-span-5 lg:col-start-8 lg:self-end">
          {e.points.map((p, i) => (
            <li key={p.title} data-reveal style={delay(`${i * 0.08}s`)} className="border-t border-hairline last:border-b">
              <div className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline py-7">
                <span className="text-[15px] font-medium tracking-[0.04em] text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[clamp(24px,2.4vw,34px)] leading-tight tracking-[-0.015em]">{p.title}</h3>
                  <p className="mt-1 text-muted">{p.note}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Slide>
  );
}

/** 04 · "Great Videos. Forgettable Brands." Dark, three stacked lines, the last two fade to muted. */
export function Shift() {
  const s = story.shift;
  return (
    <Slide id="shift" number="04" label={s.label} dark labelledBy="h-shift">
      <div className="mt-auto grid grid-cols-1 gap-x-(--g) gap-y-8 lg:grid-cols-12 lg:items-end">
        <h2 id="h-shift" data-reveal className={`${display} lg:col-span-8`}>
          <span className="block">{s.heading[0]}</span>
          <span className="block text-muted-dark">{s.heading[1]}</span>
          <span className="block text-muted-dark">{s.heading[2]}</span>
        </h2>
        <p data-reveal style={delay(".08s")} className="max-w-[36ch] text-[clamp(18px,1.8vw,26px)] leading-[1.4] text-muted-dark lg:col-span-4">
          {s.body}
        </p>
      </div>
    </Slide>
  );
}

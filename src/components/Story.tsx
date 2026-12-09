import Image from "next/image";
import type { CSSProperties } from "react";
import { story } from "@/content/site";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/** "Hello. I'm Wasim." Dark, with the lens still life. */
export function Hello() {
  const h = story.hello;
  return (
    <section id="about" aria-labelledby="h-hello" className="on-dark bg-black text-ink-dark">
      <div className="wrap grid grid-cols-1 items-end gap-(--g) gap-y-10 py-[clamp(72px,9vw,128px)] lg:grid-cols-12">
        <figure data-reveal className="m-0 lg:col-span-7">
          <Image src={h.image.src} alt={h.image.alt} width={h.image.width} height={h.image.height} sizes="(min-width: 1024px) 58vw, 100vw" className="block h-auto w-full" />
        </figure>
        <div data-reveal style={delay(".1s")} className="lg:col-span-4 lg:col-start-9">
          <span className="mono text-muted-dark">{h.label}</span>
          <h2 id="h-hello" className="mt-4 text-[clamp(48px,6vw,92px)] leading-none">
            {h.heading}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-dark">
            {h.body[0]}
            <br />
            {h.body[1]}
          </p>
        </div>
      </div>
    </section>
  );
}

/** "It Started In The Edit." Dark, typographic, three numbered rows. */
export function Edit() {
  const e = story.edit;
  return (
    <section id="started" aria-labelledby="h-edit" className="on-dark bg-black text-ink-dark">
      <div className="wrap grid grid-cols-1 gap-(--g) py-[clamp(72px,9vw,128px)] lg:grid-cols-12">
        <div data-reveal className="lg:col-span-5">
          <span className="mono text-muted-dark">{e.label}</span>
          <h2 id="h-edit" className="mt-4 text-[clamp(40px,5vw,72px)] leading-none">
            {e.heading}
          </h2>
          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-muted-dark">{e.intro}</p>
        </div>
        <ol className="m-0 list-none p-0 lg:col-span-6 lg:col-start-7 lg:self-end">
          {e.points.map((p, i) => (
            <li key={p.title} data-reveal style={delay(`${i * 0.08}s`)} className="border-t border-hairline-dark last:border-b">
              <div className="grid grid-cols-[48px_minmax(0,1fr)] items-baseline gap-x-3 py-7">
                <span className="mono text-muted-dark">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl">{p.title}</h3>
                  <p className="mt-1 text-muted-dark">{p.note}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** "Great Videos. Forgettable Brands." Light, with the film and marble still life. */
export function Shift() {
  const s = story.shift;
  return (
    <section id="shift" aria-labelledby="h-shift" className="on-light bg-paper text-ink">
      <div className="wrap grid grid-cols-1 items-center gap-(--g) gap-y-10 py-[clamp(72px,9vw,128px)] lg:grid-cols-12">
        <div data-reveal className="lg:col-span-5">
          <span className="mono text-muted">{s.label}</span>
          <h2 id="h-shift" className="mt-4 text-[clamp(40px,5vw,72px)] leading-none">
            {s.heading[0]}
            <br />
            <span className="text-muted">{s.heading[1]}</span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-muted">{s.body}</p>
        </div>
        <figure data-reveal style={delay(".1s")} className="m-0 lg:col-span-7">
          <Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} sizes="(min-width: 1024px) 58vw, 100vw" className="block h-auto w-full" />
        </figure>
      </div>
    </section>
  );
}

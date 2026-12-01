import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { nextCase, type CaseWithPage } from "@/content/cases";
import type { GallerySection } from "@/content/site";
import { site } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { SiteNav } from "./SiteNav";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;
const shadow = "shadow-[0_24px_48px_-24px_rgba(0,0,0,0.35)]";

function Gallery({ section }: { section: GallerySection }) {
  if (section.kind === "trio") {
    return (
      <figure data-reveal className="m-0 mt-6 rounded-2xl bg-mist px-0 py-8 sm:mt-8 sm:p-10 lg:p-14">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {section.images.map((img) =>
            img.href ? (
              <a
                key={img.src}
                href={img.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block aspect-[4/5] w-[72%] shrink-0 snap-center overflow-hidden rounded-xl bg-paper sm:w-full ${shadow}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-obsidian/85 text-off-white backdrop-blur-xs transition-[transform,background-color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-accent group-hover:text-white"
                >
                  <ArrowUpRight className="size-3.5" />
                </span>
                <span className="sr-only"> (opens in Google Drive)</span>
              </a>
            ) : (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1200px) 340px, (min-width: 640px) 30vw, 72vw"
                className={`h-auto w-[72%] shrink-0 snap-center rounded-xl sm:w-full ${shadow}`}
              />
            ),
          )}
        </div>
        {section.caption && (
          <figcaption className="mt-6 px-6 text-center text-sm text-ink-soft sm:mt-8 sm:px-0">{section.caption}</figcaption>
        )}
      </figure>
    );
  }
  return (
    <figure data-reveal className="m-0 mt-6 sm:mt-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        {section.images.map((img) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(min-width: 1200px) 588px, 50vw"
            className="h-auto w-full rounded-2xl bg-mist"
          />
        ))}
      </div>
      {section.caption && <figcaption className="mt-4 text-center text-sm text-ink-soft">{section.caption}</figcaption>}
    </figure>
  );
}

export function CaseStudyPage({ item }: { item: CaseWithPage }) {
  const s = item.showcase;
  const next = nextCase(s.id);
  const facts = [
    { label: "Client", value: item.name },
    { label: "Services", value: s.services.join(", ") },
    { label: "Year", value: String(s.year) },
    { label: "Location", value: s.location },
  ];

  return (
    <div className="on-light min-h-svh bg-white text-obsidian">
      <SiteNav current="Work" />

      <main className="mx-auto w-full max-w-[1200px] px-(--m) pt-24 sm:pt-32">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <Link
            href="/#work"
            className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm text-ink-soft no-underline transition-colors hover:text-obsidian"
          >
            <span aria-hidden="true">←</span> All work
          </Link>
          <span className="mono text-ink-soft">
            Case study · {s.location}
          </span>
        </div>

        <h1 data-reveal className="mt-6 text-[clamp(44px,7vw,96px)] leading-[0.95] tracking-[-0.03em] sm:mt-10">
          {item.name}
        </h1>
        <p
          data-reveal
          style={delay(".08s")}
          className="mt-5 max-w-[30ch] font-display text-[clamp(20px,2.4vw,30px)] leading-[1.25] text-ink-soft"
        >
          {s.headline}
        </p>

        <section data-reveal aria-labelledby="h-challenge" className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-12 lg:gap-6">
          <h2 id="h-challenge" className="text-lg lg:col-span-3">
            The challenge
          </h2>
          <p className="max-w-[62ch] text-lg leading-relaxed text-ink-soft lg:col-span-8 lg:col-start-5">{s.challenge}</p>
        </section>

        <dl
          data-reveal
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 rounded-2xl bg-mist p-6 sm:mt-16 sm:grid-cols-4 sm:p-8"
        >
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="mono text-ink-soft">{f.label}</dt>
              <dd className="m-0 mt-2 font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        <figure data-reveal className="m-0 mt-4 overflow-hidden rounded-2xl sm:mt-6">
          <Image
            src={s.hero.src}
            alt={s.hero.alt}
            width={s.hero.width}
            height={s.hero.height}
            preload
            sizes="(min-width: 1200px) 1200px, 100vw"
            className="block h-auto w-full"
          />
        </figure>

        <div className="mt-16 grid gap-10 sm:mt-24 sm:grid-cols-2 sm:gap-16">
          <section data-reveal aria-labelledby="h-approach">
            <h2 id="h-approach" className="text-2xl">
              What I did
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{s.approach}</p>
          </section>
          <section data-reveal style={delay(".08s")} aria-labelledby="h-result">
            <h2 id="h-result" className="text-2xl">
              The result
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{s.result}</p>
          </section>
        </div>

        <div className="mt-16 sm:mt-24">
          {s.sections.map((section, i) => (
            <Gallery key={i} section={section} />
          ))}
        </div>

        <section
          data-reveal
          aria-labelledby="h-deliverables"
          className="mt-16 grid gap-4 border-t border-paper-2 pt-10 sm:mt-24 lg:grid-cols-12 lg:gap-6"
        >
          <h2 id="h-deliverables" className="text-lg lg:col-span-3">
            Deliverables
          </h2>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 lg:col-span-8 lg:col-start-5">
            {s.deliverables.map((d) => (
              <li key={d} className="rounded-full border border-paper-2 px-4 py-2 text-sm">
                {d}
              </li>
            ))}
          </ul>
        </section>

        <section
          data-reveal
          aria-labelledby="h-cta"
          className="on-dark mt-16 rounded-2xl bg-obsidian px-6 py-14 text-center text-off-white sm:mt-24 sm:px-14 sm:py-20"
        >
          <span className="mono text-muted">Start a project</span>
          <h2 id="h-cta" className="mx-auto mt-4 max-w-[18ch] text-[clamp(32px,4.4vw,56px)] leading-[1.05] tracking-[-0.02em]">
            Want a brand that stays this consistent?
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-muted">
            Tell me where your brand stands today. I&apos;ll email you a package, a fixed price in USD and a timeline.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/#quote" className="btn btn-accent rounded-full">
              Get a quote <ArrowUpRight />
            </Link>
            <a href={`mailto:${site.email}`} className="btn rounded-full border-line text-off-white hover:border-off-white">
              Email me
            </a>
          </div>
        </section>

        <Link
          href={`/work/${next.showcase.id}`}
          className="group mt-4 flex items-center justify-between gap-6 rounded-2xl border border-paper-2 p-6 no-underline transition-colors hover:bg-mist sm:mt-6 sm:p-8"
        >
          <span>
            <span className="mono block text-ink-soft">Next case study</span>
            <span className="mt-2 block font-display text-[clamp(24px,3vw,36px)] leading-tight font-medium">
              {next.name}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-obsidian text-off-white transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </main>

      <footer className="mx-auto mt-16 w-full max-w-[1200px] px-(--m)">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-paper-2 py-8 text-sm text-ink-soft">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <a href={`mailto:${site.email}`} className="text-ink-soft hover:text-obsidian">
            {site.email}
          </a>
        </div>
      </footer>
    </div>
  );
}

import type { CSSProperties } from "react";
import { contact, footer, site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";

const profiles = [
  { label: "Instagram", note: site.handle, href: site.instagram },
  { label: "LinkedIn", note: "Profile", href: site.linkedin },
  { label: "X", note: site.handle, href: site.x },
  { label: "Behance", note: "Portfolio", href: site.behance },
  { label: "Upwork", note: "Profile", href: site.upwork },
];

const row =
  "flex min-h-16 items-center justify-between gap-3 border-b border-hairline-dark text-[17px] no-underline transition-colors";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="h-c" className="on-dark bg-black text-ink-dark">
      <div className="wrap grid grid-cols-1 items-end gap-(--g) py-[clamp(80px,10vw,160px)] lg:grid-cols-12">
        <div data-reveal className="lg:col-span-7">
          <span className="mono text-muted-dark">{contact.label}</span>
          <h2 id="h-c" className="mt-5 text-[clamp(48px,7vw,104px)] leading-[0.92] tracking-[-0.03em]">
            {contact.heading} <span className="text-muted-dark">{contact.headingMuted}</span>
          </h2>
          <p className="mt-7 max-w-[44ch] text-muted-dark">{contact.intro}</p>
          <a href={contact.cta.href} className="btn btn-light mt-9 w-full justify-center sm:w-auto">
            {contact.cta.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div data-reveal style={{ "--d": ".15s" } as CSSProperties} className="lg:col-span-4 lg:col-start-9">
          <div className={row}>
            <a href={`mailto:${site.email}`} className="block min-w-0 truncate leading-11 text-ink-dark no-underline hover:underline">
              {site.email}
            </a>
            <span className="flex shrink-0 items-center gap-3">
              <CopyEmail email={site.email} />
            </span>
          </div>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={`${row} hover:border-ink-dark`}>
            {contact.dm.label}
            <small className="text-sm text-muted-dark">
              {contact.dm.note} ↗<span className="sr-only"> (opens Instagram in a new tab)</span>
            </small>
          </a>
          {profiles.map((p) => (
            <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className={`${row} hover:border-ink-dark`}>
              {p.label}
              <small className="text-sm text-muted-dark">
                {p.note} ↗<span className="sr-only"> (opens in a new tab)</span>
              </small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-black text-ink-dark">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-hairline-dark py-6 text-sm text-muted-dark">
          <span>
            © {new Date().getFullYear()} {site.name} · {footer.left}
          </span>
          <span>{footer.right}</span>
        </div>
      </div>
    </footer>
  );
}

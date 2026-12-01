import type { CSSProperties } from "react";
import { contact, footer, site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";

// Placeholder until the real address is set in src/content/site.ts
const emailIsPlaceholder = site.email === "your@email.com";

const row =
  "flex min-h-16 items-center justify-between gap-3 border-b border-line text-[17px] no-underline transition-colors";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="h-c">
      <div className="wrap grid grid-cols-1 items-end gap-(--g) py-[clamp(80px,10vw,160px)] lg:grid-cols-12">
        <div data-reveal className="lg:col-span-7">
          <span className="mono text-muted">{contact.label}</span>
          <h2 id="h-c" className="mt-5 text-[clamp(48px,7vw,104px)] leading-[0.92] tracking-[-0.03em]">
            {contact.heading} <span className="text-muted">{contact.headingMuted}</span>
          </h2>
          <p className="mt-7 max-w-[44ch] text-muted">{contact.intro}</p>
        </div>

        <div data-reveal style={{ "--d": ".15s" } as CSSProperties} className="lg:col-span-4 lg:col-start-9">
          <div className={row}>
            <a href={`mailto:${site.email}`} className="block min-w-0 truncate leading-11 no-underline hover:underline">
              {site.email}
            </a>
            <span className="flex shrink-0 items-center gap-3">
              {emailIsPlaceholder && <small className="text-sm text-muted">Add email</small>}
              <CopyEmail email={site.email} />
            </span>
          </div>
          <a href={site.upwork} target="_blank" rel="noopener noreferrer" className={`${row} hover:border-lime`}>
            Upwork
            <small className="text-sm text-muted">
              Profile ↗<span className="sr-only"> (opens in a new tab)</span>
            </small>
          </a>
          {site.behance ? (
            <a href={site.behance} target="_blank" rel="noopener noreferrer" className={`${row} hover:border-lime`}>
              Behance
              <small className="text-sm text-muted">
                Portfolio ↗<span className="sr-only"> (opens in a new tab)</span>
              </small>
            </a>
          ) : (
            <div className={row}>
              Behance <small className="text-sm text-muted">Add link</small>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line py-6 text-sm text-muted">
          <span>
            © {new Date().getFullYear()} {site.name} · {footer.left}
          </span>
          <span>{footer.right}</span>
        </div>
      </div>
    </footer>
  );
}

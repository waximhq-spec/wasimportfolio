import type { CSSProperties } from "react";
import { contact, footer, site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";
import { IconLinks, type IconLink } from "./IconLinks";

const profiles: IconLink[] = [
  { id: "instagram", label: "Instagram", href: site.instagram },
  { id: "linkedin", label: "LinkedIn", href: site.linkedin },
  { id: "x", label: "X", href: site.x },
  { id: "behance", label: "Behance", href: site.behance },
  { id: "upwork", label: "Upwork", href: site.upwork },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="h-c" className="on-dark border-t border-hairline-dark bg-black text-ink-dark">
      <div className="wrap grid grid-cols-1 items-end gap-(--g) py-[clamp(112px,13vw,200px)] lg:grid-cols-12">
        <div data-reveal className="lg:col-span-7">
          <span className="mono text-muted-dark">{contact.label}</span>
          <h2 id="h-c" className="mt-5 text-[clamp(48px,7vw,104px)] leading-[0.92] tracking-[-0.03em]">
            {contact.heading} <span className="text-muted-dark">{contact.headingMuted}</span>
          </h2>
          <p className="mt-7 max-w-[34ch] text-lg text-muted-dark sm:text-xl">{contact.intro}</p>
          <a href={contact.cta.href} className="btn btn-light mt-9 w-full justify-center sm:w-auto">
            {contact.cta.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div data-reveal style={{ "--d": ".15s" } as CSSProperties} className="lg:col-span-4 lg:col-start-9">
          <div className="flex min-h-16 items-center justify-between gap-3 border-y border-hairline-dark text-[17px]">
            <a href={`mailto:${site.email}`} className="block min-w-0 truncate leading-11 text-ink-dark no-underline hover:underline">
              {site.email}
            </a>
            <CopyEmail email={site.email} />
          </div>
          <IconLinks links={profiles} dark className="mt-6" />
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

import { BrandIcon, MailIcon, type BrandId } from "./icons";

export type IconLink = { id: BrandId | "email"; label: string; href: string };

/**
 * A row of small square icon links (Behance, Upwork, Email, socials).
 * Each is a 44px tap target with an accessible name; the visible part is just the mark.
 */
export function IconLinks({ links, dark, className = "" }: { links: IconLink[]; dark?: boolean; className?: string }) {
  const tone = dark
    ? "border-hairline-dark text-ink-dark hover:border-ink-dark hover:bg-ink-dark hover:text-ink"
    : "border-hairline text-ink hover:border-ink hover:bg-ink hover:text-paper";
  return (
    <ul className={`m-0 flex list-none flex-wrap gap-2 p-0 ${className}`}>
      {links.map((l) => {
        const external = l.id !== "email";
        return (
          <li key={l.id}>
            <a
              href={l.href}
              aria-label={external ? `${l.label} (opens in a new tab)` : l.label}
              title={l.label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`grid size-11 max-[379px]:size-10 place-items-center border no-underline transition-colors duration-200 ${tone}`}
            >
              {l.id === "email" ? <MailIcon className="size-[19px]" /> : <BrandIcon id={l.id} className="size-[18px]" />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

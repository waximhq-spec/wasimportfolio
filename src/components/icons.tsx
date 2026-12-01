import type { ToolId } from "@/content/site";

type IconProps = { className?: string };

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true" className={className}>
      <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="2.5" y="4.75" width="19" height="14.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="m3.5 6.25 8.5 6.5 8.5-6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AdobeBadge({ code, className }: { code: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="2.25" y="2.25" width="19.5" height="19.5" rx="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="12"
        y="12.6"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontSize="10"
        fontWeight="600"
        letterSpacing="-0.02em"
        style={{ fontFamily: "var(--font-display), sans-serif" }}
      >
        {code}
      </text>
    </svg>
  );
}

function FigmaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M9 3h3v6H9a3 3 0 1 1 0-6Zm3 0h3a3 3 0 1 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 1 1 0-6Zm3 3a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM9 15h3v3a3 3 0 1 1-3-3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CanvaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M15.2 9.4a3.9 3.9 0 0 0-6.2 2.7c0 2.2 1.6 3.7 3.7 3.7 1.3 0 2.3-.5 2.9-1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ToolIcon({ id, className }: { id: ToolId; className?: string }) {
  switch (id) {
    case "figma":
      return <FigmaIcon className={className} />;
    case "illustrator":
      return <AdobeBadge code="Ai" className={className} />;
    case "photoshop":
      return <AdobeBadge code="Ps" className={className} />;
    case "indesign":
      return <AdobeBadge code="Id" className={className} />;
    case "after-effects":
      return <AdobeBadge code="Ae" className={className} />;
    case "canva":
      return <CanvaIcon className={className} />;
  }
}

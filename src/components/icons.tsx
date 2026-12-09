import type { ToolId } from "@/content/site";

type IconProps = { className?: string };

/** v3: no drawn icons. Arrows are typed characters inside labels. */
export function ArrowUpRight({ className }: IconProps) {
  return (
    <span aria-hidden="true" className={className}>
      ↗
    </span>
  );
}

export function BriefcaseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path
        d="M5.75 4.5V3.4A1.15 1.15 0 0 1 6.9 2.25h2.2a1.15 1.15 0 0 1 1.15 1.15v1.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect x="2" y="4.5" width="12" height="8.75" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.2 8.25h11.6" fill="none" stroke="currentColor" strokeWidth="1.25" />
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

function AdobeSuiteIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M14.4 3H22v18L14.4 3ZM9.6 3H2v18L9.6 3ZM12 9.6l4.8 11.4h-3.1l-1.3-3.3H9.2L12 9.6Z"
        fill="currentColor"
      />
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

function DaVinciIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.75" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="7.5" r="2.7" fill="none" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="8.1" cy="14.25" r="2.7" fill="none" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="15.9" cy="14.25" r="2.7" fill="none" stroke="currentColor" strokeWidth="1.45" />
    </svg>
  );
}

export function ToolIcon({ id, className }: { id: ToolId; className?: string }) {
  switch (id) {
    case "adobe":
      return <AdobeSuiteIcon className={className} />;
    case "figma":
      return <FigmaIcon className={className} />;
    case "canva":
      return <CanvaIcon className={className} />;
    case "davinci":
      return <DaVinciIcon className={className} />;
  }
}

/** The one drawn icon in the nav (house, link home). Simple square line drawing to match the v3 look. */
export function HomeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <path d="M3 9.2 10 3l7 6.2V17H3z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" />
      <path d="M8 17v-5h4v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" />
    </svg>
  );
}

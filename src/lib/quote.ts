/**
 * Shared definition of the /project quote request: the options shown in the form and the
 * validation used by both the browser (instant feedback) and the server (the real check).
 * No prices live here: the form only collects what a quote needs.
 */

export const SERVICES = ["Brand identity", "Video editing", "Social content", "Print design", "Not sure yet"] as const;
export type Service = (typeof SERVICES)[number];

/** Services that get a scope question. "Not sure yet" has none. */
export const SCOPE_OPTIONS = {
  "Brand identity": ["Logo only", "Logo and colour and type", "Full identity system with guidelines"],
  "Video editing": ["1 to 4 videos", "5 to 12 videos a month", "Ongoing monthly package"],
  "Social content": ["Carousels", "Reel covers and Stories", "Both"],
  "Print design": ["Cards and stationery", "Flyers and banners", "Both"],
} as const;
export type ScopedService = keyof typeof SCOPE_OPTIONS;

export const TIMELINES = ["As soon as possible", "In 2 to 4 weeks", "Flexible"] as const;
/** Budget ranges the client picks from, in USD. */
export const BUDGETS = ["Under 150", "150 to 400", "400 to 1,000", "1,000+", "Not sure yet"] as const;

export const LIMITS = { name: 80, email: 254, business: 120, link: 200, projectMin: 10, project: 600 } as const;

export type QuoteInput = {
  services: string[];
  scope: Record<string, string>;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  business: string;
  link: string;
  project: string;
};

export type QuoteErrors = Partial<Record<"services" | "scope" | "timeline" | "budget" | "name" | "email" | "business" | "link" | "project", string>> & {
  /** Which services are missing a scope answer */
  scopeMissing?: string[];
};

export const isScoped = (s: string): s is ScopedService => s in SCOPE_OPTIONS;

/** Remove control characters (so nothing can break an email header) and trim. */
export const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max + 1) : "";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LINK = /^(https?:\/\/)?[\w@.\-/:?=&%#+~]+$/i;

/** Normalise raw input into a QuoteInput (strings only, trimmed, control characters removed). */
export function normalise(raw: unknown): QuoteInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const scopeRaw = (r.scope && typeof r.scope === "object" ? r.scope : {}) as Record<string, unknown>;
  const scope: Record<string, string> = {};
  for (const k of Object.keys(SCOPE_OPTIONS)) scope[k] = clean(scopeRaw[k], 80);
  return {
    services: Array.isArray(r.services) ? r.services.map((s) => clean(s, 40)).slice(0, 10) : [],
    scope,
    timeline: clean(r.timeline, 40),
    budget: clean(r.budget, 40),
    name: clean(r.name, LIMITS.name),
    email: clean(r.email, LIMITS.email),
    business: clean(r.business, LIMITS.business),
    link: clean(r.link, LIMITS.link),
    // keep line breaks in the project note
    project: typeof r.project === "string" ? r.project.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, LIMITS.project + 1) : "",
  };
}

export function validate(v: QuoteInput): QuoteErrors {
  const e: QuoteErrors = {};
  const services = v.services.filter((s): s is Service => (SERVICES as readonly string[]).includes(s));
  if (services.length === 0 || services.length !== v.services.length) e.services = "Choose at least one service.";

  const missing = services.filter(isScoped).filter((s) => !(SCOPE_OPTIONS[s] as readonly string[]).includes(v.scope[s]));
  if (missing.length) {
    e.scope = "Choose a scope for each service.";
    e.scopeMissing = missing;
  }

  if (!(TIMELINES as readonly string[]).includes(v.timeline)) e.timeline = "Choose a timeline.";
  if (!(BUDGETS as readonly string[]).includes(v.budget)) e.budget = "Choose a budget range.";

  if (v.name.length < 2) e.name = "Enter your name.";
  else if (v.name.length > LIMITS.name) e.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!v.email) e.email = "Enter your email.";
  else if (!EMAIL.test(v.email) || v.email.length > LIMITS.email) e.email = "Enter a valid email address.";

  if (!v.business) e.business = "Enter your business name.";
  else if (v.business.length > LIMITS.business) e.business = `Keep this under ${LIMITS.business} characters.`;

  if (v.link && (!LINK.test(v.link) || v.link.length > LIMITS.link)) e.link = "Enter a website or Instagram link, or leave this empty.";

  if (v.project.length < LIMITS.projectMin) e.project = "Tell me about the project in a line or two.";
  else if (v.project.length > LIMITS.project) e.project = `Keep this under ${LIMITS.project} characters.`;

  return e;
}

/** True when any error message is set (cleared errors are left as undefined, or an empty list). */
export const hasErrors = (e: QuoteErrors) => Object.values(e).some((v) => (Array.isArray(v) ? v.length > 0 : Boolean(v)));

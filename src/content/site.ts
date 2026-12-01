/**
 * All copy and links for the site live here. Edit this file to update content;
 * components only handle layout and behaviour.
 */

export const site = {
  name: "Wasim Fayaz",
  role: "Brand designer",
  company: "ELYNT Technologies",
  title: "Wasim Fayaz — Brand Design",
  description:
    "Brand identity, social media and print design for small businesses, startups and agencies in the US and the Gulf.",
  /** Shown as the hero superscript, e.g. ('26) */
  year: 2026,
  timeZone: "Asia/Kolkata",
  location: "India",

  // TODO: replace with your real email address.
  email: "your@email.com",
  upwork: "https://www.upwork.com/freelancers/~018ec59ae676bb269f",
  // TODO: add your Behance profile URL. While null, the row shows "Add link".
  behance: null as string | null,
} as const;

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
] as const;

export const hero = {
  titleLines: ["Brand", "design"],
  about:
    "I'm Wasim Fayaz, a brand and graphic designer and founder of ELYNT Technologies. I build identities, social media and print that look like one company everywhere.",
  availability: "Available for new projects",
  where: "Based in India. Working with clients in the US and the Gulf.",
  packagesCount: 4,
  packagesNote: "Packages: identity, social, print, brand kits",
  regions: ["US", "UAE", "KSA", "BH"],
  latestWork: { year: 2026, label: "ELYNT Technologies brand identity" },
} as const;

export const strip = {
  left: "Brand · Social · Print",
  right: "Fixed price · USD",
} as const;

export const statement = {
  lead: "Strong brands come from clear rules, not just nice visuals.",
  rest: "Every logo, post and banner I design is built to look like the same company, wherever it shows up.",
  body: "Identity, social media and print, from first concept to final files.",
  bodyMuted: "Built for small businesses that are growing.",
} as const;

export const marqueeWords = [
  "Brand identity",
  "Brand guidelines",
  "Social media design",
  "Print-ready files",
  "Editable brand kits",
  "Logo design",
] as const;

export type CaseTone = "dark" | "light" | "graphite";

export type CaseStudy = {
  name: string;
  tag: string;
  summary: string;
  tone: CaseTone;
  /** Show the official ELYNT logo instead of a project image */
  elyntLogo?: boolean;
  /** Add a project image in /public/images/work and reference it here */
  image?: { src: string; alt: string; width: number; height: number };
};

// Check you have permission to show each client's work publicly before adding images.
export const work = {
  label: "Selected work",
  heading: "Brands built to stay consistent.",
  intro:
    "Brand guidelines, identity direction, social carousels and print, for clients in energy, HVAC, production and technology.",
  cases: [
    {
      name: "ELYNT Technologies",
      tag: "Own company · Identity system",
      summary:
        "Positioning, logo with four lockups and six colourways, five-colour palette, three typefaces and 38-page guidelines.",
      tone: "dark",
      elyntLogo: true,
    },
    {
      name: "Spitzer Atomics",
      tag: "Brand guidelines · Logo pack",
      summary: "A 20-page brand guidelines PDF and a complete logo pack.",
      tone: "light",
    },
    {
      name: "Cinmach Productions",
      tag: "Brand direction · Instagram",
      summary: "Identity direction, a logo critique and a 50-post Instagram launch plan.",
      tone: "graphite",
    },
    {
      name: "ZeroGrid",
      tag: "HVAC · Massachusetts",
      summary: "Social media carousels and a colour palette.",
      tone: "light",
    },
    {
      name: "Solgrid",
      tag: "Solar · Roofing · HVAC",
      summary: "Carousel graphics and a reel cover.",
      tone: "graphite",
    },
    {
      name: "Print collection",
      tag: "Print-ready files",
      summary: "Business cards, ID cards, door hangers, a retractable banner and a table cloth.",
      tone: "light",
    },
  ] satisfies CaseStudy[],
};

export const services = {
  label: "Services",
  heading: "Four packages, fixed scope.",
  intro:
    "Priced in USD per package, never hourly. Scope and revision rounds are agreed in writing before work starts.",
  items: [
    {
      name: "Brand identity",
      summary: "Logo and lockups, colour palette, typography and a brand guidelines PDF.",
    },
    {
      name: "Social media design",
      summary: "Monthly carousels, reel covers and story templates built from your brand rules.",
    },
    {
      name: "Print-ready design",
      summary:
        "Business and ID cards, flyers, door hangers, banners and table cloths, with correct sizes and bleed.",
    },
    {
      name: "Editable brand kits",
      summary: "Canva or Figma templates so your team can keep posting on-brand.",
    },
  ],
  addOns: ["Landing pages", "Brand audits", "Pitch decks", "Social strategy"],
} as const;

export const process = {
  label: "Process",
  heading: "How a project runs.",
  intro:
    "Best for solar, roofing and HVAC companies, creative agencies, startups and new businesses whose branding has drifted.",
  steps: [
    {
      name: "Brief",
      summary:
        "You tell me about the business and what is not working. I reply with a package, a price and a timeline.",
    },
    {
      name: "Concepts",
      summary: "Once the first 50% is paid, I design initial directions for you to react to.",
    },
    { name: "Revisions", summary: "We refine the chosen direction within the agreed rounds." },
    {
      name: "Final files",
      summary: "Every file for screen and print, plus the rules that keep the brand consistent.",
    },
  ],
  terms: [
    { title: "USD", note: "Fixed price per package" },
    { title: "50% upfront", note: "Balance on final delivery" },
    { title: "Agreed rounds", note: "Revisions set in writing" },
  ],
} as const;

export const contact = {
  label: "Contact",
  heading: "Let's build",
  headingMuted: "your brand.",
  intro:
    "Send your business name, where your branding stands today and what you need. I'll reply with a package, a price and a timeline.",
} as const;

export const footer = {
  left: "Founder, ELYNT Technologies",
  right: "Based in India · Clients in the US, UAE, Saudi Arabia and Bahrain",
} as const;

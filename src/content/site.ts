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
  /** Card image (16:10 works best). Files live in /public/images/work */
  image?: WorkImage;
  /** Full case study shown below the work row, linked from the card */
  showcase?: Showcase;
};

export type WorkImage = { src: string; alt: string; width: number; height: number };

export type Showcase = {
  /** Section id, used as the #anchor */
  id: string;
  intro: string;
  deliverables: string[];
  /** 4:5 images, shown in a grid. Keep to multiples of 4 so rows fill. */
  gallery: WorkImage[];
};

/** Social posts are exported at 864x1080 WebP (4:5). */
const post = (src: string, alt: string): WorkImage => ({ src, alt, width: 864, height: 1080 });

// Check you have permission to show each client's work publicly before adding images.
export const work = {
  label: "Selected work",
  heading: "Brands built to stay consistent.",
  intro:
    "Brand guidelines, identity direction, social carousels and print, for clients in energy, HVAC, production and technology.",
  cases: [
    {
      name: "ZeroGrid",
      tag: "HVAC · Massachusetts",
      summary: "Social media carousels and a colour palette for a heat pump and HVAC company.",
      tone: "light",
      image: {
        src: "/images/work/zerogrid/brand-card.webp",
        alt: "ZeroGrid logo in white and green on dark green",
        width: 960,
        height: 600,
      },
      showcase: {
        id: "zerogrid",
        intro:
          "ZeroGrid installs heat pumps and HVAC across Massachusetts. I designed their Instagram carousels in the brand's deep green and cream: a Mass Save introduction series and a logo story that explains the Z, the sphere and the bolt in plain language.",
        deliverables: ["Instagram carousels", "Colour palette", "Logo story series", "Business cards"],
        gallery: [
          {
            src: "/images/work/zerogrid/brand-tile.webp",
            alt: "ZeroGrid logo: a lime circle cut into a Z, above the wordmark, on dark green",
            width: 864,
            height: 1080,
          },
          post("/images/work/zerogrid/massave-01-hi-were-zerogrid.webp", "Carousel slide: Hi, we're ZeroGrid. Heat pumps and HVAC for Massachusetts homes and businesses."),
          post("/images/work/zerogrid/massave-02-hvac-team.webp", "Carousel slide: A Massachusetts HVAC team, listing heat pumps, ductless, commercial HVAC and clean air"),
          post("/images/work/zerogrid/massave-03-do-it-once.webp", "Carousel slide: Do it once. Do it right. Explain it plainly."),
          post("/images/work/zerogrid/massave-04-right-system.webp", "Carousel slide: The right system. Not the biggest one."),
          post("/images/work/zerogrid/massave-07-follow.webp", "Carousel slide: Follow for the smarter way to home."),
          post("/images/work/zerogrid/logo-story-01-z-in-our-logo.webp", "Logo story slide: There's a Z in our logo. Can you see it?"),
          post("/images/work/zerogrid/logo-story-04-gap-spells-z.webp", "Logo story slide: The gap the bolt leaves spells Z."),
        ],
      },
    },
    {
      name: "ELYNT Technologies",
      tag: "Own company · Identity system",
      summary:
        "Positioning, logo with four lockups and six colourways, five-colour palette, three typefaces and 38-page guidelines.",
      tone: "dark",
      elyntLogo: true,
    },
    {
      name: "Cinmach Productions",
      tag: "Brand identity · Instagram",
      summary: "Identity, brand guidelines and a 50-post Instagram launch for a Bahrain production house.",
      tone: "graphite",
      image: {
        src: "/images/work/cinmach/brand-card.webp",
        alt: "Cinmach Productions horizontal logo on black",
        width: 960,
        height: 600,
      },
      showcase: {
        id: "cinmach",
        intro:
          "A production house in Manama needed to look as considered as the work it shoots. I built the identity around a film-reel CP mark with one red accent, wrote the guidelines and colour palette, then planned and designed a 50-post Instagram launch on the same grid and type system.",
        deliverables: ["Logo and lockups", "Brand guidelines", "Colour palette", "50-post Instagram launch"],
        gallery: [
          {
            src: "/images/work/cinmach/brand-tile.webp",
            alt: "Cinmach Productions logo: a film-reel CP mark with a red tail, above the wordmark",
            width: 864,
            height: 1080,
          },
          post("/images/work/cinmach/01-growth-is-the-plot.webp", "Instagram post: Growth is the plot. Creative is the camera."),
          post("/images/work/cinmach/03-twelve-services-three-jobs.webp", "Instagram post: Twelve services. Three jobs. with a red race car"),
          post("/images/work/cinmach/04-four-steps-no-surprises.webp", "Instagram post: Four steps. No surprises. drawn as an edit timeline"),
          post("/images/work/cinmach/11-the-event-ends.webp", "Event coverage post: The event ends. The content shouldn't. over a red exhibition stand"),
          post("/images/work/cinmach/07-ez-burgers.webp", "Food case study post: a burger with the headline Built for the craving"),
          post("/images/work/cinmach/24-rafeeq-tea-brand.webp", "Brand concept post: We built a tea brand you can read from the car"),
          post("/images/work/cinmach/25-no-plan-no-shoot.webp", "Instagram post: No plan, no shoot. with iced coffee and a croissant"),
        ],
      },
    },
    {
      name: "Spitzer Atomics",
      tag: "Brand guidelines · Logo pack",
      summary: "A 20-page brand guidelines PDF and a complete logo pack.",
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

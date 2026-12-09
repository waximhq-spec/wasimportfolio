/**
 * All copy and links for the site live here. Edit this file to update content;
 * components only handle layout and behaviour.
 */

export const site = {
  name: "Wasim Pakhtoon",
  role: "Brand designer and video editor",
  title: "Wasim Pakhtoon — Brand Design and Video Editing",
  description:
    "Brand designer and video editor for growing businesses: brand identity, video editing, social content and print-ready design.",
  /** Shown as the hero superscript, e.g. ('26) */
  year: 2026,

  email: "contact@wasimpakhtoon.com",
  upwork: "https://www.upwork.com/freelancers/~018ec59ae676bb269f",
  behance: "https://www.behance.net/wasimpakhtoon",
  handle: "@bywasimpakhtoon",
  instagram: "https://www.instagram.com/bywasimpakhtoon",
  linkedin: "https://www.linkedin.com/in/wasimpakhtoon",
  x: "https://x.com/bywasimpakhtoon",
} as const;

/** Floating pill nav, used on every page. `hide` drops a link on narrow screens to keep the pill on one line. */
export const nav = {
  links: [
    { label: "About", href: "/#about", hide: "max-md:hidden" },
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services", hide: "max-sm:hidden" },
    { label: "Process", href: "/#process", hide: "max-md:hidden" },
  ],
  cta: { label: "Get a quote", href: "/#quote" },
} as const;

export const hero = {
  headlineLines: ["Building Brands", "That Look Like", "They Mean Business."],
  about:
    "I'm Wasim Pakhtoon, a brand designer and video editor for growing businesses. Identities, edits, social content and print, built to look like one company everywhere it shows up.",
  availability: "Open for new projects",
  where: "Brand designer and video editor. @bywasimpakhtoon",
  primaryCta: "Explore selected work",
  featuredWork: [
    {
      name: "ZeroGrid",
      category: "Social · HVAC",
      year: 2026,
      location: "Carousels and colour palette",
      href: "/work/zerogrid",
      image: "/images/work/zerogrid/massave-01-hi-were-zerogrid.webp",
      alt: "ZeroGrid Instagram carousel cover on deep green",
    },
    {
      name: "Cinmach Productions",
      category: "Identity · Launch",
      year: 2026,
      location: "Identity and Instagram launch",
      href: "/work/cinmach",
      image: "/images/work/cinmach/03-twelve-services-three-jobs.webp",
      alt: "Cinmach Productions Instagram launch graphic",
    },
  ],
  scopeLabel: "Fixed-scope USD",
  scopeValue: "Identity · Video · Social · Print",
} as const;

/**
 * Hero lead form. Submissions are emailed to `site.email` through FormSubmit (formsubmit.co),
 * which works on a static site with no server or API key.
 * The first submission sends an activation email to that address: click the link once to start receiving leads.
 */
export const leadForm = {
  endpoint: `https://formsubmit.co/ajax/${site.email}`,
  subject: "New project enquiry from your portfolio",
  label: "Get a fixed-price quote",
  emailLabel: "Work email",
  emailPlaceholder: "you@work.com",
  needLabel: "What do you need?",
  needs: ["Brand identity", "Video editing", "Social content", "Print-ready design", "Not sure yet"],
  submit: "Get my quote",
  submitShort: "Get quote",
  note: "Email only. No calls, no spam. Quotes in USD.",
  success: "Thanks. I'll email you a package, a price and a timeline.",
  error: "That didn't send. Please email me directly at",
} as const;

/** The scroll story after the hero, taken from the "Let's Create Together" carousel (post 01). */
export const story = {
  hello: {
    label: "Hello",
    heading: "I'm Wasim.",
    body: ["A brand designer and video editor.", "I help businesses look as good as they are."],
    image: { src: "/images/story/lens.webp", alt: "A camera lens on black, black and white", width: 1080, height: 680 },
  },
  edit: {
    label: "Where I started",
    heading: "It Started In The Edit.",
    intro: "Video editing was my first job. It taught me how people watch:",
    points: [
      { title: "They decide in seconds", note: "The first frame does the selling" },
      { title: "They remember the look", note: "Not the caption" },
      { title: "They trust consistency", note: "Same feel, every post" },
    ],
  },
  shift: {
    label: "The shift",
    heading: ["Great Videos.", "Forgettable Brands."],
    body: "I kept editing strong content for brands that looked like everyone else. So I designed the brand too.",
    image: { src: "/images/story/film.webp", alt: "A strip of film beside a marble cube on black, black and white", width: 1080, height: 560 },
  },
} as const;

export const strip = {
  left: "Brand · Video · Social · Print",
  right: "Fixed price · USD",
} as const;

export type ToolId = "adobe" | "figma" | "canva" | "davinci";

export const tools = {
  labelDesktop: "My creative toolkit",
  labelMobile: "Tools I use",
  heading: "Tools I work with",
  items: [
    { id: "adobe", name: "Adobe Suite", short: "Adobe Suite" },
    { id: "figma", name: "Figma", short: "Figma" },
    { id: "canva", name: "Canva", short: "Canva" },
    { id: "davinci", name: "DaVinci Resolve", short: "DaVinci" },
  ] satisfies { id: ToolId; name: string; short: string }[],
} as const;

export const statement = {
  lead: "Strong brands come from clear rules, not just nice visuals.",
  rest: "Every logo, post and template I design is built to look like the same company, wherever it shows up.",
  body: "Brand identity, video editing, social content and print, from first concept to final files.",
  bodyMuted: "Built for growing businesses.",
} as const;

export const marqueeWords = [
  "Brand identity",
  "Video editing",
  "Social content",
  "Print-ready design",
  "Brand guidelines",
  "Carousels and covers",
] as const;

export type CaseStudy = {
  name: string;
  tag: string;
  summary: string;
  /**
   * Full case study page at /work/[id]. Cases with a showcase are shown as large clickable
   * cards (in this order); the rest are listed under "More projects".
   */
  showcase?: Showcase;
};

export type WorkImage = { src: string; alt: string; width: number; height: number; href?: string };

/** One block of images on a case study page */
export type GallerySection =
  | { kind: "trio"; caption?: string; images: [WorkImage, WorkImage, WorkImage] }
  | { kind: "pair"; caption?: string; images: [WorkImage, WorkImage] };

export type Showcase = {
  /** URL slug: the page lives at /work/[id] */
  id: string;
  /** One-line summary shown under the title */
  headline: string;
  services: string[];
  year: number;
  location: string;
  challenge: string;
  approach: string;
  result: string;
  /** Wide 16:9 image at the top of the page */
  hero: WorkImage;
  sections: GallerySection[];
  deliverables: string[];
};

/** Wide case study heroes are exported at 2400x1350 WebP (16:9). */
const wide = (src: string, alt: string): WorkImage => ({ src, alt, width: 2400, height: 1350 });

/** Social posts are exported at 864x1080 WebP (4:5). */
const post = (src: string, alt: string): WorkImage => ({ src, alt, width: 864, height: 1080 });

/** Public Google Drive ad posts streamed directly and linked back to Drive. */
const driveAd = (id: string, alt: string): WorkImage => ({
  src: `https://drive.google.com/thumbnail?id=${id}&sz=w1200`,
  href: `https://drive.google.com/file/d/${id}/view?usp=drive_link`,
  alt,
  width: 864,
  height: 1080,
});

// Check you have permission to show each client's work publicly before adding images.
export const work = {
  label: "Selected work",
  heading: "Brands Built to Stay Consistent.",
  moreLabel: "More projects",
  moreNote: "Case study coming soon",
  intro:
    "Brand guidelines, identity systems and social carousels for growing businesses in energy, HVAC, production and science.",
  cases: [
    {
      name: "ZeroGrid",
      tag: "HVAC · Social",
      summary: "Social media carousels and a colour palette for a heat pump and HVAC company.",
      showcase: {
        id: "zerogrid",
        headline: "A calm, plain-spoken Instagram presence for a heat pump company.",
        services: ["Social media design", "Colour palette"],
        year: 2026,
        location: "",
        challenge:
          "ZeroGrid installs heat pumps and HVAC systems for homes and businesses. Homeowners looking into heat pump rebates meet a lot of jargon, and most HVAC feeds look alike. ZeroGrid needed a social presence that felt local, calm and easy to trust, built on their deep green and cream palette.",
        approach:
          "I built a carousel system on one fixed grid: a single headline per slide, a small monospace label for context and the brand green used sparingly. A Mass Save series introduces the team and what they install. A second series tells the story behind the logo: the Z, the sphere and the bolt.",
        result:
          "A consistent style for every future post: the same grid, the same type and the same tone of voice. Each slide says one thing in plain language, the way ZeroGrid talks to its customers.",
        hero: wide("/images/work/zerogrid/hero.webp", "ZeroGrid logo in white and green on the brand's deep green"),
        sections: [
          {
            kind: "trio",
            caption: "Mass Save series: introducing the team",
            images: [
              post("/images/work/zerogrid/massave-01-hi-were-zerogrid.webp", "Carousel slide: Hi, we're ZeroGrid. Heat pumps and HVAC for Massachusetts homes and businesses."),
              post("/images/work/zerogrid/massave-02-hvac-team.webp", "Carousel slide: A Massachusetts HVAC team, listing heat pumps, ductless, commercial HVAC and clean air"),
              post("/images/work/zerogrid/massave-03-do-it-once.webp", "Carousel slide: Do it once. Do it right. Explain it plainly."),
            ],
          },
          {
            kind: "pair",
            images: [
              {
                src: "/images/work/zerogrid/brand-tile.webp",
                alt: "ZeroGrid logo: a lime circle cut into a Z, above the wordmark, on dark green",
                width: 864,
                height: 1080,
              },
              post("/images/work/zerogrid/massave-04-right-system.webp", "Carousel slide: The right system. Not the biggest one."),
            ],
          },
          {
            kind: "trio",
            caption: "Logo story series and a closing slide",
            images: [
              post("/images/work/zerogrid/logo-story-01-z-in-our-logo.webp", "Logo story slide: There's a Z in our logo. Can you see it?"),
              post("/images/work/zerogrid/logo-story-04-gap-spells-z.webp", "Logo story slide: The gap the bolt leaves spells Z."),
              post("/images/work/zerogrid/massave-07-follow.webp", "Carousel slide: Follow for the smarter way to home."),
            ],
          },
        ],
        deliverables: ["Instagram carousels", "Colour palette", "Logo story series"],
      },
    },
    {
      name: "Cinmach Productions",
      tag: "Brand identity · Instagram",
      summary: "Identity, brand guidelines and a 50-post Instagram launch for a production house.",
      showcase: {
        id: "cinmach",
        headline: "An identity and Instagram launch for a new production house.",
        services: ["Brand identity", "Brand guidelines", "Social media design"],
        year: 2026,
        location: "Identity and Instagram launch",
        challenge:
          "Cinmach Productions is a new production house. They needed a brand as considered as the work they shoot, and an Instagram presence to launch it, so that every post felt like it came from one studio.",
        approach:
          "I designed a film-reel CP mark with a single red accent, then wrote the brand guidelines and colour palette around it. The same grid and type system carry into a 50-post Instagram launch plan, from introductions to process explainers and event coverage.",
        result:
          "One identity that holds up from a favicon to a billboard, and a launch feed where every post is recognisably Cinmach.",
        hero: wide("/images/work/cinmach/hero.webp", "Cinmach Productions horizontal logo on white"),
        sections: [
          {
            kind: "pair",
            caption: "The mark on dark and light",
            images: [
              {
                src: "/images/work/cinmach/brand-tile.webp",
                alt: "Cinmach Productions logo in white on black: a film-reel CP mark with a red tail",
                width: 864,
                height: 1080,
              },
              {
                src: "/images/work/cinmach/brand-tile-light.webp",
                alt: "Cinmach Productions logo in black on white",
                width: 864,
                height: 1080,
              },
            ],
          },
          {
            kind: "trio",
            caption: "Instagram launch: services, process and event coverage",
            images: [
              post("/images/work/cinmach/03-twelve-services-three-jobs.webp", "Instagram post: Twelve services. Three jobs. with a red race car"),
              post("/images/work/cinmach/04-four-steps-no-surprises.webp", "Instagram post: Four steps. No surprises. drawn as an edit timeline"),
              post("/images/work/cinmach/11-the-event-ends.webp", "Event coverage post: The event ends. The content shouldn't. over a red exhibition stand"),
            ],
          },
        ],
        deliverables: ["Logo and lockups", "Brand guidelines", "Colour palette", "50-post Instagram launch"],
      },
    },
    {
      name: "Spitzer Atomics",
      tag: "Brand guidelines · Logo pack",
      summary: "A 20-page brand guidelines PDF and a complete logo pack.",
    },
    {
      name: "Solgrid",
      tag: "Solar · Roofing · HVAC",
      summary: "Instagram carousels and paid ad posts for a solar, roofing and HVAC installer.",
      showcase: {
        id: "solgrid",
        headline: "Instagram carousels and ad posts for a solar, roofing and HVAC installer.",
        services: ["Social media design", "Instagram carousels", "Paid ad creatives"],
        year: 2026,
        location: "",
        challenge:
          "Solgrid installs solar, roofing and heat pumps for homeowners. Homeowners comparing rebates, installers and multi-trade bundles easily get lost in technical fine print. Solgrid needed clear educational carousels alongside direct ad posts for each trade.",
        approach:
          "I built two 7-slide educational carousel series and three standalone 4:5 ad posts around Solgrid's yellow, deep navy and bright blue palette—pairing bold hooks, homeowner proof and trade-specific offers so every organic post and paid ad feels like one brand.",
        result:
          "A cohesive social and ad creative library spanning heat pump + solar pairing, brand trust and standalone solar, roofing and heat pump promotions.",
        hero: wide(
          "/images/work/solgrid/hero.webp",
          "Solgrid logo in yellow and white on deep navy",
        ),
        sections: [
          {
            kind: "trio",
            caption: "Heat Pump + Solar series: connecting rooftop power to home heating and cooling",
            images: [
              post(
                "/images/work/solgrid/heatpump-01-hook.webp",
                "Carousel cover: What if your heating and cooling ran on sunshine?",
              ),
              post(
                "/images/work/solgrid/heatpump-02-what-is.webp",
                "Carousel slide: One system. Heats and cools.",
              ),
              post(
                "/images/work/solgrid/heatpump-04-add-solar.webp",
                "Carousel slide: Now add solar — panels, heat pump and home.",
              ),
            ],
          },
          {
            kind: "trio",
            caption: "Why Solgrid series: trust, 250+ homeowner reviews and bundled trades",
            images: [
              post(
                "/images/work/solgrid/why-01-hook.webp",
                "Carousel cover: The installer matters more than the panels.",
              ),
              post(
                "/images/work/solgrid/why-03-proof.webp",
                "Carousel slide: 4.9 stars and 250+ reviews from homeowners.",
              ),
              post(
                "/images/work/solgrid/why-04-three-services.webp",
                "Carousel slide: Three services. One team — Solar, Roofing and HVAC.",
              ),
            ],
          },
          {
            kind: "trio",
            caption: "Ad posts: standalone 4:5 creatives for Solar, Roofing and Heat Pumps (click to view source)",
            images: [
              driveAd(
                "1MT2EVNs15kqamvAZ66qJrSpLTDf0EbaV",
                "Solgrid paid ad post for solar installation (4:5)",
              ),
              driveAd(
                "10UPFcP5FoHrk08hrF52hWLUPBv51Cpkx",
                "Solgrid paid ad post for roofing services (4:5)",
              ),
              driveAd(
                "1muBtLPA1A23LdCTLjIa76SK32ml6t0jG",
                "Solgrid paid ad post for heat pump installation (4:5)",
              ),
            ],
          },
        ],
        deliverables: [
          "Heat Pump + Solar carousel",
          "Why Solgrid carousel",
          "Solar, Roofing & Heat Pump ad posts",
          "Reusable slide templates",
        ],
      },
    },
  ] satisfies CaseStudy[],
};

export const services = {
  label: "What I do",
  heading: "One Look. Every Post.",
  intro:
    "Priced in USD per package, never hourly. Scope and revision rounds are agreed in writing before work starts.",
  items: [
    {
      name: "Brand identity",
      summary: "Logo / Colour / Type / Guidelines",
    },
    {
      name: "Video editing",
      summary: "Reels / Hooks / Pacing / Captions",
    },
    {
      name: "Social content",
      summary: "Carousels / Reel covers / Stories",
    },
    {
      name: "Print-ready design",
      summary: "Business cards / Flyers / Banners",
    },
  ],
  addOns: [] as string[],
} as const;

export const process = {
  label: "Process",
  heading: "How a Project Runs.",
  intro:
    "Best for growing businesses whose branding or content has drifted.",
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
      summary: "Every file you need, plus the rules that keep the brand consistent.",
    },
  ],
  terms: [
    { title: "USD", note: "Fixed price per package" },
    { title: "50% upfront", note: "Balance on final delivery" },
    { title: "Agreed rounds", note: "Revisions set in writing" },
  ],
} as const;

export const contact = {
  label: "Open for new projects",
  heading: "Let's Build",
  headingMuted: "Yours.",
  intro:
    "DM \"PROJECT\" on Instagram and I'll reply with next steps. Or email your business name, where your branding stands today and what you need, and I'll reply with a package, a price and a timeline.",
  dm: { label: "DM \"PROJECT\"", note: "Brand identity + video editing" },
} as const;

export const footer = {
  left: "Brand designer and video editor",
  right: "@bywasimpakhtoon",
} as const;

export const quoteModal = {
  title: "Request a project quote",
} as const;

export const cookieConsent = {
  label: "Cookies & privacy",
  body: "This site uses essential cookies and collects the email you share in the quote form only to send your project estimate.",
  accept: "Accept",
  decline: "Decline",
} as const;

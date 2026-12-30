/**
 * All copy and links for the site live here. Edit this file to update content;
 * components only handle layout and behaviour.
 */

export const site = {
  name: "Wasim Pakhtoon",
  role: "Brand & Motion Designer",
  title: "Wasim Pakhtoon — Brand & Motion Designer",
  description:
    "Brand & Motion Designer for growing businesses: brand identity, social design, product motion promos, video and 3D product visuals.",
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
  cta: { label: "Start a project", href: "/project#start" },
} as const;

export const hero = {
  headlineLines: ["Building Brands", "That Look Like", "They Mean Business."],
  about: "Brand identity, social design and product motion promos.",
  availability: "Open for new projects",
  video: {
    label: "Promo · 14 s",
    src: "/video/hero-three-seconds.mp4",
    poster: "/video/hero-three-seconds.jpg",
  },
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
  scopeValue: "Identity · Video · Social · Print · 3D",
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
  needs: ["Brand identity", "Video editing", "Social content", "Print-ready design", "3D product visuals", "Not sure yet"],
  submit: "Get my quote",
  submitShort: "Get quote",
  note: "Email only. No calls, no spam. Quotes in USD.",
  success: "Thanks. I'll email you a package, a price and a timeline.",
  error: "That didn't send. Please email me directly at",
} as const;

/** The scroll story after the hero, taken from the "Let's Create Together" carousel (post 01). */
export const story = {
  hello: {
    label: ["Hello"],
    heading: "I'm Wasim.",
    body: ["I help businesses look", "as good as they are."],
  },
  edit: {
    label: ["Where I", "started"],
    heading: "It Started In The Edit.",
    intro: "Editing taught me how people watch.",
    points: [
      { title: "They decide in seconds" },
      { title: "They remember the look" },
      { title: "They trust consistency" },
    ],
  },
  shift: {
    label: ["The", "shift"],
    heading: ["Great Videos.", "Forgettable", "Brands."],
    body: "So I started designing the brands too.",
  },
} as const;

export const strip = {
  left: "Brand · Video · Social · Print · 3D",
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
  body: "Brand identity, video, social content, print and 3D product visuals, from first concept to final files.",
  bodyMuted: "Built for growing businesses.",
} as const;

export const marqueeWords = [
  "Brand identity",
  "Video editing",
  "Social content",
  "Print-ready design",
  "3D product visuals",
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
  /** Heading, case study cards and "More projects". Set to true to bring them back. */
  showCases: false,
  label: "Selected work",
  heading: "Brands Built to Stay Consistent.",
  moreLabel: "More projects",
  moreNote: "Case study coming soon",
  intro: "Recent brand and social projects.",
  motion: {
    label: "Motion graphics",
    heading: "ZeroGrid. A heat pump in three steps.",
    note: "A 22-second vertical explainer: Fan, Line, Warm, then the logo.",
    src: "/video/zerogrid-heat-pump.mp4",
    poster: "/video/zerogrid-heat-pump.jpg",
    alt: "ZeroGrid motion graphic, 22 seconds, vertical: the Line step shows an indoor unit joined to an outdoor unit by one line",
    facts: [
      ["Client", "ZeroGrid"],
      ["Piece", "Heat pump explainer"],
      ["Format", "Vertical, 22 s"],
      ["My role", "Motion graphics"],
    ] as [string, string][],
  },
  product3d: {
    label: "3D product",
    heading: "Three Bottles. Move Your Cursor Over Them.",
    note: "A 3D product model you can turn and open, built for a brand's website.",
    model: "/3d/perfume-trio.glb",
    poster: "/3d/perfume-trio-poster.webp",
    /**
     * true: the bottles carry the real Calla, Iconic and Reve labels (they include the Lamar Boutique logo).
     * false: plain white bottles. Lamar has not agreed to appear here, so keep this false until they do.
     */
    showLabels: false,
    alt: "Three white perfume bottles with silver caps in a row, 3D render on a warm grey studio background",
  },
  cases: [
    {
      name: "ZeroGrid",
      tag: "HVAC · Social",
      summary: "Instagram carousels for a heat pump company.",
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
      summary: "Logo, brand guide and Instagram launch.",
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
      summary: "Brand guide and logo pack.",
    },
    {
      name: "Solgrid",
      tag: "Solar · Roofing · HVAC",
      summary: "Carousels and ads for a solar installer.",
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
  intro: "Fixed price per package, in USD.",
  items: [
    {
      name: "Brand identity",
      summary: "Logo, colours and a brand guide",
    },
    {
      name: "Video editing",
      summary: "Reels, promos and short videos",
    },
    {
      name: "Social content",
      summary: "Posts, carousels and covers",
    },
    {
      name: "3D product visuals",
      summary: "Product models, stills and loops, or an interactive model for your site",
    },
    {
      name: "Print design",
      summary: "Cards, flyers and banners",
    },
  ],
  addOns: [] as string[],
} as const;

export const process = {
  label: "Process",
  heading: "How a Project Runs.",
  intro: "",
  steps: [
    {
      name: "Brief",
      summary: "Tell me what you need. I send a price and a timeline.",
    },
    {
      name: "Concepts",
      summary: "You pay 50% and I share first designs.",
    },
    { name: "Revisions", summary: "We refine your favourite together." },
    {
      name: "Final files",
      summary: "You get every file, ready to use.",
    },
  ],
  terms: [] as { title: string; note: string }[],
} as const;

export const contact = {
  label: "Contact",
  heading: "Let's Build",
  headingMuted: "Yours.",
  intro: "Tell me about your project. I reply within 24 hours.",
  dm: { label: "DM \"PROJECT\"", note: "Brand identity, video and 3D" },
  cta: { label: "Get a quote", href: "/project#start" },
} as const;

export const footer = {
  left: "Brand & Motion Designer",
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

/**
 * Social design section, straight after the hero: a redesign proposed to Humuss Beauty (not a confirmed client job).
 * Product photography, packs and logo belong to Humuss: keep the photo credit visible and do not call this client work unless Wasim says they accepted.
 */
export type SocialPost = { id: string; kind: "carousel" | "post"; title: string; thumb: string; slides: { src: string; alt: string }[] };
const sp = (f: string) => `/images/social/${f}.webp`;
export const social = {
  /** Set to true to show the Humuss Beauty section after the hero. Hidden until Humuss agrees. */
  show: false,
  label: "Social media design",
  heading: "Colour, Composed.",
  intro: "An Instagram redesign I proposed to Humuss Beauty: three carousels and three single posts.",
  note: "Product photos: Humuss Beauty",
  open: "View",
  close: "Close",
  prev: "Previous slide",
  next: "Next slide",
  posts: [
    {
      id: "routine",
      kind: "carousel",
      title: "Cleanse. Hydrate. Protect.",
      thumb: sp("routine-thumb"),
      slides: [
        { src: sp("routine-1"), alt: "Three Humuss tester bottles, Berry Breeze, Sun-sational and Hello Hydration, on a wooden ledge by a pool, with the headline Cleanse. Hydrate. Protect." },
        { src: sp("routine-2"), alt: "Slide 2 of 5: Berry Breeze cleanser on ice and mulberries, headline A gentle cleanse, twice a day." },
        { src: sp("routine-3"), alt: "Slide 3 of 5: Hello Hydration moisturiser on yellow, headline Hydrate on damp skin." },
        { src: sp("routine-4"), alt: "Slide 4 of 5: Sun-sational sunscreen on a sky background, headline Sunscreen goes last." },
        { src: sp("routine-5"), alt: "Slide 5 of 5: Morning and night routine shown as four product tiles on navy." },
      ],
    },
    {
      id: "defence",
      kind: "post",
      title: "5-in-1 defence.",
      thumb: sp("defence-thumb"),
      slides: [{ src: sp("defence"), alt: "Humuss Absolut Defence fluid sunscreen bottle on a white background with the headline 5-in-1 defence." }],
    },
    {
      id: "niacinamide",
      kind: "carousel",
      title: "Dry skin and niacinamide?",
      thumb: sp("niacinamide-thumb"),
      slides: [
        { src: sp("niacinamide-1"), alt: "Glow'O Clock serum bottle splashing into blue water, headline Dry skin and niacinamide? Yes, with a plan." },
        { src: sp("niacinamide-2"), alt: "Slide 2 of 5: two cards on blue, Dry skin and Dehydrated, headline Dry is not the same as dehydrated." },
        { src: sp("niacinamide-3"), alt: "Slide 3 of 5: four coloured steps, cleanse, serum, moisturiser, sunscreen, headline Water below, water above." },
        { src: sp("niacinamide-4"), alt: "Slide 4 of 5: a simple week-by-week plan on navy, headline Start slowly." },
        { src: sp("niacinamide-5"), alt: "Slide 5 of 5: Glow'O Clock serum bottle in water." },
      ],
    },
    {
      id: "pumpkin",
      kind: "post",
      title: "Pumpkin seed stem cells.",
      thumb: sp("pumpkin-thumb"),
      slides: [{ src: sp("pumpkin"), alt: "Barrier Boost face cleanser tube on a peach gel swirl with the headline Pumpkin seed stem cells." }],
    },
    {
      id: "smog",
      kind: "carousel",
      title: "Grey sky, more breakouts?",
      thumb: sp("smog-thumb"),
      slides: [
        { src: sp("smog-1"), alt: "Humuss Hello Hydration and Berry Breeze tubes on a pink background, headline Grey sky, more breakouts?" },
        { src: sp("smog-2"), alt: "Slide 2 of 5: a numbered list on lilac, headline Smog can make skin's job harder." },
        { src: sp("smog-3"), alt: "Slide 3 of 5: four small cards on blush, headline Signs to notice." },
        { src: sp("smog-4"), alt: "Slide 4 of 5: Hello Hydration tube among blue spheres, headline Moisturise, even if oily." },
        { src: sp("smog-5"), alt: "Slide 5 of 5: Absolut Defence sunscreen bottle on white, headline Then protect from UV." },
      ],
    },
    {
      id: "brand-line",
      kind: "post",
      title: "Skincare you'll actually finish.",
      thumb: sp("brand-line-thumb"),
      slides: [{ src: sp("brand-line"), alt: "Moon Kissed serum bottle standing in moonlit water with the headline Skincare you'll actually finish." }],
    },
  ] satisfies SocialPost[],
} as const;

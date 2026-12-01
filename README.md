# Wasim Fayaz — portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4. Fully static: `next build` exports plain HTML/CSS/JS to `out/`.
Monochrome black and white design. Case studies have their own pages at `/work/[slug]`.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
npm run lint
```

## Deploy to Vercel

Import the repo in Vercel (framework preset: Next.js) and deploy. No environment variables are needed.

## Where things live

| What | Where |
| --- | --- |
| All copy, links and project list | `src/content/site.ts` |
| Brand tokens (colours, fonts, radii, easing, grid) | `src/app/globals.css` (`@theme`) |
| Fonts (Space Grotesk, Inter, IBM Plex Mono) | `src/app/layout.tsx` via `next/font/google` |
| Motion (hero entrance, scroll reveal, statement words, parallax) | `src/components/PageMotion.tsx` + bottom of `globals.css` |
| Sections | `src/components/*` |
| Case study pages (`/work/zerogrid`, `/work/cinmach`) | content in each case's `showcase` in `src/content/site.ts`, layout in `src/components/CaseStudyPage.tsx` |
| Portrait | `public/images/portrait.jpg` |
| Official ELYNT logo (do not edit) | `public/brand/elynt-horizontal.svg` |

The default Tailwind colour palette is switched off, so only brand colours exist as utilities
(`bg-obsidian`, `text-off-white`, `bg-lime`, `text-lime-ink`, `border-line`, ...).

## Lead form

The hero form sends each enquiry (work email + optional service) to `site.email` via [FormSubmit](https://formsubmit.co).
No server or API key is needed. The first submission triggers an activation email to that address:
click the link in it once, and every later submission arrives as an email you can reply to directly.
Copy and the endpoint live in `leadForm` in `src/content/site.ts`.

## Still to fill in (`src/content/site.ts`)

- `behance`: set your profile URL (the row becomes a link)
- Project images: put files in `public/images/work/` and add `image: { src, alt, width, height }` to a case.
  Confirm you're allowed to show each client's work publicly first.

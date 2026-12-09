# Wasim Pakhtoon — portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4. Fully static: `next build` exports plain HTML/CSS/JS to `out/`.
Styled to the Wasim Pakhtoon brand design system v3: monochrome only (paper #F2F2F0, ink #0E0E0F, no accent colour), light and dark sections alternating, Inter Medium/Regular only, no rounded corners, no shadows, black and white photography. Case studies have their own pages at `/work/[slug]`.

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
| Brand tokens (colours, fonts, radii, easing, grid) | `src/app/globals.css` (`@theme`): `paper`, `surface`, `ink`, `muted`, `hairline`, plus `-dark` versions on `black` |
| Font (Inter only) | `src/app/layout.tsx` via `next/font/google` |
| Motion (hero entrance, scroll reveal, statement words, parallax) | `src/components/PageMotion.tsx` + bottom of `globals.css` |
| Sections | `src/components/*` |
| Case study pages (`/work/zerogrid`, `/work/cinmach`) | content in each case's `showcase` in `src/content/site.ts`, layout in `src/components/CaseStudyPage.tsx` |
| Portrait | `public/images/portrait.jpg` |

The default Tailwind colour palette is switched off, so only brand colours exist as utilities
(`bg-paper`, `text-ink`, `text-muted`, `border-hairline`, `bg-black`, `text-ink-dark`, ...).
v3 rules: no accent colour, radius 0, two weights (500/400), `surface` only as a photo-slot placeholder.

## Lead form

The hero form sends each enquiry (work email + optional service) to `site.email` via [FormSubmit](https://formsubmit.co).
No server or API key is needed. The first submission triggers an activation email to that address:
click the link in it once, and every later submission arrives as an email you can reply to directly.
Copy and the endpoint live in `leadForm` in `src/content/site.ts`.

## Still to fill in (`src/content/site.ts`)

- `behance`: set your profile URL (the row becomes a link)
- Project images: put files in `public/images/work/` and add `image: { src, alt, width, height }` to a case.
  Confirm you're allowed to show each client's work publicly first.

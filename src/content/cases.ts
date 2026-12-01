import { work, type CaseStudy, type Showcase } from "./site";

export type CaseWithPage = CaseStudy & { showcase: Showcase };

/** Every case that has its own page at /work/[id], in the order shown on the home page. */
export const casePages: CaseWithPage[] = (work.cases as CaseStudy[]).filter((c): c is CaseWithPage =>
  Boolean(c.showcase),
);

export function getCase(slug: string) {
  return casePages.find((c) => c.showcase.id === slug);
}

/** The next case study, wrapping round to the first. */
export function nextCase(slug: string) {
  const i = casePages.findIndex((c) => c.showcase.id === slug);
  return casePages[(i + 1) % casePages.length];
}

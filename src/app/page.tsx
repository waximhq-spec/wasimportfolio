import { Contact, Footer } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { PageMotion } from "@/components/PageMotion";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { social } from "@/content/site";
import { Social } from "@/components/Social";
import { SiteNav } from "@/components/SiteNav";
import { Edit, Hello, Shift } from "@/components/Story";
import { StackScroll } from "@/components/StackScroll";
import { Work } from "@/components/Work";

/**
 * The page reads as one story, in the order of the "Let's Create Together" carousel:
 * hero, social design, selected work, I'm Wasim, it started in the edit, the shift, one look every post,
 * how a project runs, let's build yours. Sections alternate light and dark,
 * and each one slides over the one before it (see StackScroll).
 */
export default function Home() {
  return (
    <>
      <SiteNav isHome />
      <div data-stack>
        <main>
          <Hero />
          {social.show && <Social />}
          <Work />
          <Hello />
          <Edit />
          <Shift />
          <Services />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
      <PageMotion />
      <StackScroll />
    </>
  );
}

import { CaseStudies } from "@/components/CaseStudies";
import { Contact, Footer } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { PageMotion } from "@/components/PageMotion";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Statement, Strip } from "@/components/Statement";
import { Work } from "@/components/Work";
import { marqueeWords } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Strip />
      <main>
        <Statement />
        <Marquee words={marqueeWords} />
        <Work />
        <CaseStudies />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}

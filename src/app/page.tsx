import { Contact, Footer } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { PageMotion } from "@/components/PageMotion";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { SiteNav } from "@/components/SiteNav";
import { Statement, Strip } from "@/components/Statement";
import { Tools } from "@/components/Tools";
import { Work } from "@/components/Work";
import { marqueeWords } from "@/content/site";

export default function Home() {
  return (
    <>
      <SiteNav />
      <Hero />
      <Strip />
      <main>
        <Tools />
        <Statement />
        <Marquee words={marqueeWords} />
        <Work />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}

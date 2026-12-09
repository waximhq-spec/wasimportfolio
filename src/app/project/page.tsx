import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteNav } from "@/components/SiteNav";
import { site } from "@/content/site";

const title = "Start a Project | Wasim Pakhtoon";
const description =
  "Request a quote for brand design and video editing. Choose the services you need, answer a few questions and get a reply with a quote within 24 hours.";

export const metadata: Metadata = {
  metadataBase: new URL("https://wasimpakhtoon.com"),
  title,
  description,
  alternates: { canonical: "/project" },
  openGraph: { type: "website", url: "/project", title, description, siteName: site.name },
  twitter: { card: "summary", title, description },
};

export default function ProjectPage() {
  return (
    <>
      <SiteNav current="Start a project" />
      <main id="main" className="on-light bg-paper text-ink">
        <div className="wrap pt-[clamp(112px,14vw,176px)] pb-[clamp(72px,9vw,128px)]">
          <header className="max-w-[900px]">
            <span className="mono text-muted">Request a quote</span>
            <h1 className="mt-5 text-[clamp(52px,8vw,120px)] leading-[0.95]">Start a Project.</h1>
            <p className="mt-6 max-w-[34ch] text-[clamp(18px,1.8vw,26px)] leading-[1.4] text-muted">
              Tell me what you need. I&apos;ll reply within 24 hours with a quote.
            </p>
          </header>

          {/* Links to /project#start land on step 01. On large screens the margin keeps the headline in view. */}
          <div id="start" className="mt-[clamp(48px,7vw,96px)] max-w-[960px] scroll-mt-0 lg:scroll-mt-[640px]">
            <QuoteForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

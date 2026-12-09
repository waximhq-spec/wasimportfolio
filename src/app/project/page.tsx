import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Contact";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteNav } from "@/components/SiteNav";
import { casePages } from "@/content/cases";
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

// The two featured pieces on the home page are the proof strip here too
const proof = casePages.slice(0, 2);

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

          <div className="mt-[clamp(48px,7vw,96px)] grid grid-cols-1 gap-x-[clamp(32px,5vw,80px)] gap-y-16 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <QuoteForm />
            </div>

            {/* Proof strip: beside the form on desktop, below it on small screens */}
            <aside aria-labelledby="h-proof" className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 id="h-proof" className="mono border-t border-hairline pt-8 text-muted">
                  Recent work
                </h2>
                <ul className="m-0 mt-6 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-1">
                  {proof.map((item) => (
                    <li key={item.showcase.id}>
                      <Link
                        href={`/work/${item.showcase.id}`}
                        className="group block border border-hairline p-2 text-ink no-underline transition-colors duration-200 hover:border-ink"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-black">
                          <Image
                            src={item.showcase.hero.src}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="flex items-end justify-between gap-4 px-2 pt-4 pb-2">
                          <div>
                            <span className="mono text-muted">{item.tag}</span>
                            <p className="mt-1.5 text-xl leading-tight font-medium tracking-[-0.01em]">{item.name}</p>
                          </div>
                          <span aria-hidden="true">→</span>
                          <span className="sr-only">View case study</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

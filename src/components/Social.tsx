import { social } from "@/content/site";
import { SocialShowcase } from "./SocialShowcase";

/** Dark panel straight after the hero: the colour comes from the posts, the page around them stays monochrome. */
export function Social() {
  return (
    <section id="social" aria-labelledby="h-social" className="on-dark bg-black text-ink-dark">
      <div className="wrap py-[clamp(48px,6vw,88px)]">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="mono text-muted-dark">{social.label}</span>
              <span className="mono border border-hairline-dark px-2 py-1 text-ink-dark">{social.tag}</span>
            </div>
            <h2 id="h-social" className="mt-3 max-w-[20ch] text-[clamp(28px,3vw,40px)] leading-[1.05] tracking-[-0.02em]">
              {social.heading}
            </h2>
          </div>
          <p className="max-w-[40ch] text-muted-dark">{social.intro}</p>
        </div>

        <div className="mt-7 lg:mt-8">
          <SocialShowcase />
        </div>

        <p data-reveal className="mono mt-6 max-w-[70ch] text-muted-dark">
          {social.note}
        </p>
      </div>
    </section>
  );
}

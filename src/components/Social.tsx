import { social } from "@/content/site";
import { SocialShowcase } from "./SocialShowcase";

/** Dark panel straight after the hero: the colour comes from the posts, the page around them stays monochrome. */
export function Social() {
  return (
    <section id="social" aria-labelledby="h-social" className="on-dark bg-black text-ink-dark">
      <div className="wrap py-[clamp(96px,12vw,176px)]">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="mono text-muted-dark">{social.label}</span>
              <span className="mono border border-hairline-dark px-2 py-1 text-ink-dark">{social.tag}</span>
            </div>
            <h2 id="h-social" className="mt-4 max-w-[16ch] text-[clamp(36px,4.6vw,64px)] leading-[1.02] tracking-[-0.02em]">
              {social.heading}
            </h2>
          </div>
          <p className="max-w-[40ch] text-muted-dark">{social.intro}</p>
        </div>

        <div className="mt-12 lg:mt-16">
          <SocialShowcase />
        </div>

        <p data-reveal className="mono mt-10 max-w-[70ch] text-muted-dark">
          {social.note}
        </p>
      </div>
    </section>
  );
}

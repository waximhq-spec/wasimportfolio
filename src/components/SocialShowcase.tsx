"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { social, type SocialPost } from "@/content/site";

/**
 * Six Instagram posts as a grid. A post opens in a native dialog: carousels scroll sideways one slide at
 * a time (swipe, arrow buttons or arrow keys), single posts show large. Full-size images load only once a post is opened.
 */
export function SocialShowcase() {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [post, setPost] = useState<SocialPost | null>(null);
  const [index, setIndex] = useState(0);

  const open = (p: SocialPost, e: React.MouseEvent<HTMLElement>) => {
    opener.current = e.currentTarget;
    setIndex(0);
    setPost(p);
  };

  useEffect(() => {
    if (post && !dialog.current?.open) dialog.current?.showModal();
  }, [post]);

  const go = useCallback((dir: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <>
      <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6 lg:gap-3">
        {social.posts.map((p, i) => (
          <li key={p.id} data-reveal style={{ "--d": `${(i % 3) * 0.08}s` } as CSSProperties}>
            <button
              type="button"
              onClick={(e) => open(p, e)}
              className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left text-inherit"
              aria-label={`${social.open}: ${p.title}${p.kind === "carousel" ? `, carousel of ${p.slides.length} slides` : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.thumb}
                alt=""
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => {
          setPost(null);
          opener.current?.focus();
        }}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={onKey}
        aria-label={post?.title ?? social.heading}
        className="on-dark m-auto max-h-none w-[min(92vw,560px)] max-w-none overflow-visible bg-transparent p-0 text-ink-dark backdrop:bg-black/85"
      >
        {post && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="mono text-muted-dark">
                {post.title}
                {post.slides.length > 1 && ` · ${index + 1} / ${post.slides.length}`}
              </span>
              <button type="button" onClick={() => dialog.current?.close()} className="mono cursor-pointer border border-hairline-dark bg-black px-3 py-2 text-ink-dark">
                {social.close}
              </button>
            </div>
            <div className="relative">
              <div
                ref={strip}
                onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
                className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{ maxHeight: "78svh" }}
              >
                {post.slides.map((s) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={s.src} src={s.src} alt={s.alt} width={1080} height={1350} decoding="async" className="aspect-[4/5] w-full shrink-0 snap-center object-contain" style={{ maxHeight: "78svh" }} />
                ))}
              </div>
              {post.slides.length > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} aria-label={social.prev} disabled={index === 0} className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center bg-black/75 text-ink-dark disabled:opacity-30">
                    ←
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label={social.next} disabled={index === post.slides.length - 1} className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center bg-black/75 text-ink-dark disabled:opacity-30">
                    →
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

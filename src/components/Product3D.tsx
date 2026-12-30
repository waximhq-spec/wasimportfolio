"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Three live 3D bottles (three.js). The library and the model load only when the card is
 * near the screen. The poster shows while loading, without WebGL, or if loading fails.
 */
export function Product3D({ model, poster, alt, labels = false }: { model: string; poster: string; alt: string; labels?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let dispose: (() => void) | undefined;
    let dead = false;
    const hasGL = (() => {
      try {
        return !!document.createElement("canvas").getContext("webgl2");
      } catch {
        return false;
      }
    })();
    if (!hasGL) return;

    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const { createTrio } = await import("@/lib/bottle-trio.js");
        if (dead) return;
        const v = createTrio(el, model, { labels, onReady: () => setReady(true) });
        dispose = v.dispose;
        el.addEventListener("bottle-failed", () => setReady(false));
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => {
      dead = true;
      io.disconnect();
      dispose?.();
    };
  }, [model, labels]);

  return (
    <div ref={box} className="relative aspect-video w-full overflow-hidden" style={{ touchAction: "pan-y" }}>
      {!ready && <Image src={poster} alt={alt} fill sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" />}
    </div>
  );
}

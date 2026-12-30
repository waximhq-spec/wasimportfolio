"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Pre-rendered turn of three perfume bottles. The frames are real renders (Blender); the pointer
 * scrubs through them: mouse position over the picture, or a finger drag on touch screens.
 * Frames load only when the block is near the screen. The middle frame shows until then.
 */
export function BottleTurn({
  dir,
  count,
  alt,
}: {
  dir: string; // e.g. "/3d/turn"  -> /3d/turn/f_00.webp ...
  count: number;
  alt: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const mid = (count - 1) / 2;
  const url = (i: number) => `${dir}/f_${String(i).padStart(2, "0")}.webp`;

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let dead = false;
    let imgs: HTMLImageElement[] = [];
    let target = mid;
    let pos = mid;
    let raf = 0;
    let dragging = false;
    let startX = 0;
    let startT = 0;

    const draw = () => {
      const a = Math.floor(pos);
      const b = Math.min(count - 1, a + 1);
      const t = pos - a;
      const A = imgs[a];
      const B = imgs[b];
      if (!A?.complete || !A.naturalWidth) return;
      if (cv.width !== A.naturalWidth) {
        cv.width = A.naturalWidth;
        cv.height = A.naturalHeight;
      }
      ctx.globalAlpha = 1;
      ctx.drawImage(A, 0, 0);
      if (t > 0.02 && B?.complete && B.naturalWidth) {
        ctx.globalAlpha = t;
        ctx.drawImage(B, 0, 0);
      }
    };
    const tick = () => {
      raf = 0;
      pos += (target - pos) * 0.22;
      if (Math.abs(target - pos) < 0.01) pos = target;
      draw();
      if (pos !== target) raf = requestAnimationFrame(tick);
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const clamp = (v: number) => Math.max(0, Math.min(count - 1, v));

    const onMove = (e: PointerEvent) => {
      if (!imgs.length) return;
      const r = el.getBoundingClientRect();
      if (e.pointerType === "mouse") {
        target = clamp(((e.clientX - r.left) / r.width) * (count - 1));
      } else if (dragging) {
        target = clamp(startT + ((e.clientX - startX) / r.width) * (count - 1) * 1.4);
      }
      go();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      dragging = true;
      startX = e.clientX;
      startT = target;
      el.setPointerCapture(e.pointerId);
    };
    const onUp = () => {
      dragging = false;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        target = mid;
        go();
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let loaded = 0;
        imgs = Array.from({ length: count }, (_, i) => {
          const im = new Image();
          im.decoding = "async";
          im.onload = () => {
            loaded++;
            if (dead) return;
            if (i === Math.round(mid)) draw();
            if (loaded === count) setReady(true);
          };
          im.src = url(i);
          return im;
        });
        draw();
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      dead = true;
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dir, count]);

  return (
    <div
      ref={box}
      className="relative aspect-video w-full cursor-ew-resize select-none overflow-hidden bg-[#16110d]"
      style={{ touchAction: "pan-y" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url(Math.round(mid))} alt={alt} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <canvas ref={canvas} aria-hidden className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`} />
      <span className="mono pointer-events-none absolute bottom-3 left-4 text-[#F2F2F0]/70">
        <span className="[@media(pointer:coarse)]:hidden">Move your cursor to turn</span>
        <span className="hidden [@media(pointer:coarse)]:inline">Drag to turn</span>
      </span>
    </div>
  );
}

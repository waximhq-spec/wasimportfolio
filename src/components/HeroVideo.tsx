"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The 14-second "Three Seconds" promo, looping silently in the hero. Starts muted (browsers require it),
 * with a sound switch. With reduced motion it waits on the poster until the visitor presses play.
 */
export function HeroVideo({
  src,
  poster,
  label = "Fourteen second promo: one post lights up and stops the scroll. You get 3 seconds. Use them.",
  className = "aspect-video",
}: {
  src: string;
  poster: string;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCalm(reduce);
    setPlaying(!v.paused); // autoplay can start before React attaches onPlay
    if (reduce) return;
    // Pause when scrolled away
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play().catch(() => {});
  };
  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <video
        ref={ref}
        className="size-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        autoPlay={!calm}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={togglePlay}
      />
      <div className="absolute right-2.5 bottom-2.5 flex gap-2">
        <button type="button" onClick={togglePlay} className="mono bg-paper px-3 py-2 text-ink" aria-label={playing ? "Pause video" : "Play video"}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={toggleSound} className="mono bg-paper px-3 py-2 text-ink" aria-label={muted ? "Turn sound on" : "Turn sound off"}>
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
    </div>
  );
}

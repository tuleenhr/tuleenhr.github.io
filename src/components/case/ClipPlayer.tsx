"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { caseStudyLabels as L, type Clip } from "@/content";

/**
 * A short silent loop: muted, inline, and playing only while it's on screen. A button pauses and resumes
 * it. With reduced motion it never autoplays: the poster shows until the visitor presses play.
 */
function useLoop() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) userPaused.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return { video, playing, setPlaying, toggle };
}

type Loop = ReturnType<typeof useLoop>;

function Video({ clip, loop, className, style }: { clip: Clip; loop: Loop; className: string; style?: CSSProperties }) {
  const { video, setPlaying } = loop;
  return (
    <video
      ref={video}
      muted
      playsInline
      loop
      preload="metadata"
      poster={clip.poster}
      width={clip.width}
      height={clip.height}
      aria-label={clip.label}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      className={className}
      style={style}
    >
      {clip.webm && <source src={clip.webm} type="video/webm" />}
      <source src={clip.mp4} type="video/mp4" />
    </video>
  );
}

function Toggle({ loop, name, className }: { loop: Loop; name?: string; className: string }) {
  const { playing, toggle } = loop;
  // `relative` comes from the caller or here: it keeps the hidden label inside the button, so it can't widen the page.
  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-fg/85 text-white shadow-md ${className}`}
    >
      {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
      <span className="sr-only">
        {playing ? L.pause : L.play}
        {name && `: ${name}`}
      </span>
    </button>
  );
}

/** A desktop recording, with its button over the corner. */
export function ClipPlayer({ clip, className = "" }: { clip: Clip; className?: string }) {
  const loop = useLoop();
  return (
    <div className={`relative overflow-hidden rounded-[14px] bg-white ring-1 ring-hair ${className}`}>
      <Video clip={clip} loop={loop} className="block h-auto w-full" />
      <Toggle loop={loop} className="absolute bottom-2.5 left-2.5 size-10" />
    </div>
  );
}

/** A phone loop in a drawn phone. The button sits under it, beside the caption, so it never covers the screen. */
export function PhoneClip({
  clip,
  name,
  caption,
  className = "",
}: {
  clip: Clip;
  name: string;
  caption?: ReactNode;
  className?: string;
}) {
  const loop = useLoop();
  return (
    <figure className={className}>
      <div
        className="bg-[#1a1815] p-[2.2%] shadow-[0_30px_60px_-30px_rgb(43_30_80/0.5)]"
        style={{ borderRadius: "12.5% / 5.9%" }}
      >
        <Video clip={clip} loop={loop} className="block h-auto w-full" style={{ borderRadius: "11.6% / 5.4%" }} />
      </div>
      <figcaption className="mt-3 flex items-center gap-3">
        <Toggle loop={loop} name={name} className="relative size-11" />
        {caption && <div className="min-w-0">{caption}</div>}
      </figcaption>
    </figure>
  );
}

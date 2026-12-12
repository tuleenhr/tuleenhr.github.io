"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { caseStudyLabels as L, type Clip } from "@/content";

/**
 * A short silent screen recording: muted, inline, looping, and playing only while it's on screen. A
 * button pauses and resumes it. With reduced motion it never autoplays: the poster shows until the
 * visitor presses play.
 */
export function ClipPlayer({ clip, className = "" }: { clip: Clip; className?: string }) {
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

  return (
    <div className={`relative overflow-hidden rounded-[14px] bg-white ring-1 ring-hair ${className}`}>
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
        className="block h-auto w-full"
      >
        <source src={clip.webm} type="video/webm" />
        <source src={clip.mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-2.5 left-2.5 inline-flex size-10 items-center justify-center rounded-full bg-fg/85 text-white shadow-md"
      >
        {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        <span className="sr-only">{playing ? L.pause : L.play}</span>
      </button>
    </div>
  );
}

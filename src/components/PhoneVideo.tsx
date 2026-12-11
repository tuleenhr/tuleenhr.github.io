"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { kbtVideo } from "@/content";
import { SCROLL_END, SCROLL_START } from "@/lib/scrollToTarget";
import { PhoneFrame } from "./PhoneFrame";

/**
 * KBT demo in a CSS phone frame. Plays muted and looped once it scrolls into view,
 * except with prefers-reduced-motion, where it shows the poster and a play button.
 * (Playback is started from JS rather than the autoplay attribute, because autoplay
 * makes the browser download the whole video on page load, even below the fold.)
 * The poster (a real frame, 34 KB) is attached from the start, so the phone never shows an
 * empty screen: not on a slow connection, a jump to the section or before the first frame.
 */
export function PhoneVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) {
      v.pause();
      v.currentTime = 0;
      // Syncing UI to a browser preference that's only readable after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReduced(true);
    }
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    // A dropped connection can fail the first load ("no supported source"). Retry once; if that
    // fails too, the poster frame stays on screen, so the phone never shows an empty or broken screen.
    let retried = false;
    const onError = () => {
      if (retried) return;
      retried = true;
      const wasWanted = !isReduced && !userPaused.current;
      v.load();
      if (wasWanted && visible()) v.play().catch(() => {});
    };
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("error", onError);
    setPlaying(!v.paused);

    // Play only while on screen (and never on its own with reduced motion or after a manual pause).
    // During a programmatic scroll it stays paused, then resumes if it ends up visible.
    let scrolling = false;
    const visible = () => {
      const r = v.getBoundingClientRect();
      return r.bottom > r.height * 0.25 && r.top < window.innerHeight - r.height * 0.25;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!scrolling && !isReduced && !userPaused.current && v.paused) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    const onScrollStart = () => {
      scrolling = true;
      if (!visible() && !v.paused) v.pause();
    };
    const onScrollEnd = () => {
      scrolling = false;
      if (visible()) {
        if (!isReduced && !userPaused.current && v.paused) v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    };
    window.addEventListener(SCROLL_START, onScrollStart);
    window.addEventListener(SCROLL_END, onScrollEnd);
    io.observe(v);
    return () => {
      window.removeEventListener(SCROLL_START, onScrollStart);
      window.removeEventListener(SCROLL_END, onScrollEnd);
      io.disconnect();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("error", onError);
    };
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  }

  const showOverlay = reduced && !playing;

  return (
    <div className={`mx-auto w-[min(72vw,260px)] ${className}`}>
      <PhoneFrame screenStyle={{ aspectRatio: "384 / 848" }}>
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          src={kbtVideo.src}
          poster={kbtVideo.poster}
          aria-label={kbtVideo.label}
          muted
          loop
          playsInline
          preload="metadata"
        />
        {showOverlay && (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 flex items-center justify-center bg-fg/20"
            aria-label="Play the KBT demo video"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-accent text-fg shadow-lg">
              <Play className="size-7 translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        )}
      </PhoneFrame>

      {/* Centred under the phone so it never covers the frame or the screen. */}
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={toggle}
          // Hidden (but keeps its space) while the big play overlay is showing.
          className={`inline-flex items-center gap-2 rounded-full border border-fg/20 bg-white px-4 py-1.5 text-sm font-semibold text-fg hover:border-fg/50 ${
            showOverlay ? "invisible" : ""
          }`}
          // Accessible name starts with the visible text (WCAG label-in-name).
          aria-label={playing ? "Pause demo video" : "Play demo video"}
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          {playing ? "Pause demo" : "Play demo"}
        </button>
      </div>
    </div>
  );
}

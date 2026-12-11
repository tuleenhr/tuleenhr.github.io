"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SCROLL_END, SCROLL_START } from "@/lib/scrollToTarget";

/**
 * Adds data-in to every [data-reveal] element the first time it scrolls into view (including
 * ones added later by a client-side navigation), and honours #hash targets on page load.
 */
export function RevealObserver() {
  const pathname = usePathname();

  // Arriving from another page at /#section: the browser's own jump gets lost
  // during hydration, so scroll to the target once the page is ready.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  // One long-lived observer for the whole visit. Sections are picked up whenever they enter the DOM
  // (a MutationObserver), not only when the path changes: after a client-side navigation back to a
  // page, its sections can mount after the path-change effect has run, and were left at opacity 0.
  useEffect(() => {
    // Tells the inline script in layout.tsx that reveals are running. Without it (scripts failed to
    // load), that script removes .js after 3s, so hidden sections show instead of staying at opacity 0.
    document.documentElement.setAttribute("data-reveal-ready", "");
    const pending = new Set<HTMLElement>();
    // Paused while scrollToTarget runs, so sections don't fade in one after another mid-jump.
    let paused = false;
    let io: IntersectionObserver | null = null;

    const show = (el: HTMLElement) => {
      el.setAttribute("data-in", "");
      pending.delete(el);
      io?.unobserve(el);
    };
    const showInstantly = (el: HTMLElement) => {
      el.style.transition = "none";
      show(el);
      requestAnimationFrame(() => requestAnimationFrame(() => el.style.removeProperty("transition")));
    };

    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (paused) return;
          for (const entry of entries) if (entry.isIntersecting) show(entry.target as HTMLElement);
        },
        // Positive bottom margin: start the reveal just before the element scrolls into view.
        { threshold: 0, rootMargin: "0px 0px 15% 0px" },
      );
    }

    // A fast scroll or an anchor jump can carry an element from below the viewport to above it
    // between two frames, so the observer never sees it intersect. Sweep for anything that has
    // reached the viewport (or is above it).
    const sweep = () => {
      if (paused) return;
      for (const el of [...pending]) if (el.getBoundingClientRect().top < window.innerHeight * 1.15) show(el);
    };

    const collect = () => {
      for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])")) {
        if (pending.has(el)) continue;
        if (!io) {
          show(el);
          continue;
        }
        pending.add(el);
        io.observe(el);
      }
      // Drop elements that left the page (navigated away from).
      for (const el of [...pending]) if (!el.isConnected) pending.delete(el);
      sweep();
    };

    let frame = 0;
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          collect();
        });
    };
    collect();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    const onScroll = () => {
      if (pending.size) schedule();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // After a programmatic scroll: everything above and on screen appears at once (no fade);
    // anything further down keeps its normal reveal.
    const onStart = () => {
      paused = true;
    };
    const onEnd = () => {
      paused = false;
      for (const el of [...pending]) if (el.getBoundingClientRect().top < window.innerHeight) showInstantly(el);
    };
    window.addEventListener(SCROLL_START, onStart);
    window.addEventListener(SCROLL_END, onEnd);

    return () => {
      io?.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(SCROLL_START, onStart);
      window.removeEventListener(SCROLL_END, onEnd);
    };
  }, []);

  return null;
}

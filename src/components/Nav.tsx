"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SCROLL_END, SCROLL_START } from "@/lib/scrollToTarget";
import { nav, site } from "@/content";
import { ButtonLink } from "./ButtonLink";
import { ResumeMenu } from "./ResumeMenu";

/**
 * Compact light nav. On the home page it underlines the section in view. It shrinks a little (and gets
 * its bottom line) once the page scrolls; the availability dot by the name shows once the hero (which
 * says the same thing) is out of sight, and on every other page. With `progress` (case studies), a thin
 * line along its bottom edge fills as you read.
 */
export function Nav({ home = false, progress = false }: { home?: boolean; progress?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(!home);
  const meter = useRef<HTMLDivElement>(null);
  // The section last picked from the nav. It stays underlined while it's on the line, even where
  // two sections share a row (About and Journey from 768px), until the visitor scrolls it away.
  const chosen = useRef<string | null>(null);
  // One underline that slides to the active link (desktop). `jump` skips the slide when it first
  // appears, so it doesn't sweep in from the left edge.
  const links = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ x: number; y: number; w: number; jump: boolean } | null>(null);

  useEffect(() => {
    if (!home) return;
    let frame = 0;
    let programmatic = false;
    // The active section is the one crossing a line 40% down the viewport. When several cross it (About
    // sits inside the Work area), the one picked from the nav wins, otherwise the innermost (smallest).
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const hits = nav.links
        .map((l) => ({ id: l.id, r: document.getElementById(l.id)?.getBoundingClientRect() }))
        .filter((h): h is { id: string; r: DOMRect } => !!h.r && h.r.top <= line && h.r.bottom > line)
        .sort((x, y) => x.r.height - y.r.height);
      const crossing = hits.map((h) => h.id);
      if (chosen.current && !crossing.includes(chosen.current) && !programmatic) chosen.current = null;
      setActive(chosen.current && crossing.includes(chosen.current) ? chosen.current : (crossing[0] ?? null));
    };
    const onStart = () => {
      programmatic = true;
    };
    const onEnd = () => {
      programmatic = false;
      update();
    };
    window.addEventListener(SCROLL_START, onStart);
    window.addEventListener(SCROLL_END, onEnd);
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener(SCROLL_START, onStart);
      window.removeEventListener(SCROLL_END, onEnd);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const measure = () => {
      const ul = links.current;
      const a = active ? ul?.querySelector<HTMLElement>(`a[data-id="${active}"]`) : null;
      if (!ul || !a) return setBar((b) => (b ? { ...b, w: 0 } : null));
      const u = ul.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      setBar((b) => ({ x: r.left - u.left, y: r.bottom - u.top + 1, w: r.width, jump: !b || b.w === 0 }));
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (home) {
        const title = document.getElementById("hero-title");
        setPastHero(!!title && title.getBoundingClientRect().bottom < 64);
      }
      if (progress && meter.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        meter.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [home, progress]);

  const hrefFor = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    // Same container as every section (px-4/sm:px-8 outside, max-w-[1344px] inside) so the wordmark lines up with content.
    <header
      className={`theme-light sticky top-0 z-50 border-b bg-page/90 px-5 backdrop-blur-md transition-colors sm:px-8 xl:px-12 ${
        scrolled || open ? "border-hair" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-[1344px] items-center justify-between gap-4 motion-safe:transition-[height] motion-safe:duration-200 ${
          scrolled ? "h-[52px]" : "h-16"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="text-[17px] font-bold tracking-[-0.01em] whitespace-nowrap">
            {site.name}
          </Link>
          {/* Availability, once the hero's own line is out of sight: a dot, with the words from 1024px. */}
          <span
            aria-hidden={!pastHero}
            title={nav.status}
            className={`hidden items-center gap-1.5 rounded-full bg-white px-2 py-1 text-[12.5px] font-semibold whitespace-nowrap text-[#2f6b4c] shadow-[var(--shadow-rest)] transition-opacity duration-300 sm:inline-flex lg:px-2.5 ${
              pastHero ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-go shadow-[0_0_0_3px_rgb(52_199_123/0.18)]" />
            <span className="sr-only lg:not-sr-only">{nav.statusShort}</span>
          </span>
        </div>

        <ul ref={links} className="relative hidden items-center gap-7 md:flex">
          {nav.links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={hrefFor(l.id)}
                  data-id={l.id}
                  onClick={() => {
                    chosen.current = l.id;
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors hover:text-fg ${
                    isActive ? "text-fg" : "text-fg-2"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
          {bar && (
            <li
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 left-0 h-[2px] rounded-full bg-accent ${
                bar.jump ? "" : "motion-safe:transition-[translate,width,opacity] motion-safe:duration-300 motion-safe:ease-out"
              } ${bar.w ? "opacity-100" : "opacity-0"}`}
              style={{ translate: `${bar.x}px ${bar.y}px`, width: bar.w || undefined }}
            />
          )}
          <li>
            <ResumeMenu label={nav.resume} variant="nav" />
          </li>
        </ul>

        <div className="flex items-center gap-4">
          {/* On phones the open menu has its own Contact button, so this one steps aside. */}
          <span className={open ? "max-md:hidden" : ""}>
            <ButtonLink href={hrefFor(nav.cta.id)} size="sm" variant="primary">
              {nav.cta.label}
            </ButtonLink>
          </span>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-hair bg-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.menu.close : nav.menu.open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="mobile-menu -mx-5 border-t border-hair px-5 sm:-mx-8 sm:px-8 md:hidden">
        <ul className="mx-auto max-w-[1344px] py-2">
          {nav.links.map((l) => (
            <li key={l.id}>
              <a
                href={hrefFor(l.id)}
                onClick={() => {
                  chosen.current = l.id;
                  setOpen(false);
                }}
                className="flex items-center justify-between py-3 text-2xl font-bold tracking-[-0.02em]"
              >
                {l.label}
                {active === l.id && <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-accent" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="mx-auto grid max-w-[1344px] gap-3 border-t border-hair py-4">
          <div className="grid grid-cols-2 gap-2">
            {site.resumes.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-center gap-1 rounded-full border border-fg/25 bg-white px-2 text-[13px] font-semibold whitespace-nowrap"
              >
                {r.label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            ))}
          </div>
          <a
            href={hrefFor(nav.cta.id)}
            onClick={() => {
              chosen.current = null;
              setOpen(false);
            }}
            className="flex min-h-12 items-center justify-center rounded-full bg-fg text-base font-semibold text-page"
          >
            {nav.cta.label}
          </a>
          <p className="flex items-center justify-center gap-2 pt-1 text-sm text-fg-2">
            <span aria-hidden="true" className="size-2 rounded-full bg-go" />
            {nav.status}
          </p>
        </div>
      </div>

      {progress && (
        <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[2px]">
          <div ref={meter} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
        </div>
      )}
    </header>
  );
}

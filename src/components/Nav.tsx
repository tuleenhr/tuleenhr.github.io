"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/content";
import { ButtonLink } from "./ButtonLink";
import { ResumeMenu } from "./ResumeMenu";

/** Compact light nav. On the home page it underlines the section in view. */
export function Nav({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!home) return;
    let frame = 0;
    // The active section is the one crossing a line 40% down the viewport.
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const l of nav.links) {
        const r = document.getElementById(l.id)?.getBoundingClientRect();
        if (r && r.top <= line && r.bottom > line) current = l.id;
      }
      setActive(current);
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
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const hrefFor = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    // Same container as every section (px-4/sm:px-8 outside, max-w-[1344px] inside) so the wordmark lines up with content.
    <header className="theme-light sticky top-0 z-50 border-b border-hair bg-page/90 px-5 backdrop-blur-md sm:px-8 xl:px-12">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1344px] items-center justify-between gap-4">
        <Link href="/" className="text-[17px] font-bold tracking-[-0.01em]">
          {site.name}
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {nav.links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={hrefFor(l.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors hover:text-fg ${
                    isActive ? "text-fg" : "text-fg-2"
                  }`}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[3px] h-[2px] rounded-full bg-accent transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
          <li>
            <ResumeMenu label={nav.resume} variant="nav" />
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <p className="hidden items-center gap-2 text-[13px] text-fg-2 xl:flex">
            <span aria-hidden="true" className="size-2 rounded-full bg-go shadow-[0_0_0_3px_rgb(52_199_123/0.18)]" />
            {nav.status}
          </p>
          <ButtonLink href={hrefFor(nav.cta.id)} size="sm" variant="primary">
            {nav.cta.label}
          </ButtonLink>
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

      <div id="mobile-menu" hidden={!open} className="-mx-5 border-t border-hair px-5 sm:-mx-8 sm:px-8 md:hidden">
        <ul className="mx-auto max-w-[1344px] py-2">
          {nav.links.map((l) => (
            <li key={l.id}>
              <a
                href={hrefFor(l.id)}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3 text-xl font-bold tracking-[-0.01em]"
              >
                {l.label}
                {active === l.id && <span aria-hidden="true" className="h-[2px] w-5 rounded-full bg-accent" />}
              </a>
            </li>
          ))}
          {site.resumes.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3 text-base font-medium text-fg-2"
              >
                {r.label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mx-auto flex max-w-[1344px] items-center gap-2 border-t border-hair py-4 text-sm text-fg-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-go" />
          {nav.status}
        </p>
      </div>
    </header>
  );
}

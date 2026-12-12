"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { site } from "@/content";

type GoatCounter = { count?: (o: { path: string; title?: string; event?: boolean }) => void };

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

/** Tuleen's own machine: never counted. */
const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost)$/;

let ready: Promise<void> | null = null;

/**
 * Loads GoatCounter's script once, on the live site only: not on localhost, and not until a site code is
 * set in content.ts. It's told not to count on load (no_onload), so every page view, the first one
 * included, is counted from <Analytics /> below, client-side navigations too. No cookies.
 */
function load(): Promise<void> | null {
  const code = site.goatcounter;
  if (!code || LOCAL_HOST.test(window.location.hostname)) return null;
  ready ??= new Promise((resolve) => {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
    s.dataset.goatcounterSettings = JSON.stringify({ no_onload: true });
    s.onload = () => resolve();
    document.head.appendChild(s);
  });
  return ready;
}

function count(path: string, event = false) {
  load()?.then(() => window.goatcounter?.count?.(event ? { path, title: path, event: true } : { path }));
}

/**
 * Counts a page view on every route (/, /kbt/, /fiddlie/, the 404), on first load and on client-side
 * navigation, and counts clicks on anything marked data-track="name" as an event of that name (résumé
 * downloads, the live KBT link). One listener for the whole page, so menus that render later work too.
 */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    count(pathname);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-track]");
      const name = el?.getAttribute("data-track");
      if (name) count(name, true);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

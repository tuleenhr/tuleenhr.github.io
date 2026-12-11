"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { caseStudyLabels as L } from "@/content";

/**
 * A row of cards that swipes on phones and becomes a grid from 768px.
 *
 * Below 768px: a horizontal scroll-snap row (the next card peeks in) with a counter and prev/next
 * buttons above it. From 768px: a plain grid laid out by `gridClassName`; the controls are hidden.
 * `bleedClassName` pulls the row out to the screen edges on phones, matching the parent's padding.
 */
export function SwipeRow({
  items,
  label,
  gridClassName,
  bleedClassName = "-mx-5 px-5 scroll-px-5 sm:-mx-8 sm:px-8 sm:scroll-px-8",
  itemClassName = "w-[calc(100%-2.5rem)]",
  tone = "text-fg-2",
}: {
  items: { key: string; node: ReactNode }[];
  /** Accessible name for the list. */
  label: string;
  gridClassName: string;
  bleedClassName?: string;
  /** Card width on phones. */
  itemClassName?: string;
  /** Colour of the counter. */
  tone?: string;
}) {
  const row = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const onScroll = () => {
      const start = snapStart(el);
      const offsets = [...el.children].map((c) => Math.abs(c.getBoundingClientRect().left - start));
      setActive(offsets.indexOf(Math.min(...offsets)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(i: number) {
    const el = row.current;
    const card = el?.children[i];
    if (!el || !card) return;
    el.scrollBy({ left: card.getBoundingClientRect().left - snapStart(el), behavior: "smooth" });
  }

  const button =
    "flex size-11 items-center justify-center rounded-full border border-fg/25 bg-white text-fg disabled:opacity-35";
  return (
    <div>
      <div className="mb-4 flex items-center justify-between md:hidden">
        <p className={`font-mono text-sm ${tone}`} aria-live="polite">
          {active + 1} / {items.length}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={L.prevStep} className={button}>
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === items.length - 1}
            aria-label={L.nextStep}
            className={button}
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <ol
        ref={row}
        aria-label={label}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 ${bleedClassName} ${gridClassName}`}
      >
        {items.map((it) => (
          <li key={it.key} className={`shrink-0 snap-start md:w-auto ${itemClassName}`}>
            {it.node}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Screen x where a snapped card starts: the row's left edge plus its padding. */
function snapStart(row: HTMLElement) {
  return row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).paddingLeft);
}

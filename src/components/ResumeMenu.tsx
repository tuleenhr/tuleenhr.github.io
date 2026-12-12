"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content";

/**
 * "Résumé" with a small menu: the US résumé (Letter) first, then the UK CV (A4). Restored from the
 * round-1 ResumeMenu. Opens on click or tap, Enter, Space or ArrowDown; focus moves into the menu and the
 * arrow keys move between options; Escape, a click outside, Tab or choosing an option closes it. The menu
 * is placed so it stays on screen.
 */
/** Menu width in px (fixed, so it can be placed before it renders). */
const MENU_W = 224;

export function ResumeMenu({
  label,
  variant,
  onSelect,
}: {
  label: string;
  /** button: outline button on the dark Contact band. light: outline button on light sections.
   *  nav: compact nav item. link: footer link. menu: full-width button in the phone menu. */
  variant: "button" | "light" | "nav" | "link" | "menu";
  /** Called after an option is chosen (the phone menu closes itself). */
  onSelect?: () => void;
}) {
  const [open, setOpen] = useState(false);
  /** The menu's left edge relative to the trigger, worked out when it opens. */
  const [left, setLeft] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    items.current[0]?.focus();
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Place the menu before it opens, from the trigger's position and the page width (measured while
  // nothing overflows): under the trigger's left edge, or its right edge for the nav and footer, then
  // pulled inside the screen with a 12px margin.
  function openMenu() {
    const t = trigger.current?.getBoundingClientRect();
    if (t) {
      const vw = document.documentElement.clientWidth;
      const edge = 12;
      const want = variant === "nav" || variant === "link" ? t.right - MENU_W : t.left;
      const x = Math.min(Math.max(want, edge), vw - edge - MENU_W);
      setLeft(x - t.left);
    }
    setOpen(true);
  }

  function close() {
    setOpen(false);
  }

  function onMenuKey(e: React.KeyboardEvent) {
    const n = site.resumes.length;
    const i = items.current.findIndex((el) => el === document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      items.current[(i + (e.key === "ArrowDown" ? 1 : n - 1)) % n]?.focus();
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      items.current[e.key === "Home" ? 0 : n - 1]?.focus();
    } else if (e.key === "Tab") {
      close();
    }
  }

  const chevron = <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />;
  // The button variants lift their inner face only (see .btn / .btn-face in globals.css).
  const asButton = variant === "button" || variant === "light";
  const triggerCls = asButton
    ? "btn group inline-flex rounded-full"
    : {
        nav: "inline-flex items-center gap-1 rounded-full px-1 py-1 text-sm font-medium text-fg-2 hover:text-fg aria-expanded:text-fg",
        link: "inline-flex items-center gap-1 font-semibold decoration-accent decoration-[3px] underline-offset-[5px] hover:underline aria-expanded:underline",
        menu: "flex min-h-11 w-full items-center justify-center gap-1 rounded-full border border-fg/25 bg-white px-4 text-[15px] font-semibold",
      }[variant];
  const faceCls =
    variant === "light"
      ? "btn-face inline-flex items-center gap-2 rounded-full border border-fg/25 bg-white/60 px-6 py-3 font-semibold text-fg group-hover:border-fg/60 group-hover:bg-white"
      : "btn-face inline-flex items-center gap-2 rounded-full border border-[#faf8f5]/60 px-4 py-3 text-[15px] font-semibold text-[#faf8f5] group-hover:border-[#faf8f5]";
  // Opens upward where the trigger sits near the bottom of its area (Contact band, footer). In the phone
  // menu it spans the menu's width; elsewhere it's placed by `left`.
  const menuPos = {
    button: "bottom-full mb-2",
    link: "bottom-full mb-2",
    nav: "top-full mt-3",
    light: "top-full mt-2",
    menu: "top-full right-0 left-0 mt-2",
  }[variant];
  const placed = variant !== "menu";

  return (
    <div ref={wrap} className={`relative ${variant === "menu" ? "flex" : "inline-flex"}`}>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            openMenu();
          }
        }}
        className={triggerCls}
      >
        {asButton ? (
          <span className={faceCls}>
            {label}
            {chevron}
          </span>
        ) : (
          <>
            {label}
            {chevron}
          </>
        )}
      </button>
      {open && (
        <ul
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKey}
          style={placed ? { left, width: MENU_W } : undefined}
          className={`absolute z-50 rounded-2xl border border-hair bg-white p-1.5 text-left text-fg shadow-[0_18px_40px_-20px_rgb(20_19_23/0.35)] [--focus:#5b4bb7] ${menuPos}`}
        >
          {site.resumes.map((r, i) => (
            <li key={r.href} role="none">
              <a
                ref={(el) => {
                  items.current[i] = el;
                }}
                role="menuitem"
                href={r.href}
                data-track={r.track}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  close();
                  onSelect?.();
                }}
                className="flex min-h-11 items-center justify-between gap-4 rounded-xl px-3 py-2 text-[15px] font-semibold hover:bg-wash focus:bg-wash"
              >
                {r.label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

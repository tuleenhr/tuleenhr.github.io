"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content";

/**
 * "Résumé" menu with the UK CV and the US résumé. Opens on click, Enter or Space
 * (or ArrowDown); arrow keys move between options; Escape or a click outside closes it.
 */
export function ResumeMenu({
  label,
  variant,
}: {
  label: string;
  /** button: outline button on the dark Contact band. link: footer link. light: outline button on light
   *  sections. nav: compact nav item. The menu itself is the same white card for all of them. */
  variant: "button" | "link" | "light" | "nav";
}) {
  const [open, setOpen] = useState(false);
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

  function onMenuKey(e: React.KeyboardEvent) {
    const i = items.current.findIndex((el) => el === document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = site.resumes.length;
      items.current[(i + (e.key === "ArrowDown" ? 1 : n - 1)) % n]?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  // The button variant lifts its inner face only (see .btn / .btn-face in globals.css).
  const asButton = variant === "button" || variant === "light";
  const triggerCls = asButton
    ? "btn group inline-flex rounded-full"
    : variant === "nav"
      ? "inline-flex items-center gap-1 rounded-full px-1 py-1 text-sm font-medium text-fg-2 hover:text-fg aria-expanded:text-fg"
      : "inline-flex items-center gap-1 font-semibold decoration-accent decoration-[3px] underline-offset-[5px] hover:underline aria-expanded:underline";
  const faceCls =
    variant === "light"
      ? "btn-face inline-flex items-center gap-2 rounded-full border border-fg/25 bg-white/60 px-6 py-3 font-semibold text-fg group-hover:border-fg/60 group-hover:bg-white"
      : "btn-face inline-flex items-center gap-2 rounded-full border border-[#faf8f5]/60 px-4 py-3 text-[15px] font-semibold text-[#faf8f5] group-hover:border-[#faf8f5]";
  const menuPos =
    variant === "link"
      ? "right-0 bottom-full mb-2"
      : variant === "nav"
        ? "top-full right-0 mt-3"
        : variant === "button"
          ? "bottom-full left-0 mb-2"
          : "top-full left-0 mt-2";

  return (
    <div ref={wrap} className="relative inline-flex">
      <button
        ref={trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={triggerCls}
      >
        {asButton ? (
          <span className={faceCls}>
            {label}
            <ChevronDown className={`size-4 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </span>
        ) : (
          <>
            {label}
            <ChevronDown className={`size-4 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </>
        )}
      </button>
      {open && (
        <ul
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKey}
          className={`absolute z-40 min-w-[13rem] rounded-2xl border border-hair bg-white p-1.5 text-fg shadow-[0_18px_40px_-20px_rgb(20_19_23/0.35)] [--focus:#5b4bb7] ${menuPos}`}
        >
          {site.resumes.map((r, i) => (
            <li key={r.href} role="none">
              <a
                ref={(el) => {
                  items.current[i] = el;
                }}
                role="menuitem"
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-4 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-wash focus:bg-wash"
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

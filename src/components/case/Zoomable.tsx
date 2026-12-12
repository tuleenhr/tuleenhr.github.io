"use client";

import { Maximize2, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { caseStudyLabels as L } from "@/content";

/**
 * A product screenshot you can open full screen. The inline picture (often a focused crop) is a button;
 * it opens a dialog with the full screen. In the dialog: click or tap the picture to zoom to its real
 * size (then scroll or pan), pinch-zoom works on phones, and Escape, the close button or a click outside
 * the picture closes it. Focus goes back to the picture that opened it.
 */
export function Zoomable({
  children,
  src,
  alt,
  width,
  compact = false,
  className = "",
}: {
  /** The inline picture. */
  children: ReactNode;
  /** The full screen shown in the viewer. */
  src: string;
  alt: string;
  width: number;
  /** Icon only, for small pictures. */
  compact?: boolean;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [zoomed, setZoomed] = useState(false);

  const open = () => {
    setZoomed(false);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={open}
        aria-label={`${L.enlarge}: ${alt}`}
        className={`group relative block w-full cursor-zoom-in text-left ${className}`}
      >
        {children}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute ${compact ? "right-1.5 bottom-1.5" : "right-2.5 bottom-2.5"} inline-flex items-center gap-1.5 rounded-full bg-fg/80 px-2.5 py-1 text-[12.5px] font-semibold text-white opacity-90 transition-opacity lg:px-2 lg:opacity-0 lg:group-hover:opacity-90 lg:group-focus-visible:opacity-90`}
        >
          <Maximize2 className="size-3.5" />
          {!compact && <span className="lg:hidden">{L.tapToEnlarge}</span>}
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => trigger.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[rgb(20_19_23/0.92)] p-0 text-white backdrop:bg-transparent"
      >
        <div
          className={`flex h-full w-full overflow-auto p-4 sm:p-10 ${zoomed ? "items-start justify-start" : "items-center justify-center"}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- the full-size original, only loaded when opened */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onClick={() => setZoomed((z) => !z)}
            style={zoomed ? { width: Math.max(width, 1200), maxWidth: "none" } : undefined}
            className={`rounded-[10px] bg-white ${zoomed ? "m-auto cursor-zoom-out" : "max-h-full max-w-full cursor-zoom-in object-contain"}`}
          />
        </div>
        <button
          type="button"
          onClick={close}
          autoFocus
          className="fixed top-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-white text-fg shadow-lg"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">{L.close}</span>
        </button>
      </dialog>
    </>
  );
}

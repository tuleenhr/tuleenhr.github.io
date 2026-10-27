"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { personal } from "@/content";

const G = personal.gallery;
const P = personal.photobooth;

/**
 * The photobooth strip opens a small gallery in a native <dialog> (focus is trapped and Escape
 * closes it for free). Arrow keys and the buttons move between photos; closing returns focus
 * to the strip.
 */
export function PhotoGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [i, setI] = useState(0);
  const n = G.photos.length;
  const photo = G.photos[i];

  const open = () => {
    setI(0);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const go = (d: number) => setI((x) => (x + d + n) % n);

  function onKey(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="group mt-5 flex cursor-zoom-in items-center gap-4 rounded-[14px] text-left"
      >
        <span className="w-[58px] shrink-0 -rotate-6 bg-white p-1.5 shadow-[0_14px_26px_-14px_rgb(43_40_48/0.55)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:-rotate-3 motion-reduce:transition-none">
          <Image src={P.image.src} alt={P.image.alt} width={P.image.width} height={P.image.height} sizes="58px" className="h-auto w-full" />
        </span>
        <span>
          <span className="block text-[15px] font-semibold">{P.title}</span>
          <span className="mt-0.5 block text-[14px] font-semibold text-accent-deep underline decoration-accent decoration-[1.5px] underline-offset-4">
            {P.open} ({n})
          </span>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="gallery-title"
        onKeyDown={onKey}
        onClose={() => trigger.current?.focus()}
        onClick={(e) => e.target === dialog.current && close()}
        className="gallery-dialog m-auto w-[min(92vw,720px)] rounded-[28px] bg-page p-0 text-fg backdrop:bg-[#1e1b22]/60"
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <h2 id="gallery-title" className="text-2xl font-bold tracking-[-0.03em]">
              {G.title}
            </h2>
            <button type="button" onClick={close} aria-label={G.close} className="flex size-11 items-center justify-center rounded-full border border-hair bg-white">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <figure className="mt-4">
            <div className="relative flex h-[min(62vh,560px)] items-center justify-center overflow-hidden rounded-[18px] bg-[#efece8]">
              <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 768px) 680px, 90vw" className="h-full w-auto object-contain" />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3">
              <span className="text-[15px]">
                <b>{photo.caption}</b> <span className="text-fg-2">· {i + 1} of {n}</span>
              </span>
              <span className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label={G.prev} className="flex size-11 items-center justify-center rounded-full border border-hair bg-white">
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label={G.next} className="flex size-11 items-center justify-center rounded-full border border-hair bg-white">
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </span>
            </figcaption>
          </figure>
        </div>
      </dialog>
    </>
  );
}

"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { personal } from "@/content";

const G = personal.gallery;
const P = personal.photobooth;

/**
 * The photobooth strip opens the gallery in a native <dialog> (focus is trapped and Escape closes it).
 * The dialog sizes itself to the photo, so portrait photos don't float in empty margins.
 * Arrow keys, the buttons or the thumbnails move between photos; closing returns focus to the strip.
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
      <button ref={trigger} type="button" onClick={open} aria-haspopup="dialog" className="group relative block cursor-zoom-in rounded-[16px] text-left">
        <Image
          src={P.image.src}
          alt={P.image.alt}
          width={P.image.width}
          height={P.image.height}
          sizes="(min-width: 1280px) 150px, (min-width: 768px) 20vw, 38vw"
          // Fixed shape and a neutral fill, so a failed load shows a quiet panel, never wrapped alt text.
          style={{ aspectRatio: `${P.image.width} / ${P.image.height}` }}
          className="h-auto w-full rounded-[16px] bg-[#e7e1d8] object-cover text-transparent transition-[filter] duration-200 group-hover:brightness-[1.04]"
        />
        <span className="absolute inset-x-2 bottom-2 rounded-full bg-white/92 px-2 py-1.5 text-center text-[12.5px] leading-tight font-semibold whitespace-nowrap text-fg shadow-sm backdrop-blur">
          {P.open} ({n})
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="gallery-title"
        onKeyDown={onKey}
        onClose={() => trigger.current?.focus()}
        onClick={(e) => e.target === dialog.current && close()}
        className="gallery-dialog m-auto max-w-[92vw] overflow-visible rounded-[20px] bg-page p-3 text-fg backdrop:bg-[#1e1b22]/70 sm:p-4"
      >
        <h2 id="gallery-title" className="sr-only">
          {G.title}
        </h2>
        <div className="relative">
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 768px) 520px, 88vw"
            className="block h-[min(70vh,640px)] w-auto max-w-full rounded-[12px] object-contain"
          />
          <button
            type="button"
            onClick={close}
            aria-label={G.close}
            className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 px-1">
          <p className="text-[15px]">
            <span className="font-semibold">{photo.caption}</span> <span className="text-fg-2">· {i + 1} of {n}</span>
          </p>
          <span className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label={G.prev} className="flex size-11 items-center justify-center rounded-full border border-hair bg-white">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={G.next} className="flex size-11 items-center justify-center rounded-full border border-hair bg-white">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </span>
        </div>
        <ul className="mt-3 flex gap-2 px-1" aria-label={G.title}>
          {G.photos.map((p, j) => (
            <li key={p.src}>
              <button
                type="button"
                onClick={() => setI(j)}
                aria-current={j === i}
                aria-label={`${p.caption}, ${j + 1} of ${n}`}
                className={`block size-11 overflow-hidden rounded-[8px] transition-opacity ${j === i ? "opacity-100 ring-2 ring-accent-deep ring-offset-2 ring-offset-page" : "opacity-55 hover:opacity-90"}`}
              >
                <Image src={p.src} alt="" width={p.width} height={p.height} sizes="44px" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}

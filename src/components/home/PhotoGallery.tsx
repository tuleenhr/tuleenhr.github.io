"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { personal } from "@/content";

const G = personal.gallery;
const P = personal.photobooth;

/**
 * The photobooth strip opens the gallery in a native <dialog> (focus is trapped and Escape closes it).
 * Every photo fills the same 3:4 frame, so the dialog never changes size or leaves uneven margins.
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
    // Focus the dialog itself, so no focus ring shows on the close button when it opens.
    dialog.current?.focus();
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
        // Back to the strip without a focus ring where the browser allows it (keyboard users still get one).
        onClose={() => trigger.current?.focus({ focusVisible: false } as FocusOptions)}
        onClick={(e) => e.target === dialog.current && close()}
        tabIndex={-1}
        className="gallery-dialog m-auto w-[min(92vw,460px,calc((100dvh-13rem)*0.75+1.5rem))] overflow-visible rounded-[20px] bg-page p-3 text-fg outline-none backdrop:bg-[#1e1b22]/70"
      >
        <h2 id="gallery-title" className="sr-only">
          {G.title}
        </h2>
        {/* Header: what you're looking at, and the way out (off the photo). */}
        <div className="mb-2.5 flex items-center justify-between gap-3 pl-1.5">
          <p className="text-[15px]">
            <span className="font-semibold">{photo.caption}</span> <span className="text-fg-2">· {i + 1} of {n}</span>
          </p>
          <button
            type="button"
            onClick={close}
            aria-label={G.close}
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-fg-2 transition-colors hover:bg-wash hover:text-fg"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 640px) 440px, 88vw"
          className="block aspect-[3/4] w-full rounded-[12px] bg-[#e7e1d8] object-cover"
        />
        {/* Footer: previous, the thumbnails (sharing the width evenly), next. */}
        <div className="mt-3 flex items-center gap-2">
          <button type="button" onClick={() => go(-1)} aria-label={G.prev} className="flex size-10 shrink-0 items-center justify-center rounded-full border border-hair bg-white">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <ul className="flex min-w-0 flex-1 justify-center gap-1.5" aria-label={G.title}>
            {G.photos.map((p, j) => (
              <li key={p.src} className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => setI(j)}
                  aria-current={j === i}
                  aria-label={`${p.caption}, ${j + 1} of ${n}`}
                  className={`block aspect-square w-full overflow-hidden rounded-[8px] transition-opacity ${j === i ? "opacity-100 ring-2 ring-accent-deep ring-offset-2 ring-offset-page" : "opacity-55 hover:opacity-90"}`}
                >
                  <Image src={p.src} alt="" width={p.width} height={p.height} sizes="48px" className="size-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => go(1)} aria-label={G.next} className="flex size-10 shrink-0 items-center justify-center rounded-full border border-hair bg-white">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}

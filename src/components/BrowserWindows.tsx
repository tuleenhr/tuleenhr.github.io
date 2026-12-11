import Image from "next/image";
import type { ReactNode } from "react";
import type { BrowserShot } from "@/content";

/** Browser window chrome in the homepage's style: white, soft lift shadow, a pale title bar with three dots. */
export function BrowserChrome({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-white shadow-[var(--shadow-lift)] ${className}`}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-hair bg-[#f6f5f8] px-3.5">
        <span className="size-2 rounded-full bg-[#d6d3da]" />
        <span className="size-2 rounded-full bg-[#d6d3da]" />
        <span className="size-2 rounded-full bg-[#d6d3da]" />
      </div>
      {children}
    </div>
  );
}

/** A screenshot in the browser chrome, optionally cropped to its top part. */
export function BrowserFrame({
  shot,
  sizes,
  eager = false,
  className = "",
}: {
  shot: BrowserShot;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const { image, cropTop } = shot;
  const aspect = cropTop ? `${image.width} / ${Math.round(image.height * cropTop)}` : null;
  return (
    <BrowserChrome className={className}>
      {aspect ? (
        // Crop by aspect ratio + object-cover/top, so the screenshot is never squashed.
        <div className="relative" style={{ aspectRatio: aspect }}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            className="object-cover object-top"
          />
        </div>
      ) : (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="h-auto w-full"
        />
      )}
    </BrowserChrome>
  );
}

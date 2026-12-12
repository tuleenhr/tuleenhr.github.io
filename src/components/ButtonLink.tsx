import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

// Hover colours key off the outer link (group-hover), not the face, so they never flicker as the face lifts.
const variants: Record<Variant, string> = {
  // Near-black primary, hairline secondary.
  primary: "border! bg-fg text-page border-fg group-hover:bg-[#2a2830]",
  secondary: "border! border-fg/25 bg-white/60 text-fg group-hover:border-fg/60 group-hover:bg-white",
};

/**
 * Pill-shaped link with a gentle lift on hover. The outer <a> is the hover target and never
 * moves; only the inner .btn-face lifts (see .btn / .btn-face in globals.css), so hovering along
 * the bottom edge can't flicker. Internal routes use next/link; everything else is a plain <a>.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  newTab = false,
  size = "md",
  className = "",
  ariaLabel,
  track,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  newTab?: boolean;
  size?: "sm" | "md";
  className?: string;
  ariaLabel?: string;
  /** GoatCounter event name, counted on click (see Analytics). */
  track?: string;
}) {
  const outer = "btn group inline-flex rounded-full";
  const faceCls = `btn-face inline-flex items-center justify-center gap-2 rounded-full border-2 font-semibold whitespace-nowrap ${
    size === "sm" ? "px-4 py-2 text-sm" : "px-6 py-3 text-base"
  } ${variants[variant]} ${className}`;
  const inner = <span className={faceCls}>{children}</span>;

  const isInternalRoute = href.startsWith("/") && !href.startsWith("/docs/");
  const external = newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return isInternalRoute ? (
    <Link href={href} className={outer} aria-label={ariaLabel} data-track={track}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={outer} aria-label={ariaLabel} data-track={track} {...external}>
      {inner}
    </a>
  );
}

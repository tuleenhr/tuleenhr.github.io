"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Drifts its children a few pixels with the mouse, on fine-pointer devices with motion allowed.
 * No auto motion. Transforms go on this wrapper, so a child can keep its own (a rotation, say).
 */
export function Drift({ max = 8, className = "", children }: { max?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
    const tick = () => {
      // Ease towards the target so the drift feels soft.
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: MouseEvent) => {
      tx = ((e.clientX / innerWidth) * 2 - 1) * max;
      ty = ((e.clientY / innerHeight) * 2 - 1) * max;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    addEventListener("mousemove", onMove, { passive: true });
    return () => {
      removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [max]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

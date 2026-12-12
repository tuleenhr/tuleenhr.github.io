"use client";

import { Check } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { fiddlieDemos } from "@/content";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SNAP_MS = 150;

/** Clear drag offsets so every chip slides back to its slot. */
function snapHome(els: Iterable<HTMLElement>) {
  for (const el of els) {
    el.style.transition = reduceMotion() ? "none" : `transform ${SNAP_MS}ms ease-out`;
    el.style.transform = "";
  }
}

/**
 * "Plan in lanes" demo, styled like Fiddlie's stage timeline: three milestones on a track.
 * Drag a node (pointer or touch) or focus it and use the arrow keys to reorder. Statuses belong
 * to the slot (1 complete, 2 in progress, 3 upcoming), so only the names move and the timeline
 * can't have a gap. Horizontal from 640px, vertical below. One level of undo.
 * `tone="light"` is a Fiddlie-styled card (pink and blue rings on white); `tone="embedded"` is the same
 * without a box of its own, for placing inside a screenshot of the real app.
 */
export function ReorderDemo({
  tone = "light",
  className = "",
  showCaption = true,
}: {
  tone?: "light" | "embedded";
  className?: string;
  /** Off where the caption is shown as a label over the demo instead. */
  showCaption?: boolean;
}) {
  const embedded = tone === "embedded";
  const hintId = useId();
  const D = fiddlieDemos.reorder;
  const [order, setOrder] = useState<string[]>(D.milestones);
  const [prev, setPrev] = useState<string[] | null>(null);
  const [announce, setAnnounce] = useState("");
  const [dragging, setDragging] = useState<string | null>(null);
  const nodes = useRef(new Map<string, HTMLButtonElement>());
  const flipFrom = useRef(new Map<string, DOMRect>());
  const refocus = useRef<string | null>(null);
  const drag = useRef<{ id: string; axis: "x" | "y"; start: number; moved: boolean; centers: number[]; step: number } | null>(
    null,
  );
  // Home card only: the middle milestone wiggles once, with a handwritten "drag me", the first time the
  // demo is well in view; any touch of the demo cancels it. Off with reduced motion.
  const box = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [nudge, setNudge] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!embedded || !el || reduceMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (!touched.current) setNudge(true);
      },
      { threshold: 0.7 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [embedded]);

  const snapshot = () => {
    flipFrom.current = new Map([...nodes.current].map(([id, el]) => [id, el.getBoundingClientRect()]));
  };

  // FLIP: slide each node from where it was drawn into its new slot.
  useLayoutEffect(() => {
    const from = flipFrom.current;
    flipFrom.current = new Map();
    for (const [id, el] of nodes.current) {
      el.style.transition = "none";
      el.style.transform = "";
      const before = from.get(id);
      if (!before || reduceMotion()) continue;
      const now = el.getBoundingClientRect();
      const dx = before.left - now.left;
      const dy = before.top - now.top;
      if (!dx && !dy) continue;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      void el.offsetWidth;
      el.style.transition = `transform ${SNAP_MS}ms ease-out`;
      el.style.transform = "";
    }
    if (refocus.current) {
      nodes.current.get(refocus.current)?.focus();
      refocus.current = null;
    }
  }, [order]);

  function commit(next: string[], movedId: string) {
    if (next.join() === order.join()) return;
    setPrev(order);
    setOrder(next);
    setAnnounce(D.moved(movedId, next.indexOf(movedId) + 1, next.length));
  }

  type Drag = NonNullable<typeof drag.current>;
  /** Slot the dragged node would land in, from its current centre. */
  function targetIndex(d: Drag, delta: number) {
    const from = order.indexOf(d.id);
    const centre = d.centers[from] + delta;
    return d.centers.filter((c, i) => i !== from && c < centre).length;
  }

  function onPointerDown(e: PointerEvent<HTMLButtonElement>, id: string) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    // Horizontal when the nodes sit side by side (the demo is wide enough), vertical otherwise.
    const rects = order.map((o) => nodes.current.get(o)!.getBoundingClientRect());
    const axis = rects[1].left - rects[0].left > rects[1].top - rects[0].top ? "x" : "y";
    const centers = rects.map((r) => (axis === "x" ? r.left + r.width / 2 : r.top + r.height / 2));
    drag.current = { id, axis, start: axis === "x" ? e.clientX : e.clientY, moved: false, centers, step: centers[1] - centers[0] };
  }

  function onPointerMove(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d) return;
    const delta = (d.axis === "x" ? e.clientX : e.clientY) - d.start;
    if (!d.moved && Math.abs(delta) < 4) return;
    if (!d.moved) setDragging(d.id);
    d.moved = true;
    const from = order.indexOf(d.id);
    const to = targetIndex(d, delta);
    const move = (v: number) => (d.axis === "x" ? `translateX(${v}px)` : `translateY(${v}px)`);
    order.forEach((id, i) => {
      const el = nodes.current.get(id)!;
      if (id === d.id) {
        el.style.transition = "none";
        el.style.transform = `${move(delta)} scale(1.05)`;
        return;
      }
      // Nodes between the old and new slot slide aside to make room.
      let shift = 0;
      if (from < to && i > from && i <= to) shift = -d.step;
      if (from > to && i < from && i >= to) shift = d.step;
      el.style.transition = reduceMotion() ? "none" : `transform ${SNAP_MS}ms ease-out`;
      el.style.transform = shift ? move(shift) : "";
    });
  }

  function onPointerUp(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    drag.current = null;
    setDragging(null);
    if (!d || !d.moved) return;
    const from = order.indexOf(d.id);
    const to = targetIndex(d, (d.axis === "x" ? e.clientX : e.clientY) - d.start);
    snapshot(); // where everything is drawn right now (including drag offsets)
    if (from === to) {
      snapHome(nodes.current.values());
      return;
    }
    const next = order.filter((id) => id !== d.id);
    next.splice(to, 0, d.id);
    commit(next, d.id);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, id: string) {
    const dir = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : 0;
    if (!dir) return;
    e.preventDefault();
    const from = order.indexOf(id);
    const to = from + dir;
    if (to < 0 || to >= order.length) return;
    snapshot();
    const next = [...order];
    [next[from], next[to]] = [next[to], next[from]];
    refocus.current = id;
    commit(next, id);
  }

  function undo() {
    if (!prev) return;
    snapshot();
    setOrder(prev);
    setPrev(null);
    setAnnounce("");
  }

  return (
    <div
      ref={box}
      onPointerDownCapture={() => {
        touched.current = true;
        setNudge(false);
      }}
      onKeyDownCapture={() => {
        touched.current = true;
        setNudge(false);
      }}
      className={`@container ${
        embedded
          ? "bg-white px-[4%] pt-1 pb-5"
          : "rounded-[18px] border border-hair bg-white p-4 shadow-[0_30px_56px_-26px_rgb(80_30_50/0.5)] sm:p-5 sm:px-6"
      } ${className}`}
    >
      <div className={`flex items-center gap-3 ${embedded ? "justify-end" : "justify-between"}`}>
        <p className={`font-mono text-[11px] tracking-[0.14em] ${embedded ? "sr-only" : "text-[#A63E66]"}`}>{D.eyebrow}</p>
        <button
          type="button"
          onClick={undo}
          disabled={!prev}
          // The home card's Undo is a 44px target on phones, so it's comfortable for a thumb.
          className={`rounded-full border border-fg/40 px-3.5 py-1.5 text-sm font-semibold text-fg hover:border-fg disabled:opacity-35 ${embedded ? "inline-flex min-h-11 items-center px-4 sm:min-h-0 sm:px-3.5" : ""}`}
        >
          {D.undo}
        </button>
      </div>

      <div className={`relative ${embedded ? "mt-4 @sm:mt-2" : "mt-7 @sm:mt-9"}`}>
        {/* Track: muted behind all three nodes, pink from node 1 to node 2 (progress so far).
            Horizontal from 640px (node centres at 1/6, 1/2, 5/6), vertical below. */}
        <div aria-hidden="true" className={`absolute top-[22px] bottom-[22px] left-[20px] w-1 rounded-full bg-[#E9E6EC] @sm:top-[20px] @sm:right-[16.67%] @sm:bottom-auto @sm:left-[16.67%] @sm:h-1 @sm:w-auto`} />
        <div aria-hidden="true" className={`absolute top-[22px] left-[20px] h-[calc(50%-22px)] w-1 rounded-full bg-[#E0457B] @sm:top-[20px] @sm:left-[16.67%] @sm:h-1 @sm:w-[33.33%]`} />

        <ol aria-label={D.listLabel} className="relative grid grid-cols-1 gap-6 @sm:grid-cols-3 @sm:gap-0">
          {order.map((id, slot) => {
            const status = D.statuses[slot];
            const lifted = dragging === id;
            return (
              <li key={id} className="flex @sm:justify-center">
                <button
                  ref={(el) => {
                    if (el) nodes.current.set(id, el);
                    else nodes.current.delete(id);
                  }}
                  type="button"
                  aria-describedby={hintId}
                  onPointerDown={(e) => onPointerDown(e, id)}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  onKeyDown={(e) => onKeyDown(e, id)}
                  className={`group relative flex cursor-grab touch-none items-center gap-4 rounded-2xl text-left select-none active:cursor-grabbing @sm:flex-col @sm:gap-3 @sm:text-center ${
                    lifted ? "z-10" : ""
                  } ${nudge && slot === 1 ? "reorder-nudge" : ""}`}
                >
                  {nudge && slot === 1 && (
                    <span
                      aria-hidden="true"
                      onAnimationEnd={() => setNudge(false)}
                      className="reorder-hint pointer-events-none absolute -top-7 left-12 font-hand text-[1.25rem] leading-none font-semibold whitespace-nowrap text-accent-deep @sm:left-1/2 @sm:ml-8"
                    >
                      {D.nudge}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-5 left-1/2 hidden -translate-x-1/2 font-mono text-xs tracking-[-0.2em] text-fg-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
                  >
                    ⋮⋮
                  </span>
                  <StageNode slot={slot} lifted={lifted} />
                  <span className="flex flex-col">
                    <span
                      className={`text-[15px] leading-tight ${slot === 2 ? "font-medium text-fg-2" : "font-semibold text-fg"}`}
                    >
                      {id}
                    </span>
                    <span
                      className={`mt-0.5 text-[13px] lowercase ${slot === 1 ? "text-[#3966AE]" : "text-fg-2"}`}
                    >
                      {status}
                    </span>
                    <span className="sr-only">
                      , stage {slot + 1} of {order.length}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {showCaption && (
        <p
          className={
            embedded ? "mt-5 text-center text-[13px] text-fg-2" : "mt-5 border-t border-hair pt-3 text-sm text-fg-2"
          }
        >
          {D.caption}
        </p>
      )}
      <p id={hintId} className="sr-only">
        {D.hint}
      </p>
      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}

/** The circle for a slot, in Fiddlie's own rings: 1 complete (pink, with a check), 2 in progress (blue,
 *  with a yellow badge), 3 upcoming (grey). */
function StageNode({ slot, lifted }: { slot: number; lifted: boolean }) {
  const shadow = lifted ? "shadow-[0_10px_24px_-8px_rgb(0_0_0/0.35)]" : "";
  if (slot === 0)
    return (
      <span className={`flex size-11 shrink-0 items-center justify-center rounded-full border-[3px] border-[#E0457B] bg-white text-[#E0457B] ${shadow}`}>
        <Check className="size-5" strokeWidth={3} aria-hidden="true" />
      </span>
    );
  if (slot === 1)
    return (
      <span className={`relative flex size-11 shrink-0 rounded-full border-[3px] border-[#3B6FE0] bg-white ${shadow}`}>
        <span className="absolute -top-1 -right-1 size-3.5 rounded-full border-2 border-white bg-[#F2C14E]" />
      </span>
    );
  return <span className={`size-11 shrink-0 rounded-full border-[3px] border-[#D9D5DE] bg-white ${shadow}`} />;
}

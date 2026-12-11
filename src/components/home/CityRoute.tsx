"use client";

import { useEffect, useRef, useState } from "react";
import { personal } from "@/content";

const C = personal.cities;

// The original route drawing: three dots loosely west to east on one dashed arc (not real geography),
// inset from the edges so the city labels under the end dots stay inside the drawing.
const W = 360;
const H = 120;
const DOTS = [
  { x: 56, y: 54 },
  { x: 180, y: 28 },
  { x: 304, y: 48 },
];
const ARC = "M56 54 Q180 2 304 48";
// A small plane on the arc a quarter of the way along (t = 0.25), turned to the arc's direction there.
// With motion allowed it flies along the arc as the card scrolls through the screen.
const PLANE = { x: 118, y: 34, angle: -12.5 };
function planeAt(t: number) {
  const u = 1 - t;
  const x = u * u * 56 + 2 * u * t * 180 + t * t * 304;
  const y = u * u * 54 + 2 * u * t * 2 + t * t * 48;
  const angle = (Math.atan2(2 * u * (2 - 54) + 2 * t * (48 - 2), 2 * u * (180 - 56) + 2 * t * (304 - 180)) * 180) / Math.PI;
  return `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`;
}
const PLANE_PATH = "M7 0 2 -1 -1 -6 -3 -6 -1.5 -1 -5 -1 -6.5 -3 -8 -3 -7 0 -8 3 -6.5 3 -5 1 -1.5 1 -3 6 -1 6 2 1Z";

const formatters = C.map(
  (c) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: c.timeZone }),
);

/**
 * San Diego → London → Riyadh on the dashed route from the original site, each city with its
 * live local time; the city I'm in now has the filled dot. Times render on the client only and
 * update on the minute.
 */
export function CityRoute() {
  const [times, setTimes] = useState<string[] | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const plane = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const place = () => {
      frame = 0;
      const el = box.current;
      if (!el || !plane.current) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 as the route comes up from the bottom of the screen, 1 as it leaves the top.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      plane.current.setAttribute("transform", planeAt(0.06 + p * 0.88));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimes(formatters.map((f) => f.format(now)));
    };
    tick();
    let interval: ReturnType<typeof setInterval> | undefined;
    const toNextMinute = setTimeout(() => {
      tick();
      interval = setInterval(tick, 60_000);
    }, 60_000 - (Date.now() % 60_000));
    return () => {
      clearTimeout(toNextMinute);
      if (interval) clearInterval(interval);
    };
  }, []);

  return (
    <div>
      <div ref={box} role="group" aria-label={personal.clocksLabel} className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          <path d={ARC} fill="none" stroke="#a9a3b2" strokeWidth="1.5" strokeDasharray="4 6" strokeLinecap="round" />
          <path ref={plane} d={PLANE_PATH} transform={`translate(${PLANE.x} ${PLANE.y}) rotate(${PLANE.angle})`} fill="#5b4bb7" />
          {DOTS.map((d, i) => (
            <g key={i}>
              {C[i].current && <circle cx={d.x} cy={d.y} r="5" className="route-pulse fill-accent" />}
              <circle
                cx={d.x}
                cy={d.y}
                r={C[i].current ? 6 : 4.5}
                fill={C[i].current ? "#5b4bb7" : "#faf9f7"}
                stroke="#5b4bb7"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>

        <ul>
          {C.map((c, i) => (
            <li
              key={c.name}
              className="absolute flex -translate-x-1/2 flex-col items-center px-2 py-1 leading-tight"
              style={{ left: `${(DOTS[i].x / W) * 100}%`, top: `${((DOTS[i].y + 10) / H) * 100}%` }}
            >
              <span className={`text-[13px] whitespace-nowrap ${c.current ? "font-semibold text-fg" : "text-fg-2"}`}>{c.name}</span>
              <span className="mt-0.5 flex h-5 items-center gap-1.5 font-mono text-[13px] text-fg tabular-nums">
                {times && <time>{times[i]}</time>}
                {c.current && <span className="rounded-full bg-accent/40 px-1.5 text-[11px] leading-4 font-medium">{personal.currentLabel}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

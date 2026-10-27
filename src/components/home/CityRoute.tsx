"use client";

import { useEffect, useState } from "react";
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
const PLANE = { x: 118, y: 34, angle: -12.5 };
const PLANE_PATH = "M7 0 2 -1 -1 -6 -3 -6 -1.5 -1 -5 -1 -6.5 -3 -8 -3 -7 0 -8 3 -6.5 3 -5 1 -1.5 1 -3 6 -1 6 2 1Z";

const formatters = C.map(
  (c) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: c.timeZone }),
);

/**
 * San Diego → London → Riyadh on the dashed route from the original site, each city with its
 * live local time. Every city is a toggle: choosing one marks its dot and shows its one confirmed
 * line under the route, in place. Times render on the client only and update on the minute.
 */
export function CityRoute() {
  const [times, setTimes] = useState<string[] | null>(null);
  const [selected, setSelected] = useState(() => Math.max(0, C.findIndex((c) => c.current)));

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
      <div role="group" aria-label={personal.clocksLabel} className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          <path d={ARC} fill="none" stroke="#a9a3b2" strokeWidth="1.5" strokeDasharray="4 6" strokeLinecap="round" />
          <path d={PLANE_PATH} transform={`translate(${PLANE.x} ${PLANE.y}) rotate(${PLANE.angle})`} fill="#5b4bb7" />
          {DOTS.map((d, i) => (
            <g key={i}>
              {C[i].current && <circle cx={d.x} cy={d.y} r="5" className="route-pulse fill-accent" />}
              <circle
                cx={d.x}
                cy={d.y}
                r={i === selected ? 6 : 4.5}
                className="transition-[r] duration-200"
                fill={i === selected ? "#5b4bb7" : "#faf9f7"}
                stroke="#5b4bb7"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>

        <ul>
          {C.map((c, i) => {
            const on = i === selected;
            return (
              <li
                key={c.name}
                className="absolute -translate-x-1/2"
                style={{ left: `${(DOTS[i].x / W) * 100}%`, top: `${((DOTS[i].y + 10) / H) * 100}%` }}
              >
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelected(i)}
                  className="flex min-h-11 flex-col items-center rounded-lg px-2 py-1 leading-tight"
                >
                  <span className={`text-[13px] whitespace-nowrap ${on ? "font-semibold text-fg" : "text-fg-2 hover:text-fg"}`}>{c.name}</span>
                  <span className="mt-0.5 flex h-5 items-center gap-1.5 font-mono text-[13px] text-fg tabular-nums">
                    {times && <time>{times[i]}</time>}
                    {c.current && <span className="rounded-full bg-accent/40 px-1.5 text-[11px] leading-4 font-medium">{personal.currentLabel}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <p aria-live="polite" className="mt-4 text-[14.5px] text-fg-2 sm:mt-2">
        <span className="font-semibold text-fg">{C[selected].name}:</span> {C[selected].detail}
      </p>
    </div>
  );
}

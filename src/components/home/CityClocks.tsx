"use client";

import { useEffect, useState } from "react";
import { personal } from "@/content";

const C = personal.cities;
const formatters = C.map(
  (c) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: c.timeZone }),
);

/**
 * San Diego, London and Riyadh with live local times. Each clock is a toggle button: the selected
 * city darkens and the line under the clocks shows its one confirmed detail, in place.
 * Times render on the client only (they'd never match the build-time HTML) and update on the minute.
 */
export function CityClocks() {
  const [times, setTimes] = useState<string[] | null>(null);
  const [selected, setSelected] = useState(0);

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
    <div className="mt-6">
      <div role="group" aria-label={personal.clocksLabel} className="grid grid-cols-3 gap-2">
        {C.map((c, i) => {
          const on = i === selected;
          return (
            <button
              key={c.name}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(i)}
              className={`rounded-[14px] px-1 py-2.5 text-center transition-colors duration-200 ${
                on ? "bg-fg text-page" : "bg-white text-fg hover:bg-[#fbf9f6]"
              }`}
            >
              <span className={`block text-[13px] ${on ? "text-page/80" : "text-fg-2"}`}>{c.name}</span>
              <span className="block h-6 font-mono text-[17px] tabular-nums">{times ? times[i] : ""}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-2.5 text-[14px] text-fg-2">
        <b className="text-fg">{C[selected].name}:</b> {C[selected].detail}
      </p>
    </div>
  );
}

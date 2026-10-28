"use client";

import { useEffect, useRef, useState } from "react";
import { respawnDemo as R, sidekickDemo as S } from "@/content";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Called from the click handler only (kept outside the component so render stays pure). */
const rollRareDrop = () => Math.random() < R.rareDropChance;

const SEGMENTS = 5;

/**
 * Respawn: log habits for XP. Repeating the same habit gives less each time (10 → 8 → 5 → 3);
 * switching resets it. 50 XP per level, with a 10% rare drop. Drawn as a small game HUD:
 * a level badge, a segmented XP bar and chunky habit tiles.
 */
export function RespawnDemo() {
  const [xp, setXp] = useState(0); // XP within the current level
  const [level, setLevel] = useState(1);
  const [last, setLast] = useState<{ habit: string; repeats: number } | null>(null);
  const [levelUp, setLevelUp] = useState(false);
  const [floats, setFloats] = useState<{ id: number; habit: string; amount: number }[]>([]);
  const [drop, setDrop] = useState(false);
  const [bump, setBump] = useState(0);
  const nextId = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));

  function log(habit: string) {
    if (levelUp) return;
    const repeats = last?.habit === habit ? last.repeats + 1 : 0;
    const mult = R.repeatMultipliers[Math.min(repeats, R.repeatMultipliers.length - 1)];
    const amount = Math.round(R.baseXp * mult);
    setLast({ habit, repeats });
    setBump((b) => b + 1);

    if (!prefersReducedMotion()) {
      const id = nextId.current++;
      setFloats((f) => [...f, { id, habit, amount }]);
      later(() => setFloats((f) => f.filter((x) => x.id !== id)), 600);
    }
    if (rollRareDrop()) {
      setDrop(true);
      later(() => setDrop(false), 2000);
    }

    const next = Math.min(R.xpPerLevel, xp + amount);
    setXp(next);
    if (next >= R.xpPerLevel) {
      setLevelUp(true);
      later(() => {
        setLevelUp(false);
        setLevel((l) => l + 1);
        setXp(0);
        setLast(null);
      }, 1500);
    }
  }

  const status = levelUp ? R.levelUp : drop ? R.rareDrop : last && last.repeats >= 2 ? R.diminishing : "";
  const per = R.xpPerLevel / SEGMENTS;

  return (
    <div>
      <div className={`rounded-[24px] bg-[#251f3a] p-4 text-white ring-1 ring-white/10 transition-shadow sm:p-5 ${levelUp ? "respawn-levelup" : ""}`}>
        <div className="flex items-center gap-4">
          {/* Re-keyed on every log, so it bumps (see .respawn-bump). */}
          <span
            key={bump}
            className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-[16px] leading-none text-[#1a1625] shadow-[0_4px_0_#b8417f] transition-colors ${
              levelUp ? "bg-white" : "bg-rs-pink"
            } ${bump ? "respawn-bump" : ""}`}
          >
            <span className="font-mono text-[11px] font-semibold">LV</span>
            <span className="text-[26px] font-extrabold">{level}</span>
            <span className="sr-only">{R.levelLabel} {level}</span>
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[13px] font-semibold text-white/75">{R.progressLabel}</span>
              <span className="font-mono text-[15px] font-semibold tabular-nums">
                {xp}
                <span className="text-white/55"> / {R.xpPerLevel} XP</span>
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={R.barLabel}
              aria-valuemin={0}
              aria-valuemax={R.xpPerLevel}
              aria-valuenow={xp}
              className="mt-2 grid grid-cols-5 gap-1.5"
            >
              {Array.from({ length: SEGMENTS }, (_, i) => {
                const fill = Math.max(0, Math.min(1, (xp - i * per) / per));
                return (
                  <span key={i} className="h-4 overflow-hidden rounded-[5px] bg-white/12">
                    <span
                      className="block h-full rounded-[5px] bg-gradient-to-r from-rs-violet to-rs-pink motion-safe:transition-[width] motion-safe:duration-300"
                      style={{ width: `${fill * 100}%` }}
                    />
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div role="group" aria-label={R.groupLabel} className="mt-8 grid grid-cols-3 gap-2.5">
          {R.habits.map((h) => {
            const on = last?.habit === h;
            return (
              <span key={h} className="relative flex">
                <button
                  type="button"
                  onClick={() => log(h)}
                  aria-pressed={on}
                  className={`w-full rounded-[14px] py-3.5 text-sm font-semibold transition-[transform,background-color,box-shadow] duration-150 active:translate-y-1 active:shadow-none ${
                    on
                      ? "bg-rs-violet text-[#1a1625] shadow-[0_4px_0_#7c5ce6]"
                      : "bg-[#3a3070] text-white shadow-[0_4px_0_#16112e] hover:bg-[#463b84]"
                  } [--focus:#f9a8d4]`}
                >
                  {on && <span aria-hidden="true">✓ </span>}
                  {h}
                </button>
                {floats
                  .filter((f) => f.habit === h)
                  .map((f) => (
                    <span
                      key={f.id}
                      aria-hidden="true"
                      className="xp-float pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 font-mono text-[13px] font-semibold whitespace-nowrap text-[#f9a8d4]"
                    >
                      +{f.amount} XP
                    </span>
                  ))}
              </span>
            );
          })}
          {/* The categories the demo leaves out: the real app has nine. */}
          <span className="flex items-center justify-center rounded-[14px] border border-dashed border-white/25 px-2 text-center text-[13px] leading-tight text-white/65">
            {R.more}
          </span>
        </div>
        <p aria-live="polite" className="mt-4 min-h-[1.25rem] text-center text-[13px] leading-tight text-white/80">
          {status || R.hint}
        </p>
      </div>
      <p className="mt-3 text-[13px] text-white/60">{R.caption}</p>
    </div>
  );
}

const B = S.brief;
const span = B.day.end - B.day.start;
const at = (h: number) => `${((h - B.day.start) / span) * 100}%`;
const hourLabel = (h: number) => (h === 12 ? "12" : h < 12 ? `${h}am` : `${h - 12}pm`);

/**
 * Sidekick's sample morning brief, in parts: headline, priorities, the free block on today's
 * timeline and the first step. It assembles once when it scrolls into view (under 600ms, no typing)
 * and can be replayed. Screen readers get the whole brief at once.
 */
export function SidekickBrief({ sheetClassName = "" }: { sheetClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(4); // fully shown until JS decides otherwise
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  function play() {
    timers.current.forEach(clearTimeout);
    if (prefersReducedMotion()) {
      setStep(4);
      return;
    }
    setStep(0);
    timers.current = [1, 2, 3, 4].map((n) => setTimeout(() => setStep(n), n * 120));
  }

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    const t = timers.current;
    return () => {
      io.disconnect();
      t.forEach(clearTimeout);
    };
  }, []);

  const show = (n: number) =>
    `transition-[opacity,transform] duration-300 ease-out ${step >= n ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"}`;

  return (
    <div ref={ref}>
      <div className={`rounded-[22px] bg-white p-5 shadow-[var(--shadow-lift)] sm:p-6 ${sheetClassName}`}>
        <p className="sr-only">
          {S.label}: {S.text}
        </p>
        <div aria-hidden="true">
          <div className="flex items-center justify-between gap-3 border-b border-[#e3efe9] pb-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#1f5c4a] uppercase">
              <span className="size-2 rounded-full bg-[#2f9e78]" />
              {B.eyebrow}
            </span>
            <span className="text-xs text-fg-2">{B.sample}</span>
          </div>
          <p className={`mt-4 text-[1.45rem] leading-tight font-bold tracking-[-0.02em] ${show(1)}`}>{B.headline}</p>
          <ol className="mt-4 grid gap-2.5">
            {B.priorities.map((p, i) => (
              <li key={p.text} className={`flex items-center gap-2.5 text-[15px] ${show(2)}`} style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-[#e2efea] text-[13px] font-extrabold text-[#1f5c4a]">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">{p.text}</span>
                <span
                  className={`shrink-0 text-[12.5px] ${p.urgent ? "rounded-full bg-[#f6e3e8] px-2 py-0.5 font-semibold text-[#a63e66]" : "text-fg-2"}`}
                >
                  {p.tag}
                </span>
              </li>
            ))}
          </ol>
          <div className={`mt-4 ${show(3)}`}>
            <div className="relative h-4 font-mono text-xs text-fg-2">
              {B.day.ticks.map((h, i) => (
                <span
                  key={h}
                  className="absolute"
                  style={
                    i === 0
                      ? { left: 0 }
                      : i === B.day.ticks.length - 1
                        ? { right: 0 }
                        : { left: at(h), transform: "translateX(-50%)" }
                  }
                >
                  {hourLabel(h)}
                </span>
              ))}
            </div>
            <div className="relative mt-1 h-7 rounded-lg bg-[#f1eff5]">
              <span
                className="absolute inset-y-0 flex items-center justify-center rounded-lg bg-[#1f5c4a] text-xs font-semibold whitespace-nowrap text-white"
                style={{ left: at(B.free.from), width: `${((B.free.to - B.free.from) / span) * 100}%` }}
              >
                {B.free.label}
              </span>
            </div>
          </div>
          <p className={`mt-3 text-[14px] text-fg-2 ${show(4)}`}>
            <b className="text-fg">{B.firstStepLabel}</b> {B.firstStep}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={play}
        className="mt-4 rounded-full border border-[#1f5c4a]/40 px-4 py-2 text-sm font-semibold text-[#1f5c4a] transition-colors hover:border-[#1f5c4a] hover:bg-white"
      >
        {B.replay}
      </button>
    </div>
  );
}

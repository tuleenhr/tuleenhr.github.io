import Image from "next/image";
import { projects, work, type Project } from "@/content";
import { CodeLink } from "../CodeLink";
import { Reveal } from "../ui";
import type { CSSProperties } from "react";

const tones = {
  butter: { bg: "bg-[#f6edcf]", ink: "text-[#4f4630]", tag: "text-[#6e5a1f]" },
  sky: { bg: "bg-[#e1ecf6]", ink: "text-[#2f4257]", tag: "text-[#2d4c6e]" },
  peach: { bg: "bg-[#f8e4d8]", ink: "text-[#5a3e2e]", tag: "text-[#7a4e35]" },
  sage: { bg: "bg-[#e6eddf]", ink: "text-[#39472f]", tag: "text-[#46603a]" },
} as const;


/**
 * Four smaller projects as equal coloured tiles, each with its own miniature: Tidy Up and polling are
 * labelled illustrations (no screenshots exist); the explorer and the opioid study show real data and
 * results from the projects. Below 768px each project is a compact row instead (title, description,
 * stack and code link; the pictures are display:none, and the one real image is lazy, so it isn't
 * fetched). One column of tiles from 768px, two from 1024px, four from 1280px.
 */
export function MoreProjects() {
  const grid: Project[] = projects.grid;
  const m = work.more;
  return (
    <section aria-labelledby="more-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-10 max-w-[1344px] lg:mt-12">
        <div className="flex items-baseline justify-between gap-4">
          {/* Numbered like Featured work, About and Contact. */}
          <h2 id="more-title" className="flex items-baseline gap-3 text-[1.85rem] leading-none font-bold tracking-[-0.035em] sm:text-[2rem]">
            <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{m.number}</span>
            {m.heading}
          </h2>
          <p className="hidden text-sm text-fg-2 sm:block">{m.subheading}</p>
        </div>
        <ul className="mt-4 grid gap-3 sm:gap-5 lg:grid-cols-2 xl:grid-cols-4">
          {m.tiles.map((t, i) => {
            const p = grid.find((g) => g.title === t.title);
            if (!p) return null;
            const c = tones[t.tone];
            return (
              // From 768px each tile spans five rows of the list's grid (subgrid), so the picture, its
              // caption, the title, the description and the footer line up across the tiles in a row.
              <Reveal
                as="li"
                key={t.title}
                delay={i * 60}
                className={`tile flex flex-col rounded-[18px] px-4 py-3.5 md:row-span-5 md:grid md:grid-rows-subgrid md:gap-y-0 md:rounded-[22px] md:p-4 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${c.bg}`}
              >
                {/* Drawn illustrations get a dashed edge, so they never read as a screenshot or a live demo. */}
                <div
                  aria-hidden="true"
                  className={`relative hidden h-32 overflow-hidden rounded-[14px] md:block ${t.art === "heatmap" ? "bg-[#faeed6]" : t.art === "eventStudy" ? "bg-white px-3 pt-3 pb-2" : "bg-white p-4"} ${
                    t.art === "polling" || t.art === "tidy" ? "border-2 border-dashed border-current/15 bg-white/70" : ""
                  }`}
                >
                  {t.art === "polling" && <Polling />}
                  {t.art === "tidy" && <Tidy />}
                  {t.art === "heatmap" && <Heatmap />}
                  {t.art === "eventStudy" && <EventStudy />}
                </div>
                {/* Under the picture: what it is (illustration), or how to read it (the two real ones). */}
                <div className={`mt-2 hidden text-[12.5px] leading-snug md:block ${c.ink}`}>
                  {(t.art === "polling" || t.art === "tidy") && <p className="italic">{m.illustration}</p>}
                  {t.art === "eventStudy" && <p>{m.eventStudy.caption}</p>}
                  {t.art === "heatmap" && (
                    <p className="flex items-center gap-2">
                      <span>{m.no2Scale.label}</span>
                      <span className="ml-auto font-mono text-[11.5px]">{m.no2Scale.low}</span>
                      <span aria-hidden="true" className="h-2 w-16 rounded-full bg-[linear-gradient(90deg,#faeed6,#f3b485,#b8473f,#962634)]" />
                      <span className="font-mono text-[11.5px]">{m.no2Scale.high}</span>
                    </p>
                  )}
                </div>
                <h3 className="text-[17px] leading-snug font-bold tracking-[-0.015em] md:mt-3">{p.title}</h3>
                <p className={`mt-1 text-[14px] leading-relaxed ${c.ink}`}>{p.description}</p>
                <div className="flex flex-col gap-1.5 pt-3 md:h-full">
                  <p className={`font-mono text-xs ${c.ink}`}>
                    {p.stack.join(" · ")} · {p.label.replace(/^Team project · /, "")}
                  </p>
                  {p.href ? (
                    <CodeLink href={p.href} title={p.title} className={`md:mt-auto ${c.tag}`} />
                  ) : (
                    <p className={`text-[12.5px] md:mt-auto ${c.ink} opacity-80`}>{m.noCode}</p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Two messy dates and their tidy preview, each value whole on one line at every width. */
function Tidy() {
  const T = work.more.tidy;
  return (
    <div className="flex h-full items-center justify-center">
      <div className="grid grid-cols-[auto_auto_auto] items-center gap-x-3 gap-y-1.5 font-mono text-[12px] whitespace-nowrap">
        <p className="font-semibold text-[#7a4e35]">{T.column}</p>
        <span />
        <p className="font-sans font-semibold text-[#7a4e35]">{T.preview}</p>
        {T.rows.map(([before, after]) => (
          <div key={before} className="contents">
            <p className="rounded-[6px] border border-[#5a3e2e]/20 bg-white px-2 py-1">{before}</p>
            <span aria-hidden="true" className="font-sans text-[#7a4e35]">
              →
            </span>
            <p className="rounded-[6px] border border-[#5a3e2e]/20 bg-[#f8e4d8] px-2 py-1 font-semibold">{after}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A live vote filling in, beside the points podium. */
function Polling() {
  const P = work.more.polling;
  return (
    <>
      <div className="flex items-center justify-between text-[12.5px] font-semibold">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#e0533d]" />
          {P.live}
        </span>
        <span className="rounded-full bg-[#f6edcf] px-2 py-0.5 font-mono text-[11px] font-normal">{P.code}</span>
      </div>
      <div className="mt-3 flex items-end gap-4">
        <div className="grid flex-1 gap-2 self-center">
          {P.options.map((o, i) => (
            <div key={o} className="flex items-center gap-2 text-[11.5px] font-semibold">
              <span className="w-2.5">{o}</span>
              <span className="h-3 rounded-full" style={{ width: `${[64, 26, 14][i]}%`, background: ["#e3b93c", "#ebcb6a", "#f1da97"][i] }} />
            </div>
          ))}
        </div>
        <div className="flex items-end gap-1">
          {[
            [2, 40, "#ebcb6a"],
            [1, 56, "#e3b93c"],
            [3, 28, "#f1da97"],
          ].map(([n, h, bg]) => (
            <div key={n} className="flex flex-col items-center gap-1">
              <span className="size-4 rounded-full border-2 border-[#4f4630] bg-white" />
              <span className="flex w-7 justify-center rounded-t-[6px] pt-1 text-[11px] font-extrabold text-[#4f4630]" style={{ height: h as number, background: bg as string }}>
                {n}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/**
 * The study's event-study plot, drawn from its real estimates: each year's change against the year
 * before sales, with 95% intervals. Minimal axes: % change (left) and years since stores opened (below,
 * 0 = stores open). The slope starts before the stores open, which is the finding.
 */
function EventStudy() {
  const E = work.more.eventStudy;
  // -36% to +34% covers every interval; top is +34.
  const y = (p: number) => `${((34 - p) / 70) * 100}%`;
  const col = (t: number) => ((E.points.findIndex((p) => p.t === t) + 0.5) / E.points.length) * 100;
  const opensAt = (E.points.findIndex((p) => p.t === 0) / E.points.length) * 100;
  const fmt = (n: number, unit = "") => (n > 0 ? `+${n}${unit}` : n < 0 ? `\u2212${-n}${unit}` : `0${unit}`);
  return (
    <div className="grid h-full grid-cols-[32px_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_14px] text-[10.5px] leading-none text-[#46603a]">
      <div className="relative">
        {E.yTicks.map((t) => (
          <span key={t} className="absolute right-1.5 -translate-y-1/2 font-mono" style={{ top: y(t) }}>
            {fmt(t, "%")}
          </span>
        ))}
      </div>
      <div className="relative border-l border-[#c9d3c2]">
        {E.yTicks.map((t) => (
          <span key={t} className={`absolute inset-x-0 border-t ${t === 0 ? "border-dashed border-[#b7c4ae]" : "border-[#eef2ea]"}`} style={{ top: y(t) }} />
        ))}
        <span className="absolute inset-y-0 border-l border-dashed border-[#46603a]" style={{ left: `${opensAt}%` }} />
        <span className="absolute top-0 ml-1.5 text-[11px] font-semibold" style={{ left: `${opensAt}%` }}>
          {E.opens}
        </span>
        <div className="relative grid h-full grid-cols-9">
          {E.points.map((p, i) => (
            <div key={p.t} className="es-pt relative" style={{ "--i": i } as CSSProperties}>
              <span className="absolute left-1/2 w-px -translate-x-1/2 bg-[#b7c4ae]" style={{ top: y(p.hi), bottom: `calc(100% - ${y(p.lo)})` }} />
              <span
                className={`absolute left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#46603a] ${p.t === -1 ? "bg-white" : "bg-[#46603a]"}`}
                style={{ top: y(p.pct) }}
              />
            </div>
          ))}
        </div>
      </div>
      <span />
      <div className="relative">
        {E.xTicks.map((t) => (
          <span key={t} className="absolute bottom-0 -translate-x-1/2 font-mono" style={{ left: `${col(t)}%` }}>
            {fmt(t)}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The real 2023 NO2 map of London, full bleed, with its two hotspots named. */
function Heatmap() {
  const n = work.more.no2;
  return (
    <>
      <Image src={n.src} alt="" width={59} height={46} unoptimized className="heat-img h-full w-full object-cover [image-rendering:pixelated]" />
      {n.labels.map((l) => (
        <span
          key={l.text}
          className="absolute rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-fg"
          style={{ left: `${l.x * 100}%`, top: `${l.y * 100}%` }}
        >
          {l.text}
        </span>
      ))}
    </>
  );
}

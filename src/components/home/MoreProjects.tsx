import Image from "next/image";
import { Search } from "lucide-react";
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
 * Four smaller projects as equal coloured tiles, each with its own miniature: polling and recipes
 * are labelled illustrations (no screenshots exist); the explorer and the opioid study show real data
 * and results from the projects.
 */
export function MoreProjects() {
  const grid: Project[] = projects.grid;
  const m = work.more;
  return (
    <section aria-labelledby="more-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-10 max-w-[1344px] lg:mt-12">
        <div className="flex items-baseline justify-between gap-4">
          {/* Numbered like Featured work, About and Journey. */}
          <h2 id="more-title" className="flex items-baseline gap-3 text-[1.85rem] leading-none font-bold tracking-[-0.035em] sm:text-[2rem]">
            <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{m.number}</span>
            {m.heading}
          </h2>
          <p className="hidden text-sm text-fg-2 sm:block">{m.subheading}</p>
        </div>
        <ul className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {m.tiles.map((t, i) => {
            const p = grid.find((g) => g.title === t.title);
            if (!p) return null;
            const c = tones[t.tone];
            return (
              // Each tile spans five rows of the list's grid (subgrid), so the picture, its caption, the
              // title, the description and the footer line up across the tiles in a row.
              <Reveal
                as="li"
                key={t.title}
                delay={i * 60}
                className={`tile row-span-5 grid grid-rows-subgrid gap-y-0 rounded-[22px] p-4 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${c.bg}`}
              >
                {/* Drawn illustrations get a dashed edge, so they never read as a screenshot or a live demo. */}
                <div
                  aria-hidden="true"
                  className={`relative h-32 overflow-hidden rounded-[14px] bg-white ${t.art === "heatmap" ? "" : "p-4"} ${
                    t.art === "polling" || t.art === "recipes" ? "border-2 border-dashed border-current/15 bg-white/70" : ""
                  }`}
                >
                  {t.art === "polling" && <Polling />}
                  {t.art === "heatmap" && <Heatmap />}
                  {t.art === "recipes" && <Recipes />}
                  {t.art === "eventStudy" && <EventStudy />}
                  {(t.art === "heatmap" || t.art === "eventStudy") && (
                    <span
                      className={`absolute bottom-2 text-xs ${c.tag} ${
                        t.art === "heatmap" ? "left-2.5 rounded-full bg-white/92 px-2 py-0.5 font-semibold" : "right-3"
                      }`}
                    >
                      {t.art === "heatmap" ? m.realData : m.eventStudy.label}
                    </span>
                  )}
                </div>
                {/* Under the picture: what it is (illustration), or how to read it (the two real ones). */}
                <div className={`mt-2 text-[12.5px] leading-snug ${c.ink}`}>
                  {(t.art === "polling" || t.art === "recipes") && <p className="italic">{m.illustration}</p>}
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
                <h3 className="mt-3 text-[17px] leading-snug font-bold tracking-[-0.015em]">{p.title}</h3>
                <p className={`mt-1 text-[14px] leading-relaxed ${c.ink}`}>{p.description}</p>
                <div className="mt-3 flex flex-col gap-1.5">
                  <p className={`font-mono text-xs ${c.ink}`}>
                    {p.stack.join(" · ")} · {p.label.replace(/^Team project · /, "")}
                  </p>
                  {p.href ? (
                    <CodeLink href={p.href} title={p.title} className={c.tag} />
                  ) : (
                    <p className={`text-[12.5px] ${c.ink} opacity-80`}>{m.noCode}</p>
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
 * before sales, with 95% intervals. The slope starts before the stores open, which is the finding.
 */
function EventStudy() {
  const E = work.more.eventStudy;
  // -36% to +34% covers every interval; top is +34.
  const y = (p: number) => `${((34 - p) / 70) * 100}%`;
  const opensAt = (E.points.findIndex((p) => p.t === 0) / E.points.length) * 100;
  return (
    <div className="relative h-[calc(100%-14px)]">
      <span className="absolute inset-x-0 border-t border-dashed border-[#c9d3c2]" style={{ top: y(0) }} />
      <span className="absolute inset-y-0 border-l border-dashed border-[#46603a]" style={{ left: `${opensAt}%` }} />
      <span className="absolute top-0 ml-1.5 text-[11px] font-semibold text-[#46603a]" style={{ left: `${opensAt}%` }}>
        {E.opens}
      </span>
      <div className="grid h-full grid-cols-9">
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

// Three dishes drawn in brown ink over a peach wash: a cookie, a bowl of pasta, a salad.
const DISHES = [
  <>
    <circle cx="31" cy="24" r="15" fill="#f6d6c2" transform="translate(1.5 1.5)" stroke="none" />
    <path d="M30 9.5c8.7-.3 15.6 6.4 15.5 14.6-.1 8.6-7.2 15-15.7 14.7C21.6 38.5 15 31.9 15.4 23.6 15.8 15.8 22 9.8 30 9.5Z" />
    <circle cx="24.5" cy="19.5" r="1.7" fill="#7a4e35" />
    <circle cx="34.5" cy="17" r="1.7" fill="#7a4e35" />
    <circle cx="33" cy="28.5" r="1.7" fill="#7a4e35" />
    <circle cx="23.5" cy="29" r="1.7" fill="#7a4e35" />
    <path d="M39 23.5l1.6 1" />
  </>,
  <>
    <path d="M10 26c1 9.4 9.6 15 21 15s20-5.6 21-15Z" fill="#f6d6c2" transform="translate(1.5 1.5)" stroke="none" />
    <path d="M9.5 25.5c.8 9.4 9.4 15.6 21.4 15.6S51.5 35 52.3 25.4" />
    <path d="M7.6 25.2c11.9-1 34.6-1.1 46.6.2" />
    <path d="M17 24.6c2-6 6-8 9-4s6 1 8-3 7-3 9 7" />
    <path d="M34 12.5c1.8-2.6 1-4.6-1-5.6M27.5 13.4c1.3-2 .6-3.6-.9-4.4" />
  </>,
  <>
    <path d="M10 27c.8 8.6 9.6 14 21 14s20-5.4 21-14Z" fill="#f6d6c2" transform="translate(1.5 1.5)" stroke="none" />
    <path d="M9.4 26.6c.8 8.6 9.6 14.6 21.2 14.6s20.4-6 21.2-14.6" />
    <path d="M7.8 26.4c11.8-1 34.4-1.1 46.4.2" />
    <path d="M15 25.4c-.2-6.2 5-9.4 9.4-6.2M23.8 24.6c.6-7 8-9.4 11.4-4M34 25.2c1.6-6.2 9.2-7.2 11.2-1" />
    <circle cx="29.6" cy="20.6" r="2.4" />
  </>,
];

/** The featured-recipes carousel, fanned: three drawn dishes, the middle one favourited. */
function Recipes() {
  return (
    <>
      <div className="flex w-fit items-center gap-1.5 rounded-full border border-[#e7c9b6] px-2.5 py-1 text-[11.5px] text-[#7a4e35]">
        <Search className="size-3" />
        Search recipes
      </div>
      <div className="relative mt-2 flex justify-center">
        {DISHES.map((d, i) => (
          <div
            key={i}
            className={`relative -mx-1.5 rounded-[12px] border border-[#efd3c2] bg-[#fdf4ee] px-1.5 pt-1.5 pb-1 shadow-[var(--shadow-rest)] ${
              ["-rotate-6 translate-y-1.5", "z-10 scale-110", "rotate-6 translate-y-1.5"][i]
            }`}
          >
            <svg viewBox="0 0 62 48" className="w-[62px]" fill="none" stroke="#7a4e35" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {d}
            </svg>
            {i === 1 && <span className="absolute top-1 right-1.5 text-[12px] text-[#b5472e]">♥</span>}
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex justify-center gap-1">
        {[12, 5, 5].map((w, i) => (
          <span key={i} className="h-[5px] rounded-full" style={{ width: w, background: i ? "#efd3c2" : "#c9805a" }} />
        ))}
      </div>
    </>
  );
}

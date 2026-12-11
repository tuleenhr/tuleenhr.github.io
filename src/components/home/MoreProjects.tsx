import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { projects, work, type Project } from "@/content";
import { CodeLink } from "../CodeLink";
import { SectionTitle } from "../ui";

/**
 * Smaller and team projects as a compact list: the two most relevant first, the rest behind "show
 * more". The two with real data open a detail view (the full event-study chart with its axes, and the
 * NO2 map with its colour scale); the homepage entry itself stays one or two lines.
 */
export function MoreProjects() {
  const m = work.more;
  const grid: Project[] = projects.grid.filter((p) => p.label !== "Personal project");
  const first = m.first.map((t) => grid.find((p) => p.title === t)!);
  const rest = grid.filter((p) => !m.first.includes(p.title));

  return (
    <section aria-labelledby="more-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-14 max-w-[1344px] lg:mt-16">
        <div className="flex items-baseline justify-between gap-4">
          <SectionTitle id="more-title" number={m.number}>
            {m.heading}
          </SectionTitle>
          <p className="hidden text-sm text-fg-2 sm:block">{m.subheading}</p>
        </div>
        <ul className="mt-5 divide-y divide-hair border-y border-hair">
          {first.map((p) => (
            <Row key={p.title} p={p} />
          ))}
        </ul>
        {rest.length > 0 && (
          <details className="group/more">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 py-3 text-[15px] font-semibold text-accent-deep [&::-webkit-details-marker]:hidden">
              {m.showMore(rest.length)}
              <ChevronDown className="size-4 transition-transform group-open/more:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="divide-y divide-hair border-b border-hair">
              {rest.map((p) => (
                <Row key={p.title} p={p} />
              ))}
            </ul>
          </details>
        )}
      </div>
    </section>
  );
}

function Row({ p }: { p: Project }) {
  const m = work.more;
  const detail =
    p.title === "Did legal cannabis stores cut opioid deaths?" ? (
      <Detail label={m.resultLabel}>
        <EventStudyChart />
      </Detail>
    ) : p.title === "London air-pollution explorer" ? (
      <Detail label={m.mapLabel}>
        <No2Map />
      </Detail>
    ) : null;
  return (
    <li className="grid gap-x-8 gap-y-2 py-4 md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <h3 className="text-[17px] font-bold tracking-[-0.01em]">{p.title}</h3>
        <p className="mt-1 max-w-[75ch] text-[15px] leading-relaxed text-fg-2">{p.description}</p>
        <p className="mt-1.5 font-mono text-[12.5px] text-fg-2">
          {p.stack.join(" · ")} · {p.label}
        </p>
        {detail}
      </div>
      <div className="md:pt-0.5 md:text-right">
        {p.href ? <CodeLink href={p.href} title={p.title} className="text-accent-deep" /> : <p className="text-[13px] text-fg-2">{m.noCode}</p>}
      </div>
    </li>
  );
}

/** A disclosure under a project: its real result, full size and readable. */
function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group/d mt-2">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-[14px] font-semibold text-accent-deep [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown className="size-4 transition-transform group-open/d:rotate-180" aria-hidden="true" />
      </summary>
      <div className="mt-3 max-w-[640px] rounded-[16px] bg-white p-4 shadow-[var(--shadow-rest)] sm:p-5">{children}</div>
    </details>
  );
}

/**
 * The study's event-study plot from its real estimates (results/event_study_opioid.csv, all cohorts):
 * % change vs the year before sales (−1), with 95% bootstrap intervals, and labelled axes.
 */
function EventStudyChart() {
  const E = work.more.eventStudy;
  const W = 470;
  const H = 270;
  const pad = { l: 70, r: 10, t: 14, b: 48 };
  const ts = E.points.map((p) => p.t);
  const tMin = Math.min(...ts);
  const tMax = Math.max(...ts);
  const x = (t: number) => pad.l + ((t - tMin + 0.5) / (tMax - tMin + 1)) * (W - pad.l - pad.r);
  const yMin = -40;
  const yMax = 40;
  const y = (v: number) => pad.t + ((yMax - v) / (yMax - yMin)) * (H - pad.t - pad.b);
  const yTicks = [-40, -20, 0, 20, 40];
  const signed = (v: number, unit = "") => (v > 0 ? `+${v}${unit}` : v < 0 ? `−${-v}${unit}` : `0${unit}`);
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={E.caption} className="h-auto w-full text-fg-2">
        {yTicks.map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#9a96a3" : "#ebe8ef"} strokeDasharray={v === 0 ? "4 4" : undefined} />
            <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" fontSize="14" fill="currentColor">
              {signed(v, "%")}
            </text>
          </g>
        ))}
        {/* Sales begin between year −1 and year 0. */}
        <line x1={x(-0.5)} x2={x(-0.5)} y1={pad.t} y2={H - pad.b} stroke="#46603a" strokeDasharray="3 4" />
        <text x={x(-0.5) + 6} y={pad.t + 13} fontSize="14" fontWeight="600" fill="#46603a">
          {E.opens}
        </text>
        {E.points.map((p) => (
          <g key={p.t}>
            <line x1={x(p.t)} x2={x(p.t)} y1={y(p.hi)} y2={y(p.lo)} stroke="#b7c4ae" strokeWidth="2" />
            <circle cx={x(p.t)} cy={y(p.pct)} r="5" fill={p.t === -1 ? "#fff" : "#46603a"} stroke="#46603a" strokeWidth="2" />
            <text x={x(p.t)} y={H - pad.b + 20} textAnchor="middle" fontSize="14" fill="currentColor">
              {signed(p.t)}
            </text>
          </g>
        ))}
        <text x={(pad.l + W - pad.r) / 2} y={H - 4} textAnchor="middle" fontSize="14" fill="currentColor">
          {E.xLabel}
        </text>
        <text transform={`translate(14 ${(pad.t + H - pad.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize="14" fill="currentColor">
          {E.yLabel}
        </text>
      </svg>
      <figcaption className="mt-2 text-[13px] leading-snug text-fg-2">{E.caption}</figcaption>
    </figure>
  );
}

/** The real 2023 NO2 map of London with its two hotspots named and its colour scale. */
function No2Map() {
  const m = work.more;
  const n = m.no2;
  return (
    <figure>
      <div className="relative overflow-hidden rounded-[10px]">
        <Image
          src={n.src}
          alt="Map of annual mean NO₂ across Greater London in 2023: highest in central London and around Heathrow, lowest at the edges."
          width={59}
          height={46}
          unoptimized
          className="h-auto w-full [image-rendering:pixelated]"
        />
        {n.labels.map((l) => (
          <span
            key={l.text}
            aria-hidden="true"
            className="absolute rounded-full bg-white/90 px-2 py-0.5 text-[12px] font-semibold whitespace-nowrap text-fg"
            style={{ left: `${l.x * 100}%`, top: `${l.y * 100}%` }}
          >
            {l.text}
          </span>
        ))}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-fg-2">
        <span>{m.no2Scale.label}</span>
        <span className="ml-auto font-mono text-[12px]">{m.no2Scale.low}</span>
        <span aria-hidden="true" className="h-2 w-24 rounded-full bg-[linear-gradient(90deg,#faeed6,#f3b485,#b8473f,#962634)]" />
        <span className="font-mono text-[12px]">{m.no2Scale.high}</span>
      </figcaption>
    </figure>
  );
}

import { Search } from "lucide-react";
import { projects, work, type Project } from "@/content";
import { Reveal } from "../ui";

const tones = {
  butter: { bg: "bg-[#f6edcf]", ink: "text-[#4f4630]", tag: "text-[#6e5a1f]" },
  sky: { bg: "bg-[#e1ecf6]", ink: "text-[#2f4257]", tag: "text-[#2d4c6e]" },
  peach: { bg: "bg-[#f8e4d8]", ink: "text-[#5a3e2e]", tag: "text-[#7a4e35]" },
} as const;

// Air-pollution heat map: 33 cells (11 × 3), a quiet nod to "30+ boroughs". Shades only, no data.
const HEAT = ["#f2c6a0", "#f0a884", "#e8836a", "#f7dcc0", "#e8836a", "#d65f55", "#f0a884", "#f7dcc0", "#f2c6a0", "#e8836a", "#f7dcc0", "#f7dcc0", "#e8836a", "#d65f55", "#c24848", "#d65f55", "#e8836a", "#f2c6a0", "#f0a884", "#f7dcc0", "#f2c6a0", "#f0a884", "#f2c6a0", "#f0a884", "#e8836a", "#d65f55", "#e8836a", "#f0a884", "#f7dcc0", "#f2c6a0", "#f7dcc0", "#f0a884", "#f7dcc0"];

/** Three smaller projects as coloured tiles. No screenshots exist, so each visual is a labelled illustration. */
export function MoreProjects() {
  const grid: Project[] = projects.grid;
  const m = work.more;
  return (
    <section aria-labelledby="more-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-16 max-w-[1344px] lg:mt-20">
        <div className="flex items-baseline justify-between gap-4">
          {/* Numbered like Featured work, About and Journey. */}
          <h2 id="more-title" className="flex items-baseline gap-3 text-[1.85rem] leading-none font-bold tracking-[-0.035em] sm:text-[2rem]">
            <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{m.number}</span>
            {m.heading}
          </h2>
          <p className="hidden text-sm text-fg-2 sm:block">{m.subheading}</p>
        </div>
        <ul className="mt-5 grid gap-6 md:grid-cols-3">
          {m.tiles.map((t, i) => {
            const p = grid.find((g) => g.title === t.title);
            if (!p) return null;
            const c = tones[t.tone];
            return (
              <Reveal as="li" key={t.title} delay={i * 60} className={`rounded-[26px] p-5 ${c.bg}`}>
                <div aria-hidden="true" className="relative h-40 rounded-[16px] bg-white p-4">
                  {t.art === "polling" && <Polling />}
                  {t.art === "heatmap" && <Heatmap />}
                  {t.art === "recipes" && <Recipes />}
                  <span className={`absolute right-3 bottom-2 text-xs ${c.tag}`}>{m.illustration}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.015em]">{p.title}</h3>
                <p className={`mt-1.5 text-[15px] leading-relaxed ${c.ink}`}>{p.description}</p>
                <p className={`mt-3 font-mono text-xs ${c.ink}`}>
                  {p.stack.join(" · ")} · {p.label.replace(/^Team project · /, "")}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Polling() {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-bold">Leaderboard</span>
        <span className="rounded-full bg-[#f6edcf] px-2 py-0.5 font-mono text-xs">join by room code</span>
      </div>
      <div className="mt-4 grid gap-2.5">
        {[82, 64, 47].map((w, i) => (
          <div key={w} className="flex items-center gap-2">
            <span className="w-3 font-mono text-xs">{i + 1}</span>
            <span className="h-3.5 rounded-full" style={{ width: `${w}%`, background: ["#e3b93c", "#ebcb6a", "#f1da97"][i] }} />
          </div>
        ))}
      </div>
    </>
  );
}

function Heatmap() {
  return (
    <>
      <span className="text-[13px] font-bold">Boroughs · heat map</span>
      <div className="mt-2.5 grid w-fit grid-cols-[repeat(11,18px)] gap-1">
        {HEAT.map((c, i) => (
          <span key={i} className="size-[18px] rounded-[4px]" style={{ background: c }} />
        ))}
      </div>
      <svg viewBox="0 0 200 30" preserveAspectRatio="none" className="mt-2 h-6 w-full" fill="none" stroke="#3966ae" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 24 24 18 46 21 68 10 90 14 112 6 134 12 156 4 178 10 198 7" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}

function Recipes() {
  return (
    <>
      <div className="flex items-center gap-2 rounded-full border border-[#e7c9b6] px-3 py-1.5 text-[13px] text-[#7a4e35]">
        <Search className="size-3.5" />
        Search recipes
      </div>
      <div className="mt-2.5 flex gap-1.5 text-xs">
        <span className="rounded-full bg-[#f8e4d8] px-2 py-1">Cook time ▾</span>
        <span className="rounded-full bg-[#f8e4d8] px-2 py-1">Difficulty ▾</span>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="h-9 flex-1 rounded-[10px] bg-[#f3cdb6]" />
        <span className="relative h-9 flex-1 rounded-[10px] bg-[#efbfa3]">
          <span className="absolute top-1 right-1.5 text-[13px] text-[#b5472e]">♥</span>
        </span>
        <span className="h-9 flex-1 rounded-[10px] bg-[#f6dccb]" />
      </div>
    </>
  );
}

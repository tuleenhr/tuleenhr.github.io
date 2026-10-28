import Image from "next/image";
import { projects, work, type Project } from "@/content";
import { CodeLink } from "../CodeLink";
import { Reveal } from "../ui";

const tones = {
  butter: { bg: "bg-[#f6edcf]", ink: "text-[#4f4630]", accent: "text-[#6e5a1f]", node: "border-[#c9a53a]" },
  sky: { bg: "bg-[#dce9f5]", ink: "text-[#2f4257]", accent: "text-[#2d4c6e]", node: "border-[#5b7fa8]" },
  peach: { bg: "bg-[#f8e4d8]", ink: "text-[#5a3e2e]", accent: "text-[#7a4e35]", node: "border-[#c9805a]" },
} as const;
type Tone = keyof typeof tones;

/**
 * Three smaller projects. The air-pollution explorer leads, wide, with a heat map drawn from the
 * real data it was built on; the two team projects follow, each with a small flow of the parts I
 * built (labels only: no screenshots exist, so nothing pretends to be their interface).
 * From 1024px: the explorer in columns 1–7 and the two team projects stacked in 8–12.
 */
export function MoreProjects() {
  const grid: Project[] = projects.grid;
  const m = work.more;
  const [lead, ...rest] = m.tiles.map((t) => ({ ...t, p: grid.find((g) => g.title === t.title)! }));

  return (
    <section aria-labelledby="more-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-16 max-w-[1344px] lg:mt-24">
        <div className="flex items-baseline justify-between gap-4">
          {/* Numbered like Featured work, About and Journey. */}
          <h2 id="more-title" className="flex items-baseline gap-3 text-[1.85rem] leading-none font-bold tracking-[-0.035em] sm:text-[2rem]">
            <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{m.number}</span>
            {m.heading}
          </h2>
          <p className="hidden text-sm text-fg-2 sm:block">{m.subheading}</p>
        </div>

        <ul className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal as="li" className={`rounded-[28px] p-5 sm:p-7 lg:col-span-7 ${tones[lead.tone].bg}`}>
            <Explorer p={lead.p} tone={lead.tone} />
          </Reveal>
          <li className="grid gap-6 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-8">
            {rest.map((t, i) => (
              <Reveal key={t.title} delay={(i + 1) * 60} className={`rounded-[28px] p-5 sm:p-6 ${tones[t.tone].bg}`}>
                <TeamProject p={t.p} tone={t.tone} steps={m.diagrams[t.art as "polling" | "recipes"]} />
              </Reveal>
            ))}
          </li>
        </ul>
      </div>
    </section>
  );
}

function Meta({ p, tone }: { p: Project; tone: Tone }) {
  const c = tones[tone];
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
      <p className={`font-mono text-xs ${c.ink}`}>
        {p.stack.join(" · ")} · {p.label.replace(/^Team project · /, "")}
      </p>
      {p.href && <CodeLink href={p.href} title={p.title} className={c.accent} />}
    </div>
  );
}

/** The explorer: copy on one side, the real NO2 map on the other (stacked below 640px). */
function Explorer({ p, tone }: { p: Project; tone: Tone }) {
  const c = tones[tone];
  const n = work.more.no2;
  return (
    <div className="grid gap-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-center">
      <div>
        <h3 className="text-[1.6rem] leading-tight font-bold tracking-[-0.025em]">{p.title}</h3>
        <p className={`mt-2 leading-relaxed ${c.ink}`}>{p.description}</p>
        <Meta p={p} tone={tone} />
      </div>
      <figure>
        <div className="relative overflow-hidden rounded-[14px] bg-white shadow-[var(--shadow-rest)]">
          <Image
            src={n.src}
            alt={n.alt}
            width={n.width}
            height={n.height}
            unoptimized
            className="block h-auto w-full [image-rendering:pixelated]"
          />
          {n.labels.map((l) => (
            <span
              key={l.text}
              aria-hidden="true"
              className="absolute -translate-y-1/2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-fg shadow-[var(--shadow-rest)]"
              style={{ left: `${l.x * 100}%`, top: `${l.y * 100}%` }}
            >
              {l.text}
            </span>
          ))}
        </div>
        <figcaption className={`mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs ${c.ink}`}>
          <span>{n.caption}</span>
          <span className="inline-flex items-center gap-2 font-mono">
            {n.scale.low}
            <span aria-hidden="true" className="h-2 w-16 rounded-full bg-[linear-gradient(90deg,#faeed6,#f4b787,#e27056,#962634)]" />
            {n.scale.high} {n.scale.unit}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

/** A team project: title, what it is, and the parts I built. */
function TeamProject({ p, tone, steps }: { p: Project; tone: Tone; steps: { label: string; steps: readonly string[] } }) {
  const c = tones[tone];
  return (
    <div>
      <h3 className="text-[1.3rem] leading-tight font-bold tracking-[-0.02em]">{p.title}</h3>
      <p className={`mt-1.5 text-[15px] leading-relaxed ${c.ink}`}>{p.description}</p>
      <p className={`mt-4 font-mono text-[11px] tracking-[0.08em] uppercase ${c.accent}`}>{steps.label}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {steps.steps.map((s) => (
          <li key={s} className={`rounded-full border-[1.5px] bg-white/70 px-2.5 py-1 text-[13px] font-semibold ${c.node}`}>
            {s}
          </li>
        ))}
      </ul>
      <Meta p={p} tone={tone} />
    </div>
  );
}

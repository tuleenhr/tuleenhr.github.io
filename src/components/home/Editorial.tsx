import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { fiddlieWindows, path, personal, projects, work, type Project } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { ReorderDemo } from "../case/FiddlieDemos";
import { CodeLink } from "../CodeLink";
import { Reveal } from "../ui";
import { CityRoute } from "./CityRoute";
import { Doodles } from "./Doodles";
import { PhotoGallery } from "./PhotoGallery";
import { RespawnDemo, SidekickBrief } from "./ProjectDemos";

/**
 * The work under KBT, in one reading order: Fiddlie full width, then the personal projects
 * (Respawn and Sidekick) as a smaller row of two from 768px. About and Journey follow later, after
 * More things I've built, as background (see Background).
 */
export function Editorial() {
  const grid: Project[] = projects.grid;
  const respawn = grid.find((p) => p.demo === "respawn")!;
  const sidekick = grid.find((p) => p.demo === "sidekick")!;

  return (
    <div className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-6 grid max-w-[1344px] gap-6">
        <Reveal>
          <Fiddlie />
        </Reveal>
        {/* Personal projects: a smaller secondary row under the two main pieces of work. */}
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <Respawn project={respawn} />
          </Reveal>
          <Reveal delay={60} className="h-full">
            <Sidekick project={sidekick} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/**
 * Background, after the work: About and Journey side by side from 1024px, the same height.
 */
export function Background() {
  return (
    <div className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-12 grid max-w-[1344px] gap-6 lg:mt-14 lg:grid-cols-2">
        <Reveal className="h-full">
          <About />
        </Reveal>
        <Reveal delay={60} className="h-full">
          <Journey />
        </Reveal>
      </div>
    </div>
  );
}

/* ---------------- Fiddlie ---------------- */

/** A real screen in a browser-window frame: three dots and a label in the title bar. */
function BrowserWindow({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <figure className={`overflow-hidden rounded-[12px] bg-white shadow-[var(--shadow-lift)] ${className}`}>
      <figcaption className="flex h-9 items-center gap-1.5 border-b border-hair bg-[#f6f5f8] px-4 text-[12.5px] text-fg-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="size-2.5 rounded-full bg-fg/15" />
        </span>
        <span className="ml-3 truncate">{label}</span>
      </figcaption>
      {children}
    </figure>
  );
}

/**
 * Fiddlie: a desktop web app, so desktop windows on dusty pink (KBT is phones on lilac).
 * From 768px: the name, promise and summary in columns 1–7 with the case-study link under them; the
 * studio's real project list in 8–12, bottom-aligned, with the one handwritten note above it; and
 * the client's view of one project below, with the live milestone-reorder demo where the real
 * stage timeline sits; the studio window reaches down behind its top edge (the one overlap). Only the
 * client window shows a timeline. Below 768px: intro, the live demo, then the link.
 */
function Fiddlie() {
  const f = work.fiddlie;
  const studio = fiddlieWindows.studio;
  return (
    <article
      id={f.id}
      aria-labelledby="fiddlie-title"
      className="grid gap-y-5 rounded-[28px] bg-[#f0cbd7] p-6 sm:rounded-[36px] sm:p-8 lg:px-12 lg:py-9 md:grid-cols-12 md:gap-x-8 md:gap-y-5"
    >
      <div className="md:col-span-7 md:row-start-1">
        <h3 id="fiddlie-title" className="text-[clamp(2.6rem,4.4vw,3.5rem)] leading-none font-bold tracking-[-0.055em]">
          {f.title}
        </h3>
        {/* Each item stays on one line, so a wrap never splits "6 weeks". */}
        <p className="mt-3 flex flex-wrap gap-x-1.5 text-[15px] font-semibold text-[#7d2a4b]">
          {[f.status, ...f.role.split(" · "), f.duration].map((item, i, all) => (
            <span key={item} className="whitespace-nowrap">
              {item}
              {i < all.length - 1 && <span aria-hidden="true"> ·</span>}
            </span>
          ))}
        </p>
        <p className="mt-4 max-w-[26rem] text-[clamp(1.25rem,1.8vw,1.55rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-balance">
          {f.tagline}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-[#4f3a44]">
          <span className="sm:hidden">{f.summaryShort}</span>
          <span className="hidden sm:inline">{f.summary}</span>
        </p>
      </div>

      <div className="hidden md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1 md:-mb-14 md:flex md:flex-col md:justify-end md:gap-4">
        <p className="-rotate-3 font-hand text-[clamp(1.4rem,2vw,1.8rem)] leading-none font-semibold text-[#7d2a4b]">
          {f.note}
          <svg
            viewBox="0 0 50 60"
            aria-hidden="true"
            className="mt-1 ml-[55%] block w-9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 4 C30 12 40 30 36 54 M28 46 L36 55 L44 46" />
          </svg>
        </p>
        <BrowserWindow label={studio.label}>
          <Image src={studio.image.src} alt={studio.image.alt} width={studio.image.width} height={studio.image.height} sizes="(min-width: 1280px) 280px, 32vw" className="h-auto w-full" />
        </BrowserWindow>
      </div>

      <BrowserWindow label={f.screen.label} className="relative z-10 md:col-span-9 lg:col-span-8 md:row-start-3">
        <Image src={f.screenHead.src} alt={f.screenHead.alt} width={f.screenHead.width} height={f.screenHead.height} sizes="(min-width: 1280px) 660px, 92vw" className="h-auto w-full" />
        <ReorderDemo tone="embedded" />
      </BrowserWindow>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:col-span-7 md:row-start-2">
        <ButtonLink href={f.story.href} variant="primary">
          {f.story.label} <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
        <p className="font-mono text-[12.5px] text-[#7d2a4b]">{f.shortStack.join(" · ")}</p>
      </div>
    </article>
  );
}

/**
 * Respawn: a game, so a dark card in the app's own violet and pink. Copy first, then the live XP
 * HUD as the main visual (it's the real interaction, not a screenshot).
 */
function Respawn({ project: p }: { project: Project }) {
  const r = work.respawn;
  return (
    <article aria-labelledby="respawn-title" className="flex h-full flex-col rounded-[28px] bg-rs-bg p-6 text-[#f4f1ff]">
      <p className="font-mono text-xs tracking-[0.08em] text-rs-violet uppercase">{r.label}</p>
      <h3 id="respawn-title" className="mt-2 text-[clamp(1.9rem,2.4vw,2.2rem)] leading-none font-bold tracking-[-0.05em]">
        {r.title}
      </h3>
      <p className="mt-2 text-lg font-semibold text-rs-pink">{r.tagline}</p>
      <p className="mt-2.5 text-[15px] leading-relaxed text-white/72">{p.short}</p>
      {/* Centred in any height the row gives the card beyond its own content. */}
      <div className="my-auto pt-5">
        <RespawnDemo
          note={<span className="-rotate-3 font-hand text-[1.4rem] leading-none font-semibold whitespace-nowrap text-rs-pink">{r.note}</span>}
        />
      </div>
      {/* Same footer as Sidekick's: the code link, then one line of what it runs on. */}
      <div className="flex flex-col items-start gap-1.5 pt-5">
        <CodeLink href={r.href} title={r.title} className="text-rs-violet [--focus:#f9a8d4]" />
        <p className="text-[13px] text-white/60">{p.stack.slice(0, 3).join(" · ")}</p>
      </div>
    </article>
  );
}

/**
 * Sidekick: the name and what it does first, then the sample morning brief as the main visual: a
 * white briefing sheet, straight and inside the mint card, as Respawn's HUD sits inside its own.
 */
function Sidekick({ project: p }: { project: Project }) {
  const s = work.sidekick;
  return (
    <article aria-labelledby="sidekick-title" className="flex h-full flex-col rounded-[28px] bg-[#cfeadf] p-6">
      <p className="font-mono text-xs tracking-[0.08em] text-[#1f5c4a] uppercase">{s.label}</p>
      <h3 id="sidekick-title" className="mt-2 text-[clamp(1.9rem,2.4vw,2.2rem)] leading-none font-bold tracking-[-0.05em] text-[#10382c]">
        {s.title}
      </h3>
      <p className="mt-2 text-lg font-semibold text-[#1f5c4a]">{s.tagline}</p>
      <p className="mt-2.5 text-[15px] leading-relaxed text-[#36514a]">{p.short}</p>
      {/* Centred in any height the row gives the card beyond its own content, like Respawn's HUD. */}
      <div className="my-auto pt-5">
        <SidekickBrief />
      </div>
      <div className="flex flex-col items-start gap-1.5 pt-5">
        <CodeLink href={s.href} title={s.title} className="text-[#1f5c4a]" />
        <p className="text-[13px] text-[#44524d]">
          {s.integrationsLabel} {s.integrations.join(" and ")} · {s.model}
        </p>
      </div>
    </article>
  );
}

/* ---------------- About & Journey ---------------- */

function SectionTitle({ id, number, children }: { id: string; number: string; children: string }) {
  return (
    <h2 id={id} className="flex items-baseline gap-3 text-[1.85rem] leading-none font-bold tracking-[-0.035em] whitespace-nowrap sm:text-[2rem]">
      <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{number}</span>
      {children}
    </h2>
  );
}

function About() {
  const a = personal;
  return (
    <section id="about" aria-labelledby="about-title" className="h-full rounded-[24px] bg-[#f3eee8] p-6 sm:p-7">
      <SectionTitle id="about-title" number={a.number}>
        {a.heading}
      </SectionTitle>

      {/* Photo and hello side by side from 1024px (About shares its row with Journey there), stacked below. */}
      <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] sm:items-start">
        {/* The portrait leads (4:5, left); the whole photobooth strip, which opens the gallery, lies
            over its lower right like a print, tilted 3° (the one overlap). */}
        <div className="relative max-w-[260px] pb-6">
          <Image
            src={a.portrait.src}
            alt={a.portrait.alt}
            width={a.portrait.width}
            height={a.portrait.height}
            sizes="(min-width: 640px) 190px, 50vw"
            className="aspect-[4/5] h-auto w-[72%] rounded-[16px] object-cover object-[45%_25%]"
          />
          <div className="absolute right-0 bottom-0 w-[46%] rotate-3 rounded-[20px] bg-white p-1.5 shadow-[var(--shadow-lift)]">
            <PhotoGallery />
          </div>
        </div>
        <div>
          <p className="text-[1.3rem] leading-[1.15] font-bold tracking-[-0.02em]">{a.hello}</p>
          <p className="mt-2 text-[15px] leading-[1.6] text-fg-2">
            <span className="sm:hidden">{a.bodyShort}</span>
            <span className="hidden sm:inline">{a.body}</span>
          </p>
        </div>
      </div>
      {/* Building, then the three things in its last line, drawn. */}
      <Doodles className="mt-3" />

      <div className="mt-5 border-t border-[#e4dcd2] pt-5">
        <p className="font-hand text-[1.4rem] leading-none font-semibold text-accent-deep">{a.note}</p>
        <div className="mt-3">
          <CityRoute />
        </div>
        <p className="mt-4 text-[13.5px] text-fg-2">{a.languages}</p>
      </div>
    </section>
  );
}

// The connector between two journey markers: a dashed line that bends gently, like the route in About.
// It stretches to each row's height; the stroke keeps its width (non-scaling-stroke).
function Connector({ flip }: { flip: boolean }) {
  return (
    <span aria-hidden="true" className="absolute top-[9.5px] -bottom-[9.5px] left-0 w-7">
      <svg viewBox="0 0 28 100" preserveAspectRatio="none" className="block h-full w-full overflow-visible">
        <path
          d={flip ? "M14 0 C 26 30, 26 70, 14 100" : "M14 0 C 2 30, 2 70, 14 100"}
          fill="none"
          stroke="#a594ee"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** The timeline: a dot per milestone (filled for the role I'm in now), then its dates and title. From
 *  1024px the rows share the card's height, so it matches About beside it. */
function Journey() {
  const rows = path.rows;
  return (
    <section id="journey" aria-labelledby="journey-title" className="flex h-full flex-col rounded-[24px] bg-[#f1eff5] p-6 sm:p-7">
      <SectionTitle id="journey-title" number={path.number}>
        {path.heading}
      </SectionTitle>
      <ol className="mt-6 flex flex-1 flex-col">
        {rows.map((r, i) => {
          const current = "current" in r && r.current;
          const last = i === rows.length - 1;
          return (
            <li key={r.title + r.dates} className={`relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 ${last ? "" : "pb-5 lg:flex-1"}`}>
              {!last && <Connector flip={i % 2 === 1} />}
              <span aria-hidden="true" className="relative z-10 flex h-[19px] w-7 items-center justify-center">
                <span className={`size-3.5 rounded-full border-2 border-accent-deep ${current ? "bg-accent-deep" : "bg-[#f1eff5]"}`} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[12.5px] leading-[19px] text-fg-2">{r.dates}</p>
                <p className="mt-0.5 text-[16px] leading-snug font-semibold">{r.title}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

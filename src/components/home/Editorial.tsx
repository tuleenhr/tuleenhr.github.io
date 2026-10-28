import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { fiddlieWindows, path, personal, projects, work, type Project } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { ReorderDemo } from "../case/FiddlieDemos";
import { GitHubIcon, Reveal } from "../ui";
import { CityRoute } from "./CityRoute";
import { PhotoGallery } from "./PhotoGallery";
import { RespawnDemo, SidekickBrief } from "./ProjectDemos";

/**
 * The editorial grid under KBT. On a 12-column grid from 1280px:
 * left 8 — Fiddlie, then Respawn and Sidekick side by side; right 4 — About, then Journey.
 * From 768px to 1280px the projects run full width and About and Journey sit side by side under them;
 * below 768px everything stacks in reading order. From 1280px Journey stretches to the bottom of the
 * projects column, its rows sharing the extra height, so the two columns end together.
 */
export function Editorial() {
  const grid: Project[] = projects.grid;
  const respawn = grid.find((p) => p.demo === "respawn")!;
  const sidekick = grid.find((p) => p.demo === "sidekick")!;

  return (
    <div className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-8 grid max-w-[1344px] gap-8 xl:grid-cols-12">
        <div className="grid gap-8 xl:col-span-8">
          <Reveal>
            <Fiddlie />
          </Reveal>
          {/* Extra room above, for Sidekick's brief breaking out of its card's top edge. */}
          <div className="grid gap-x-8 gap-y-16 pt-6 md:grid-cols-2">
            <Reveal>
              <Respawn project={respawn} />
            </Reveal>
            <Reveal delay={60}>
              <Sidekick project={sidekick} />
            </Reveal>
          </div>
        </div>
        <div className="grid items-start gap-8 md:grid-cols-2 xl:col-span-4 xl:grid-cols-1 xl:grid-rows-[auto_1fr] xl:items-stretch">
          <Reveal>
            <About />
          </Reveal>
          <Reveal className="xl:h-full">
            <Journey />
          </Reveal>
        </div>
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
 * The name and promise lead in large type, then the two sides of the portal as real screens:
 * the studio's project list behind, set right, and the client's view of one project in front,
 * lower left, with the live milestone-reorder demo where the real stage timeline sits. Only the
 * front window shows a timeline.
 */
function Fiddlie() {
  const f = work.fiddlie;
  const studio = fiddlieWindows.studio;
  return (
    <article id={f.id} aria-labelledby="fiddlie-title" className="rounded-[32px] bg-[#f0cbd7] p-6 sm:rounded-[40px] sm:p-10">
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <h3 id="fiddlie-title" className="text-[clamp(3rem,6vw,4.75rem)] leading-none font-bold tracking-[-0.055em]">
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
          <p className="mt-6 max-w-[26rem] text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-balance">
            {f.tagline}
          </p>
        </div>
        <div className="md:col-span-5 md:pt-2">
          <p className="leading-relaxed text-[#4f3a44]">{f.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href={f.story.href} variant="primary">
              {f.story.label} <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <p className="font-mono text-[12.5px] text-[#7d2a4b]">{f.shortStack.join(" · ")}</p>
          </div>
        </div>
      </div>

      {/* The studio's list behind (set right), the client's project in front (the one overlap). */}
      <div className="relative mt-10 sm:mt-12">
        {/* In the pink left free by the stagger, pointing down at the live timeline (from 640px). */}
        <p className="absolute top-[4%] left-[2%] hidden -rotate-3 font-hand text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none font-semibold text-[#7d2a4b] sm:block">
          {f.note}
          <svg
            viewBox="0 0 50 60"
            aria-hidden="true"
            className="mt-2 ml-[45%] block w-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 4 C30 12 40 30 36 54 M28 46 L36 55 L44 46" />
          </svg>
        </p>
        <BrowserWindow label={studio.label} className="ml-auto w-[82%] md:w-[64%]">
          <Image src={studio.image.src} alt={studio.image.alt} width={studio.image.width} height={studio.image.height} sizes="(min-width: 1280px) 500px, 70vw" className="h-auto w-full" />
        </BrowserWindow>
        <BrowserWindow label={f.screen.label} className="relative z-10 -mt-[18%] w-full md:-mt-[15%] md:w-[84%]">
          <Image src={f.screenHead.src} alt={f.screenHead.alt} width={f.screenHead.width} height={f.screenHead.height} sizes="(min-width: 1280px) 740px, 92vw" className="h-auto w-full" />
          <ReorderDemo tone="embedded" />
          <Image src={f.screenDetail.src} alt={f.screenDetail.alt} width={f.screenDetail.width} height={f.screenDetail.height} sizes="(min-width: 1280px) 740px, 92vw" className="h-auto w-full" />
        </BrowserWindow>
      </div>
    </article>
  );
}

/* ---------------- Respawn & Sidekick ---------------- */

function CodeLink({ href, title, className }: { href: string; title: string; className: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 text-[14.5px] font-semibold underline-offset-4 hover:underline ${className}`}
    >
      <GitHubIcon className="size-4" />
      {work.codeLabel}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      <span className="sr-only">for {title} on GitHub (opens in a new tab)</span>
    </a>
  );
}

/**
 * Respawn: a game, so a dark card in the app's own violet and pink. Copy first, then the live XP
 * HUD as the main visual (it's the real interaction, not a screenshot).
 */
function Respawn({ project: p }: { project: Project }) {
  const r = work.respawn;
  return (
    <article aria-labelledby="respawn-title" className="flex h-full flex-col rounded-[32px] bg-rs-bg p-6 text-[#f4f1ff] sm:p-8">
      <p className="font-mono text-xs tracking-[0.08em] text-rs-violet uppercase">{r.label}</p>
      <h3 id="respawn-title" className="mt-3 text-[clamp(2.5rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.05em]">
        {r.title}
      </h3>
      <p className="mt-2 text-lg font-semibold text-rs-pink">{r.tagline}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-white/72">{p.description}</p>
      <div className="mt-7">
        <RespawnDemo />
      </div>
      <p className="mt-4 -rotate-3 text-right font-hand text-2xl leading-none font-semibold text-rs-pink">{r.note}</p>
      {/* Same footer as Sidekick's: the code link, then one line of what it runs on. */}
      <div className="mt-auto flex flex-col items-start gap-2 pt-6">
        <CodeLink href={r.href} title={r.title} className="text-rs-violet [--focus:#f9a8d4]" />
        <p className="text-[13px] text-white/60">{p.stack.join(" · ")}</p>
      </div>
    </article>
  );
}

/**
 * Sidekick: the opposite composition. The sample morning brief leads as a white briefing sheet,
 * tilted a degree and breaking out of the mint card's top edge (the one overlap); the copy follows.
 */
function Sidekick({ project: p }: { project: Project }) {
  const s = work.sidekick;
  return (
    <article aria-labelledby="sidekick-title" className="flex h-full flex-col rounded-[32px] bg-[#cfeadf] p-6 sm:p-8">
      <div className="-mt-16 sm:-mt-[72px]">
        <SidekickBrief sheetClassName="-rotate-1" />
      </div>
      <p className="mt-8 font-mono text-xs tracking-[0.08em] text-[#1f5c4a] uppercase">{s.label}</p>
      <h3 id="sidekick-title" className="mt-3 text-[clamp(2.5rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.05em] text-[#10382c]">
        {s.title}
      </h3>
      <p className="mt-2 text-lg font-semibold text-[#1f5c4a]">{s.tagline}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-[#36514a]">{p.description}</p>
      <div className="mt-auto flex flex-col items-start gap-2 pt-6">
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
    <section id="about" aria-labelledby="about-title" className="rounded-[24px] bg-[#f3eee8] p-6 sm:p-8">
      <SectionTitle id="about-title" number={a.number}>
        {a.heading}
      </SectionTitle>

      {/* Two photos as one pair of equal height: the portrait (4:5) and the whole photobooth strip,
          which opens the gallery. Column widths follow the two aspect ratios, so neither is cropped oddly. */}
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_minmax(0,0.705fr)] gap-4">
        <Image
          src={a.portrait.src}
          alt={a.portrait.alt}
          width={a.portrait.width}
          height={a.portrait.height}
          sizes="(min-width: 1280px) 220px, (min-width: 768px) 28vw, 52vw"
          className="aspect-[4/5] h-auto w-full rounded-[16px] object-cover object-[45%_25%]"
        />
        <PhotoGallery />
      </div>
      <p className="mt-6 text-[1.45rem] leading-[1.15] font-bold tracking-[-0.02em]">{a.hello}</p>
      <p className="mt-3 text-[15.5px] leading-[1.65] text-fg-2">{a.body}</p>

      <div className="mt-7 border-t border-[#e4dcd2] pt-6">
        <p className="font-hand text-[1.6rem] leading-none font-semibold text-accent-deep">{a.note}</p>
        <div className="mt-4">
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
    <span aria-hidden="true" className="absolute top-[17px] -bottom-[17px] left-0 w-7">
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

const PLANE_PATH = "M7 0 2 -1 -1 -6 -3 -6 -1.5 -1 -5 -1 -6.5 -3 -8 -3 -7 0 -8 3 -6.5 3 -5 1 -1.5 1 -3 6 -1 6 2 1Z";

function Journey() {
  const rows = path.rows;
  return (
    <section id="journey" aria-labelledby="journey-title" className="rounded-[24px] bg-[#f1eff5] p-6 sm:p-8 xl:flex xl:h-full xl:flex-col">
      <SectionTitle id="journey-title" number={path.number}>
        {path.heading}
      </SectionTitle>
      <ol className="mt-7 xl:flex xl:flex-1 xl:flex-col">
        {rows.map((r, i) => {
          const current = "current" in r && r.current;
          const last = i === rows.length - 1;
          const photo = "photo" in r ? r.photo : undefined;
          return (
            <li key={r.title + r.dates} className={`relative grid grid-cols-[28px_minmax(0,1fr)_auto] gap-x-4 ${last ? "" : "pb-7 xl:flex-1"}`}>
              {!last && <Connector flip={i % 2 === 1} />}
              {/* Marker: a ring, filled for the role I'm in now; the exchange year ends the path with the route's plane. */}
              <span aria-hidden="true" className="relative z-10 mt-[3px] flex size-7 items-center justify-center">
                {last ? (
                  <svg viewBox="-9 -7 18 14" className="size-5 rotate-90 fill-accent-deep">
                    <path d={PLANE_PATH} />
                  </svg>
                ) : (
                  <span className={`size-3.5 rounded-full border-2 border-accent-deep ${current ? "bg-accent-deep" : "bg-[#f1eff5]"}`} />
                )}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[12.5px] text-fg-2">{r.dates}</p>
                <p className="mt-1 text-[16px] leading-snug font-semibold">{r.title}</p>
                <p className="text-[14.5px] text-fg-2">{r.place}</p>
              </div>
              {photo ? (
                <Image src={photo.src} alt={photo.alt} width={480} height={640} sizes="96px" className="aspect-[4/5] h-auto w-[84px] rounded-[12px] object-cover sm:w-24" />
              ) : (
                <span />
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

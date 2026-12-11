import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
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
 * The work under KBT: Fiddlie full width, then the personal projects (Respawn and Sidekick) with
 * About beside them from 1280px (stacked cards on the left, About in the narrower right column).
 * From 768px to 1280px the two cards share a row and About follows full width.
 */
export function Editorial() {
  const grid: Project[] = projects.grid;
  const respawn = grid.find((p) => p.demo === "respawn")!;
  const sidekick = grid.find((p) => p.demo === "sidekick")!;

  return (
    <div className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-5 grid max-w-[1344px] gap-5">
        <Reveal>
          <Fiddlie />
        </Reveal>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="grid gap-5 md:grid-cols-2 xl:auto-rows-fr xl:grid-cols-1">
            <Reveal className="h-full">
              <Respawn project={respawn} />
            </Reveal>
            <Reveal delay={60} className="h-full">
              <Sidekick project={sidekick} />
            </Reveal>
          </div>
          <Reveal delay={60} className="h-full">
            <About />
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
 * From 1024px: the name, promise and summary on the left with the case-study link; on the right the
 * client's view of a project, with the live milestone-reorder demo, in front of the studio's real
 * project list (the one overlap), with the handwritten note above. Below 1024px: the intro, then the
 * client window with the demo.
 */
function Fiddlie() {
  const f = work.fiddlie;
  const studio = fiddlieWindows.studio;
  return (
    <article
      id={f.id}
      aria-labelledby="fiddlie-title"
      className="grid gap-6 rounded-[28px] bg-[#f0cbd7] p-5 sm:rounded-[32px] sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:px-10 lg:py-7"
    >
      <div className="lg:col-span-5">
        <h3 id="fiddlie-title" className="text-[clamp(2.3rem,3.4vw,2.9rem)] leading-none font-bold tracking-[-0.055em]">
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
        <p className="mt-3 max-w-[24rem] text-[clamp(1.15rem,1.5vw,1.35rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance">
          {f.tagline}
        </p>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4f3a44]">{f.summaryShort}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ButtonLink href={f.story.href} variant="primary">
            {f.story.label} <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <p className="font-mono text-[12.5px] text-[#7d2a4b]">{f.shortStack.join(" · ")}</p>
        </div>
      </div>

      <div className="relative lg:col-span-7 lg:pt-14">
        {/* The studio's project list, behind and to the right (from 1024px), with the note above it. */}
        <div className="absolute top-0 right-0 hidden w-[52%] lg:block">
          <p className="mb-2 -rotate-3 font-hand text-[1.4rem] leading-none font-semibold text-[#7d2a4b]">{f.note}</p>
          <BrowserWindow label={studio.label}>
            <Image src={studio.image.src} alt={studio.image.alt} width={studio.image.width} height={studio.image.height} sizes="300px" className="h-auto w-full" />
          </BrowserWindow>
        </div>
        <BrowserWindow label={f.screen.label} className="relative z-10 lg:mt-6 lg:w-[78%]">
          <Image src={f.screenHead.src} alt={f.screenHead.alt} width={f.screenHead.width} height={f.screenHead.height} sizes="(min-width: 1024px) 520px, 92vw" className="h-auto w-full" />
          <ReorderDemo tone="embedded" />
        </BrowserWindow>
      </div>
    </article>
  );
}

/**
 * Respawn: a game, so a dark card in the app's own violet and pink. From 1280px the copy and code
 * link sit on the left and the live XP HUD (the real interaction, not a screenshot) on the right;
 * below that, stacked.
 */
function Respawn({ project: p }: { project: Project }) {
  const r = work.respawn;
  return (
    <article
      aria-labelledby="respawn-title"
      className="grid h-full gap-y-4 rounded-[24px] bg-rs-bg p-5 text-[#f4f1ff] xl:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] xl:gap-x-5"
    >
      <div className="flex flex-col xl:justify-center xl:py-2">
        <p className="font-mono text-xs tracking-[0.08em] text-rs-violet uppercase">{r.label}</p>
        <h3 id="respawn-title" className="mt-3 text-[clamp(1.6rem,2vw,1.9rem)] leading-none font-bold tracking-[-0.05em]">
          {r.title}
        </h3>
        <p className="mt-2 text-base font-semibold text-rs-pink">{r.tagline}</p>
        <p className="mt-3 text-[14.5px] leading-[1.65] text-white/72">{p.short}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <CodeLink href={r.href} title={r.title} className="text-rs-violet [--focus:#f9a8d4]" />
          <p className="text-[13px] text-white/60">{p.stack.slice(0, 3).join(" · ")}</p>
        </div>
      </div>
      <div className="xl:self-center">
        <RespawnDemo
          note={<span className="-rotate-3 font-hand text-[1.3rem] leading-none font-semibold whitespace-nowrap text-rs-pink">{r.note}</span>}
        />
      </div>
    </article>
  );
}

/**
 * Sidekick: the name and what it does, then the sample morning brief (a white briefing sheet) as the
 * main visual; from 1280px side by side, like Respawn.
 */
function Sidekick({ project: p }: { project: Project }) {
  const s = work.sidekick;
  return (
    <article
      aria-labelledby="sidekick-title"
      className="grid h-full gap-y-4 rounded-[24px] bg-[#cfeadf] p-5 xl:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] xl:gap-x-5"
    >
      <div className="flex flex-col xl:justify-center xl:py-2">
        <p className="font-mono text-xs tracking-[0.08em] text-[#1f5c4a] uppercase">{s.label}</p>
        <h3 id="sidekick-title" className="mt-3 text-[clamp(1.6rem,2vw,1.9rem)] leading-none font-bold tracking-[-0.05em] text-[#10382c]">
          {s.title}
        </h3>
        <p className="mt-2 text-base font-semibold text-[#1f5c4a]">{s.tagline}</p>
        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#36514a]">{p.short}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <CodeLink href={s.href} title={s.title} className="text-[#1f5c4a]" />
          <p className="text-[13px] text-[#44524d]">
            {s.integrationsLabel} {s.integrations.join(" and ")} · {s.model}
          </p>
        </div>
      </div>
      <div className="xl:self-center">
        <SidekickBrief />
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

const FAN = personal.gallery.photos.filter((p) => p.src.endsWith("sunset.jpg") || p.src.endsWith("safari.jpg"));

function About() {
  const a = personal;
  return (
    <section id="about" aria-labelledby="about-title" className="flex h-full flex-col rounded-[24px] bg-[#f3eee8] p-5 sm:p-6">
      <SectionTitle id="about-title" number={a.number}>
        {a.heading}
      </SectionTitle>

      <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center xl:grid-cols-1">
        {/* The portrait, big; the photobooth strip (which opens the gallery) over its lower right corner
            like a print, tilted 3° (the one overlap). */}
        <div className="relative pr-4 pb-4">
          <Image
            src={a.portrait.src}
            alt={a.portrait.alt}
            width={a.portrait.width}
            height={a.portrait.height}
            sizes="(min-width: 1280px) 380px, (min-width: 768px) 45vw, 90vw"
            className="aspect-[3/2] h-auto w-full rounded-[18px] object-cover object-[45%_20%]"
          />
          <div className="strip absolute right-0 bottom-0 w-[36%] max-w-[140px] min-w-[108px]">
            {/* Two of the gallery's photos tucked behind the strip; they fan out on hover or focus. */}
            {FAN.map((ph, k) => (
              <div
                key={ph.src}
                aria-hidden="true"
                className={`strip-fan absolute inset-0 overflow-hidden rounded-[18px] bg-white p-1.5 rotate-3 shadow-[var(--shadow-rest)] ${k ? "strip-fan-r" : "strip-fan-l"}`}
              >
                <Image src={ph.src} alt="" width={ph.width} height={ph.height} sizes="140px" className="h-full w-full rounded-[13px] object-cover" />
              </div>
            ))}
            <div className="strip-front relative rotate-3 rounded-[18px] bg-white p-1.5 shadow-[var(--shadow-lift)]">
              <PhotoGallery />
            </div>
          </div>
        </div>
        <div>
          <p className="text-[1.3rem] leading-[1.15] font-bold tracking-[-0.02em]">{a.hello}</p>
          <p className="mt-2 text-[14.5px] leading-[1.6] text-fg-2">
            <span className="sm:hidden">{a.bodyShort}</span>
            <span className="hidden sm:inline">{a.body}</span>
          </p>
          <p className="mt-2 text-[13px] text-fg-2">{a.languages}</p>
        </div>
      </div>
      {/* Building, then the three things in the paragraph's last line, drawn. Above the route on phones and
          in the narrow column from 1280px; beside it (left) when the card is full width, 768–1279px. */}
      <div className="mt-3 md:hidden xl:block">
        <Doodles />
      </div>

      <div className="mt-auto pt-3">
        <div className="border-t border-[#e4dcd2] pt-3 md:flex md:items-center md:justify-between md:gap-8 xl:block">
          <div className="hidden max-w-[360px] min-w-0 flex-1 md:block xl:hidden">
            <Doodles />
          </div>
          <div className="md:w-[min(400px,50%)] md:shrink-0 xl:w-auto">
            <CityRoute />
            {/* The handwritten note, signed off in the card's bottom right corner. */}
            <p className="mt-1 -rotate-2 text-right font-hand text-[1.3rem] leading-none font-semibold text-accent-deep">{a.note}</p>
          </div>
        </div>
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

/**
 * Journey, under More things I've built: one dot per milestone (filled for the role I'm in now) with
 * its dates, title and place, oldest first so it ends at "now". A wavy horizontal timeline: all seven
 * in one row from 1280px, two rows (4 + 3) from 1024px. Each dot draws its own stretch of the wave to
 * the next dot, so the line can wrap with the rows; the stretches draw in and the dots pop in turn when
 * it scrolls into view. Below 1024px, the same dots in a column joined by gently bending dashes.
 */
const ROW_LG = 4;

export function Journey() {
  const rows = path.rows;
  return (
    <section id="journey" aria-labelledby="journey-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-10 max-w-[1344px] lg:mt-12">
        <SectionTitle id="journey-title" number={path.number}>
          {path.heading}
        </SectionTitle>
        <Reveal className="journey mt-4 rounded-[24px] bg-[#f1eff5] p-5 sm:p-6 lg:px-8 lg:pt-12 lg:pb-10">
          <ol className="relative grid lg:grid-cols-4 lg:gap-x-4 lg:gap-y-14 xl:grid-cols-7">
            {rows.map((r, i) => {
              const current = "current" in r && r.current;
              const last = i === rows.length - 1;
              // The last dot of a 1024px row has no stretch until the rows join up at 1280px.
              const rowEnd = (i + 1) % ROW_LG === 0;
              return (
                <li
                  key={r.title + r.dates}
                  className={`group relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 lg:block ${last ? "" : "pb-4 lg:pb-0"}`}
                  style={{ "--i": i } as CSSProperties}
                >
                  {!last && (
                    <span className="contents lg:hidden">
                      <Connector flip={i % 2 === 1} />
                    </span>
                  )}
                  {/* This dot's stretch of the wave: from its centre to the next dot's, one column (plus the
                      1rem gap) to the right, from 12px above the middle to 12px below or back. */}
                  {!last && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 24"
                      preserveAspectRatio="none"
                      className={`journey-seg absolute top-[-2.5px] left-1/2 hidden h-6 w-[calc(100%+1rem)] overflow-visible ${rowEnd ? "xl:block" : "lg:block"}`}
                    >
                      <path
                        d={i % 2 ? "M0 24 C50 24 50 0 100 0" : "M0 0 C50 0 50 24 100 24"}
                        fill="none"
                        stroke="#a594ee"
                        strokeWidth="1.5"
                        strokeDasharray="4 5"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  )}
                  <span
                    aria-hidden="true"
                    className={`journey-pop relative z-10 flex h-[19px] w-7 items-center justify-center lg:mx-auto ${i % 2 ? "lg:translate-y-[12px]" : "lg:-translate-y-[12px]"}`}
                  >
                    <span
                      className={`journey-dot relative size-3.5 rounded-full border-2 border-accent-deep transition-transform duration-200 group-hover:scale-125 ${
                        current ? "journey-now bg-accent-deep" : "bg-[#f1eff5]"
                      }`}
                    />
                  </span>
                  <div className="min-w-0 lg:mt-8 lg:text-center">
                    <p className="font-mono text-[12.5px] leading-[19px] text-fg-2">{r.dates}</p>
                    <p className="mt-0.5 text-[15px] leading-snug font-semibold transition-colors group-hover:text-accent-deep">{r.title}</p>
                    <p className="mt-0.5 text-[13.5px] leading-snug text-fg-2">{r.place}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { personal, projects, work, type Project } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { ReorderDemo } from "../case/FiddlieDemos";
import { CodeLink } from "../CodeLink";
import { Reveal } from "../ui";
import { CityRoute } from "./CityRoute";
import { Doodles } from "./Doodles";
import { PhotoGallery } from "./PhotoGallery";
import { RespawnDemo, SidekickBrief } from "./ProjectDemos";

/**
 * The work under KBT: Fiddlie full width, then the personal projects (Respawn and Sidekick), side by
 * side from 768px. About comes after all the projects, as its own section.
 */
export function Editorial() {
  const grid: Project[] = projects.grid;
  const respawn = grid.find((p) => p.demo === "respawn")!;
  const sidekick = grid.find((p) => p.demo === "sidekick")!;

  return (
    <div className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-5 grid max-w-[1344px] grid-cols-[minmax(0,1fr)] gap-5">
        <Reveal>
          <Fiddlie />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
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
        <span className="ml-3 min-w-0 truncate">{label}</span>
      </figcaption>
      {children}
    </figure>
  );
}

/**
 * Fiddlie: a desktop web app, so desktop windows on dusty pink (KBT is phones on lilac).
 * From 1024px: the name, promise and summary on the left with the case-study link; on the right one
 * window: the client's view of a project, cropped to its stage timeline, which is the live
 * milestone-reorder demo, with the handwritten note above. Below 1024px: the intro, then the window.
 */
function Fiddlie() {
  const f = work.fiddlie;
  return (
    <article
      id={f.id}
      aria-labelledby="fiddlie-title"
      className="grid grid-cols-[minmax(0,1fr)] gap-6 rounded-[28px] bg-[#f0cbd7] p-5 sm:rounded-[32px] sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:px-10 lg:py-7"
    >
      <div className="lg:col-span-5">
        <h3 id="fiddlie-title" className="text-[clamp(2.3rem,3.4vw,2.9rem)] leading-none font-bold tracking-[-0.055em]">
          {f.title}
          <span className="text-[0.55em] tracking-[-0.03em] text-[#7d2a4b]"> — {f.kind}</span>
        </h3>
        {/* Each item stays on one line, so a wrap never splits "6 weeks". */}
        <p className="mt-3 flex flex-wrap gap-x-1.5 text-[15px] font-semibold text-[#7d2a4b]">
          {[f.status, f.duration, f.role].map((item, i, all) => (
            <span key={item} className="whitespace-nowrap">
              {item}
              {i < all.length - 1 && <span aria-hidden="true"> ·</span>}
            </span>
          ))}
        </p>
        <p className="mt-3 text-[16px] leading-relaxed text-[#4f3a44]">{f.summaryShort}</p>
        <p className="mt-3 border-l-2 border-[#7d2a4b]/40 pl-3 text-[15.5px] leading-relaxed font-semibold text-fg">{f.engineering}</p>
        <p className="mt-3 font-mono text-[12.5px] text-[#7d2a4b]">{f.shortStack.join(" · ")}</p>
        <div className="mt-5">
          <ButtonLink href={f.story.href} variant="primary">
            {f.story.label} <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>

      <div className="lg:col-span-7">
        <p className="mb-2 -rotate-2 text-right font-hand text-[1.4rem] leading-none font-semibold text-[#7d2a4b] lg:mr-6">{f.note}</p>
        <BrowserWindow label={f.screen.label}>
          {/* The screenshot strip above the live timeline is too thin to read on phones: from 768px only. */}
          <Image src={f.screenHead.src} alt={f.screenHead.alt} width={f.screenHead.width} height={f.screenHead.height} sizes="(min-width: 1024px) 520px, 92vw" className="hidden h-auto w-full md:block" />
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
        <p className="mt-2 text-[17px] leading-snug font-semibold text-[#10382c]">{s.tagline}</p>
        <p className="mt-3 text-[15px] leading-[1.6] text-[#36514a]">{p.short}</p>
        <p className="mt-3 border-l-2 border-[#1f5c4a]/40 pl-3 text-[14.5px] leading-[1.55] text-[#10382c]">{s.decision}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <CodeLink href={s.href} title={s.title} className="text-[#1f5c4a]" />
          <p className="text-[13px] text-[#44524d]">
            {s.count} · {s.integrationsLabel} {s.integrations.join(" and ")} · {s.model}
          </p>
        </div>
      </div>
      <div className="xl:self-center">
        <SidekickBrief />
      </div>
    </article>
  );
}

/* ---------------- About ---------------- */

function SectionTitle({ id, number, children }: { id: string; number: string; children: string }) {
  return (
    <h2 id={id} className="flex items-baseline gap-3 text-[1.85rem] leading-none font-bold tracking-[-0.035em] whitespace-nowrap sm:text-[2rem]">
      <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{number}</span>
      {children}
    </h2>
  );
}

const FAN = personal.gallery.photos.filter((p) => p.src.endsWith("sunset.jpg") || p.src.endsWith("safari.jpg"));

export function About() {
  const a = personal;
  return (
    <section id="about" aria-labelledby="about-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-16 max-w-[1344px] sm:mt-20">
      <SectionTitle id="about-title" number={a.number}>
        {a.heading}
      </SectionTitle>

      <Reveal className="mt-5 sm:mt-7">
      <div className="grid gap-6 rounded-[24px] bg-[#f3eee8] p-5 sm:p-7 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-center lg:gap-10 lg:p-9">
        {/* The portrait, big; the photobooth strip (which opens the gallery) over its lower right corner
            like a print, tilted 3° (the one overlap). */}
        <div className="relative pr-4 pb-4">
          <Image
            src={a.portrait.src}
            alt={a.portrait.alt}
            width={a.portrait.width}
            height={a.portrait.height}
            sizes="(min-width: 1344px) 600px, (min-width: 768px) 45vw, 90vw"
            className="aspect-[3/2] h-auto w-full rounded-[18px] object-cover object-[45%_20%] md:aspect-[4/5] lg:aspect-square xl:aspect-[7/6]"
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
        {/* Centred against the photo; the paragraph at body size in full ink, left-aligned. */}
        <div className="min-w-0 md:self-center">
          <p className="text-[1.45rem] leading-[1.15] font-bold tracking-[-0.02em]">{a.hello}</p>
          <p className="mt-3 text-[16px] leading-[1.6] text-fg sm:text-[17px]">
            <span className="sm:hidden">{a.bodyShort}</span>
            <span className="hidden sm:inline">{a.body}</span>
          </p>
          <p className="mt-3 text-[15px] text-fg/80">{a.languages}</p>
          {/* Building, then the three things in the paragraph's last line, drawn. */}
          {/* The icons spread evenly across the column; the route spans its full width. */}
          <div className="mt-5">
            <Doodles />
          </div>
          <div className="mt-5 border-t border-[#e4dcd2] pt-3">
            <CityRoute />
            {/* The handwritten note, signed off at the route's bottom right. */}
            <p className="mt-1 -rotate-2 text-right font-hand text-[1.3rem] leading-none font-semibold text-accent-deep">{a.note}</p>
          </div>
        </div>
      </div>
      </Reveal>
      </div>
    </section>
  );
}

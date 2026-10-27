import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { path, personal, projects, work, type Project } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { ReorderDemo } from "../case/FiddlieDemos";
import { GitHubIcon, Reveal } from "../ui";
import { CityClocks } from "./CityClocks";
import { PhotoGallery } from "./PhotoGallery";
import { RespawnDemo, SidekickBrief } from "./ProjectDemos";

/**
 * The editorial grid under KBT. On a 12-column grid from 1024px:
 * left 8 — Fiddlie, then Respawn and Sidekick side by side; right 4 — About, then Journey.
 * Below 1024px everything stacks in reading order.
 */
export function Editorial() {
  const grid: Project[] = projects.grid;
  const respawn = grid.find((p) => p.demo === "respawn")!;
  const sidekick = grid.find((p) => p.demo === "sidekick")!;

  return (
    <div className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-8 grid max-w-[1344px] gap-8 lg:grid-cols-12 lg:items-start">
        <div className="grid gap-8 lg:col-span-8">
          <Reveal>
            <Fiddlie />
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <Respawn project={respawn} />
            </Reveal>
            <Reveal delay={60}>
              <Sidekick project={sidekick} />
            </Reveal>
          </div>
        </div>
        <div className="grid gap-8 lg:col-span-4 lg:pt-8">
          <Reveal>
            <About />
          </Reveal>
          <Reveal>
            <Journey />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Fiddlie ---------------- */

function Fiddlie() {
  const f = work.fiddlie;
  return (
    <article id={f.id} aria-labelledby="fiddlie-title" className="rounded-[24px] bg-[#f6e3e8] p-6 sm:p-8">
      {/* Copy first, in two columns: the name and promise, then the summary and the way in. */}
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <h3 id="fiddlie-title" className="text-[clamp(2.6rem,4.5vw,3.25rem)] leading-none font-bold tracking-[-0.055em]">
            {f.title}
          </h3>
          <p className="mt-3 text-[15px] font-medium text-[#8e3557]">
            {f.status} · {f.role} · {f.duration}
          </p>
          <p className="mt-6 max-w-[24rem] text-[1.35rem] leading-[1.2] font-semibold tracking-[-0.015em] text-balance">{f.tagline}</p>
        </div>
        <div className="md:col-span-6">
          <p className="leading-relaxed text-[#574a50]">{f.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={f.story.href} variant="primary">
              {f.story.label} <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <p className="font-mono text-[12.5px] text-[#574a50]">{f.shortStack.join(" · ")}</p>
          </div>
        </div>
      </div>

      {/* One product window: the real screen's header, the live reorder demo exactly where the real
          stage timeline sits, then the real milestone detail below it. */}
      <figure className="mt-8 overflow-hidden rounded-[12px] bg-white shadow-[0_30px_60px_-36px_rgb(80_30_50/0.45)] ring-1 ring-[#e9d3da]">
        <figcaption className="flex h-9 items-center gap-1.5 border-b border-hair bg-[#f6f5f8] px-4 text-[12.5px] text-fg-2">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-fg/15" />
            <span className="size-2.5 rounded-full bg-fg/15" />
            <span className="size-2.5 rounded-full bg-fg/15" />
          </span>
          <span className="ml-3 truncate">{f.screen.label}</span>
        </figcaption>
        <Image src={f.screenHead.src} alt={f.screenHead.alt} width={f.screenHead.width} height={f.screenHead.height} sizes="(min-width: 1024px) 820px, 92vw" className="h-auto w-full" />
        <ReorderDemo tone="embedded" />
        <Image src={f.screenDetail.src} alt={f.screenDetail.alt} width={f.screenDetail.width} height={f.screenDetail.height} sizes="(min-width: 1024px) 820px, 92vw" className="h-auto w-full" />
      </figure>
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

function Respawn({ project: p }: { project: Project }) {
  const r = work.respawn;
  return (
    <article aria-labelledby="respawn-title" className="flex h-full flex-col rounded-[28px] bg-[#e6e8fa] p-6">
      <h3 id="respawn-title" className="text-[2.25rem] leading-none font-bold tracking-[-0.05em]">
        {r.title}
      </h3>
      <p className="mt-2 text-[17px] font-semibold">{r.tagline}</p>
      <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{p.description}</p>
      <div className="mt-5">
        <RespawnDemo />
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <CodeLink href={r.href} title={r.title} className="text-[#4636a0]" />
        <p className="font-hand text-2xl leading-none font-semibold text-[#4636a0]" style={{ transform: "rotate(-3deg)" }}>
          {r.note}
        </p>
      </div>
    </article>
  );
}

function Sidekick({ project: p }: { project: Project }) {
  const s = work.sidekick;
  return (
    <article aria-labelledby="sidekick-title" className="flex h-full flex-col rounded-[28px] bg-[#e2efea] p-6">
      <h3 id="sidekick-title" className="text-[2.25rem] leading-none font-bold tracking-[-0.05em]">
        {s.title}
      </h3>
      <p className="mt-2 text-[17px] font-semibold">{s.tagline}</p>
      <p className="mt-2 text-[15px] leading-relaxed text-[#44524d]">{p.description}</p>
      <div className="mt-5">
        <SidekickBrief />
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <CodeLink href={s.href} title={s.title} className="text-[#1f5c4a]" />
        <p className="text-[13px] text-[#44524d]">
          {s.integrationsLabel} {s.integrations.join(" and ")} · {s.model}
        </p>
      </div>
    </article>
  );
}

/* ---------------- About & Journey ---------------- */

function About() {
  const a = personal;
  return (
    <section id="about" aria-labelledby="about-title" className="relative rounded-[30px] bg-[#f3eee8] p-6 sm:p-7">
      {/* The portrait breaks over the card's top edge. */}
      <div className="absolute -top-10 right-5 w-[44%] max-w-[200px] rotate-[4deg] bg-white p-2 pb-6 shadow-[0_26px_48px_-24px_rgb(43_40_48/0.5)]">
        <Image
          src={a.portrait.src}
          alt={a.portrait.alt}
          width={a.portrait.width}
          height={a.portrait.height}
          sizes="200px"
          className="aspect-[4/5] h-auto w-full object-cover object-[45%_30%]"
        />
      </div>
      <div className="min-h-[150px] w-[52%] sm:min-h-[180px]">
        <h2 id="about-title" className="flex items-baseline gap-3 text-[1.75rem] leading-none font-bold tracking-[-0.035em] whitespace-nowrap sm:text-[2rem]">
          <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{a.number}</span>
          {a.heading}
        </h2>
        <p className="mt-6 text-[1.4rem] leading-[1.15] font-bold tracking-[-0.02em]">{a.hello}</p>
      </div>
      <p className="mt-4 text-[15.5px] leading-[1.65] text-fg-2">{a.body}</p>
      <PhotoGallery />
      <CityClocks />
      <p className="mt-3 text-[13.5px] text-fg-2">{a.languages}</p>
      <p className="font-hand mt-3 text-2xl leading-none font-semibold text-accent-deep" style={{ transform: "rotate(-2deg)" }}>
        {a.note}
      </p>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="rounded-[30px] bg-[#f1eff5] p-6 sm:p-7">
      <h2 id="journey-title" className="flex items-baseline gap-3 text-[2rem] leading-none font-bold tracking-[-0.035em]">
        <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{path.number}</span>
        {path.heading}
      </h2>
      <div className="relative mt-6">
        {/* The connecting line draws down once as the card is revealed (globals.css: .journey-line). */}
        <div aria-hidden="true" className="journey-line absolute top-3 bottom-3 left-[9px] w-0.5 origin-top rounded-full bg-gradient-to-b from-[#c9bef5] to-[#e8a6ba]" />
        <ol className="relative">
        {path.rows.map((r) => (
          <li key={r.title + r.dates} className="group relative flex gap-4 pb-4 last:pb-0">
            <span
              aria-hidden="true"
              className={`relative mt-0.5 size-5 shrink-0 rounded-full border-[3px] transition-transform duration-200 group-hover:scale-110 ${
                "current" in r && r.current ? "border-white bg-accent ring-2 ring-accent" : "border-accent bg-white"
              }`}
            />
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-fg-2">{r.dates}</p>
                <p className="text-[15.5px] leading-snug font-semibold">{r.title}</p>
                <p className="text-[14px] text-fg-2">{r.place}</p>
              </div>
              {"photo" in r && r.photo && (
                <figure className="relative w-[72px] shrink-0">
                  <Image src={r.photo.src} alt={r.photo.alt} width={480} height={640} sizes="72px" className="aspect-square h-auto w-full rounded-[12px] object-cover" />
                </figure>
              )}
            </div>
          </li>
        ))}
        </ol>
      </div>
    </section>
  );
}

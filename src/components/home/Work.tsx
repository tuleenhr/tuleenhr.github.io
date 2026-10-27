import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarDays, Check, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { projects, projectCodeLabel, respawnDemo, work, type BrowserShot, type Img, type Project } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { PhoneFrame } from "../PhoneFrame";
import { PhoneVideo } from "../PhoneVideo";
import { GitHubIcon, Reveal } from "../ui";
import { RespawnDemo, SidekickBody } from "./ProjectDemos";

/**
 * 01 Featured work. Each project gets its own treatment rather than one repeated card:
 * KBT — the flagship, a lilac-grey panel with the phone composition on the right.
 * Fiddlie — mirrored, no card: browser windows on a faint planning grid, text on the page.
 * Respawn — a small tile in Respawn's own night palette, with the XP demo.
 * Sidekick — a structured white sheet with the sample brief.
 * Then a compact list of smaller projects.
 */
export function Work() {
  const grid: Project[] = projects.grid;
  const more = work.more.order.flatMap((t) => grid.filter((p) => p.title === t));
  const respawn = grid.find((p) => p.demo === "respawn")!;
  const sidekick = grid.find((p) => p.demo === "sidekick")!;

  return (
    <section id="work" aria-labelledby="work-title" className="theme-light px-4 pt-8 pb-24 sm:px-8 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-3 border-t border-hair pt-8 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="work-title" className="flex items-baseline gap-4 text-[clamp(2rem,4.4vw,3rem)] leading-none font-bold tracking-[-0.03em]">
            <span className="font-mono text-sm font-normal tracking-normal text-fg-2">{work.number}</span>
            {work.heading}
          </h2>
          <p className="text-lg text-fg-2">
            {work.kicker.before}
            <span className="mark-soft">{work.kicker.highlight}</span>
            {work.kicker.after}
          </p>
        </Reveal>

        <Kbt />
        <Fiddlie />

        {/* Respawn and Sidekick: deliberately uneven, about 7 / 5 */}
        <div className="mt-24 grid gap-6 md:mt-32 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <Respawn project={respawn} />
          </Reveal>
          <Reveal delay={60} className="lg:col-span-5 lg:mt-16">
            <Sidekick project={sidekick} />
          </Reveal>
        </div>

        <Reveal className="mt-24 md:mt-28">
          <h3 className="text-xl font-bold tracking-[-0.015em]">{work.more.heading}</h3>
          <ul className="mt-5 border-t border-hair">
            {more.map((p) => (
              <li
                key={p.title}
                className="grid gap-1 border-b border-hair py-5 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-3 sm:hover:bg-white/70"
              >
                <p className="font-semibold sm:col-span-3">{p.title}</p>
                <p className="text-fg-2 sm:col-span-5">{p.description}</p>
                <p className="font-mono text-xs text-fg-2 sm:col-span-2">{p.stack.join(" · ")}</p>
                <p className="text-sm text-fg-2 sm:col-span-2 sm:text-right">{p.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Shared bits ---------------- */

function StatusChip({ children, tone = "go" }: { children: ReactNode; tone?: "go" | "done" }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-fg ring-1 ring-hair">
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${tone === "go" ? "bg-go shadow-[0_0_0_3px_rgb(52_199_123/0.18)]" : "bg-accent-deep"}`}
      />
      {children}
    </span>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return <span className="inline-flex rounded-full bg-accent/25 px-2.5 py-1 text-xs font-semibold text-fg">{children}</span>;
}

function Stack({ items, label = work.stackLabel }: { items: string[]; label?: string }) {
  return (
    <div>
      <p className="sr-only">{label}</p>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((s) => (
          <li key={s} className="rounded-md border border-hair bg-white/70 px-2 py-0.5 font-mono text-[11.5px] text-fg-2">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Light browser window for the gallery: hairline border, a quiet title bar with the view's name. */
function Browser({
  shot,
  sizes,
  className = "",
}: {
  shot: BrowserShot;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={`overflow-hidden rounded-[14px] border border-hair bg-white ${className}`}>
      <figcaption className="flex h-8 items-center gap-3 border-b border-hair bg-[#f6f5f8] px-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="size-2 rounded-full bg-fg/15" />
        </span>
        <span className="truncate text-[11px] font-medium text-fg-2">{shot.label}</span>
      </figcaption>
      <Image
        src={shot.image.src}
        alt={shot.image.alt}
        width={shot.image.width}
        height={shot.image.height}
        sizes={sizes}
        className="h-auto w-full"
      />
    </figure>
  );
}

function Shot({ img, className = "", sizes }: { img: Img; className?: string; sizes: string }) {
  return (
    <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes={sizes} className={className} />
  );
}

/* ---------------- KBT ---------------- */

function Kbt() {
  const k = work.kbt;
  return (
    <Reveal className="mt-12 md:mt-16">
      <article id={k.id} aria-labelledby="kbt-title" className="overflow-hidden rounded-[36px] bg-wash">
        <div className="grid lg:grid-cols-12">
          <div className="p-6 pt-8 sm:p-10 lg:col-span-6 lg:p-14 lg:pr-6">
            <div className="flex flex-wrap items-center gap-2">
              <StatusChip>{k.status}</StatusChip>
              <Chip>{k.role}</Chip>
              <span className="text-xs text-fg-2">{k.dates}</span>
            </div>
            <h3 id="kbt-title" className="mt-6 text-[clamp(3rem,7vw,4.75rem)] leading-[0.9] font-bold tracking-[-0.045em]">
              {k.title}
            </h3>
            <p className="mt-4 text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[1.2] font-medium tracking-[-0.015em] text-balance">
              {k.tagline}
            </p>
            <p className="mt-5 max-w-[32rem] leading-relaxed text-fg-2">{k.body}</p>
            <div className="mt-6 max-w-[32rem] border-l-2 border-accent pl-4">
              <p className="text-xs font-semibold text-fg">{work.myPartLabel}</p>
              <p className="mt-1 leading-relaxed text-fg-2">{k.myPart}</p>
            </div>
            <div className="mt-6">
              <Stack items={k.stack} />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={k.story.href} variant="primary">
                {k.story.label} <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={k.live.href} variant="secondary" newTab>
                {k.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </ButtonLink>
            </div>
          </div>

          {/* Media: the real KBT flow on video in front, the catalogue behind, and the real "fit by body area" card floating. */}
          <div className="relative flex items-start justify-center px-6 pt-2 pb-10 sm:min-h-[640px] sm:justify-start lg:col-span-6 lg:min-h-0 lg:pt-14 lg:pb-12">
            {/* Behind, tilted: the catalogue the flow starts from (decorative; the video carries the story). */}
            <div aria-hidden="true" className="absolute top-10 left-[4%] hidden w-[200px] -rotate-[6deg] sm:block lg:top-24 lg:left-[0%]">
              <PhoneFrame screenStyle={{ aspectRatio: `${k.backPhone.width} / ${k.backPhone.height}` }}>
                <Shot img={{ ...k.backPhone, alt: "" }} sizes="200px" className="absolute inset-0 h-full w-full object-cover" />
              </PhoneFrame>
            </div>
            <div className="relative z-10 sm:ml-[34%] lg:ml-[30%]">
              <PhoneVideo gallery className="w-[min(66vw,250px)]!" />
              {/* The real "fit by body area" card, floating off the phone's right edge (from 640px). */}
              <div className="absolute top-[44%] -right-24 hidden w-[230px] rotate-[2deg] overflow-hidden rounded-[16px] border border-hair bg-white shadow-[0_20px_40px_-20px_rgb(20_19_23/0.4)] sm:block lg:-right-20">
                <Shot img={k.detail} sizes="230px" className="h-auto w-full" />
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ---------------- Fiddlie ---------------- */

function Fiddlie() {
  const f = work.fiddlie;
  return (
    <Reveal className="mt-24 md:mt-32">
      <article id={f.id} aria-labelledby="fiddlie-title" className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Media first (left on desktop, mirroring KBT). A faint planning grid instead of another card. */}
        <div className="fiddlie-grid relative flex flex-col justify-center rounded-[28px] border border-hair p-4 sm:p-7 lg:col-span-7 lg:-ml-4 lg:px-6">
          <Browser shot={f.windows.back} sizes="(min-width: 1024px) 600px, 90vw" className="lift w-full sm:w-[92%]" />
          <Browser
            shot={f.windows.front}
            sizes="(min-width: 1024px) 480px, 80vw"
            className="lift relative z-10 mt-4 ml-auto w-[88%] shadow-[0_28px_56px_-28px_rgb(20_19_23/0.45)] sm:-mt-[20%] sm:w-[74%]"
          />
        </div>

        <div className="lg:col-span-5 lg:py-4">
          <div className="flex flex-wrap items-center gap-2">
            <StatusChip tone="done">{f.status}</StatusChip>
            <Chip>{f.role}</Chip>
            <Chip>{f.duration}</Chip>
          </div>
          <h3 id="fiddlie-title" className="mt-6 text-[clamp(2.6rem,5.5vw,3.75rem)] leading-[0.92] font-bold tracking-[-0.04em]">
            {f.title}
          </h3>
          <p className="mt-4 text-[clamp(1.2rem,2vw,1.45rem)] leading-[1.25] font-medium tracking-[-0.01em] text-balance">
            {f.tagline}
          </p>
          <p className="mt-4 leading-relaxed text-fg-2">{f.body}</p>
          <p className="mt-6 text-xs font-semibold">{f.builtLabel}</p>
          <ul className="mt-2 border-t border-hair">
            {f.built.map((b) => (
              <li key={b} className="flex gap-3 border-b border-hair py-2.5 text-[15px] leading-snug">
                <Check className="mt-0.5 size-4 shrink-0 text-accent-deep" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Stack items={f.stack} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={f.story.href} variant="primary">
              {f.story.label} <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={f.demos.href} variant="secondary">
              {f.demos.label}
            </ButtonLink>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ---------------- Respawn & Sidekick ---------------- */

function CodeLink({ href, title, dark = false }: { href: string; title: string; dark?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline ${
        dark ? "text-rs-violet [--focus:#a78bfa]" : "text-accent-deep"
      }`}
    >
      <GitHubIcon className="size-4" />
      {projectCodeLabel}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      <span className="sr-only">for {title} on GitHub (opens in a new tab)</span>
    </a>
  );
}

function Respawn({ project: p }: { project: Project }) {
  const r = work.respawn;
  return (
    <article aria-labelledby="respawn-title" className="relative overflow-hidden rounded-[28px] bg-rs-bg p-6 text-[#f8fafc] sm:p-9">
      {/* Respawn's own violet and pink, as a soft glow in the corner. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.28),transparent)]"
      />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-white/8 px-2.5 py-1 text-xs font-semibold text-white/80 ring-1 ring-white/10">{r.label}</span>
          <CodeLink href={r.href} title={r.title} dark />
        </div>
        <h3 id="respawn-title" className="mt-6 text-[2.5rem] leading-none font-bold tracking-[-0.04em]">
          {r.title}
        </h3>
        <p className="mt-2 text-lg font-medium text-rs-violet">{r.tagline}</p>
        <p className="mt-4 max-w-[34rem] leading-relaxed text-white/65">{p.description}</p>
        <div className="mt-6 rounded-[18px] bg-rs-raised p-4 ring-1 ring-white/8 sm:p-5">
          <p className="text-xs font-semibold text-white/80">{respawnDemo.groupLabel}</p>
          <RespawnDemo />
        </div>
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="rounded-md bg-white/6 px-2 py-0.5 font-mono text-[11.5px] text-white/65 ring-1 ring-white/8">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

const integrationIcons = { Gmail: Mail, "iCloud Calendar": CalendarDays } as const;

function Sidekick({ project: p }: { project: Project }) {
  const s = work.sidekick;
  return (
    <article aria-labelledby="sidekick-title" className="flex flex-col rounded-[20px] border border-hair bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between gap-3 border-b border-hair pb-4">
        <span className="text-xs font-semibold text-fg-2">{s.label}</span>
        <CodeLink href={s.href} title={s.title} />
      </div>
      <h3 id="sidekick-title" className="mt-6 text-[2rem] leading-none font-bold tracking-[-0.035em]">
        {s.title}
      </h3>
      <p className="mt-2 font-medium text-fg">{s.tagline}</p>
      <SidekickBody description={p.description} />
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-hair pt-4">
        <span className="text-xs text-fg-2">{s.integrationsLabel}</span>
        {s.integrations.map((name) => {
          const Icon = integrationIcons[name as keyof typeof integrationIcons];
          return (
            <span key={name} className="inline-flex items-center gap-1.5 rounded-full bg-wash px-2.5 py-1 text-xs font-semibold">
              <Icon className="size-3.5 text-accent-deep" aria-hidden="true" />
              {name}
            </span>
          );
        })}
      </div>
      <div className="mt-4">
        <Stack items={p.stack} />
      </div>
    </article>
  );
}

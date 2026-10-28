import { ArrowDown, ArrowUpRight } from "lucide-react";
import { intro } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { FitFigure } from "../FitFigure";

/**
 * Optical left alignment for the two name lines. The boxes already share one edge, but Satoshi's
 * "T" and "R" carry different left side-bearings (measured: 0.017em and 0.081em), so without this
 * the "R" of Rowaihy sits visibly to the right of the "T" of Tuleen.
 */
const NAME_INK_OFFSET = ["-0.017em", "-0.081em"];

/**
 * Hero: the name and intro lead (columns 1–7 from 1024px); KBT's lilac stage supports them
 * (columns 8–12): the live fit figure in a white KBT app card, tilted 1.5° and running past the
 * stage's lower edge (the one overlap). The handwritten note sits just under the card, by the
 * S / M / L control it points at.
 */
export function Hero() {
  const s = intro.stage;
  return (
    <section aria-labelledby="hero-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto grid max-w-[1344px] gap-x-8 gap-y-7 pt-8 pb-6 sm:pt-12 sm:pb-8 lg:grid-cols-12 lg:items-center lg:pb-10">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.08em] text-fg-2 uppercase">{intro.label}</p>
          <h1
            id="hero-title"
            className="mt-5 text-[clamp(3.5rem,9.4vw,8.6rem)] leading-[0.9] font-bold tracking-[-0.045em] text-[#1e1b22] lg:mt-6"
          >
            {intro.name.map((part, i) => (
              <span key={part} className="name-line" style={{ marginLeft: NAME_INK_OFFSET[i] }}>
                {part}
                {i < intro.name.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-[1.55] text-pretty sm:mt-8 sm:text-[1.25rem]">
            <span className="sm:hidden">{intro.lineShort}</span>
            <span className="hidden sm:inline">{intro.line}</span>
          </p>
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
            <ButtonLink href={intro.primary.href} variant="primary">
              {intro.primary.label} <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={intro.secondary.href} variant="secondary">
              {intro.secondary.label}
            </ButtonLink>
          </div>
        </div>

        <div className="hero-media w-full sm:mx-auto sm:mt-6 sm:max-w-[560px] lg:col-span-5 lg:mt-0 lg:max-w-none">
          <div className="rounded-[32px] bg-stage px-3 pt-3 sm:rounded-[44px] sm:px-[8%] sm:pt-[8%]">
            <div className="relative z-10 translate-y-6 -rotate-1 rounded-[24px] bg-white p-3 shadow-[var(--shadow-lift)] sm:translate-y-12 sm:-rotate-[1.5deg] sm:rounded-[28px]">
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 px-1.5 pt-1">
                <span className="text-xl font-bold tracking-[-0.03em]">{s.title}</span>
                <span className="text-sm text-fg-2">{s.role}</span>
                <a
                  href={s.status.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex basis-full items-center gap-1.5 text-sm font-medium text-[#2f7d55] hover:underline sm:basis-auto"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-go" />
                  {s.status.label}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
              <FitFigure eager />
            </div>
          </div>
          {/* Under the card (which runs past the stage by 24px / 48px), by the size control. */}
          <p className="mt-9 flex items-start justify-end gap-1 pr-2 font-hand text-[1.45rem] leading-[0.95] font-semibold text-stage-ink sm:mt-[60px] sm:text-[1.7rem]">
            <svg
              viewBox="0 0 40 34"
              aria-hidden="true"
              className="mt-[-6px] w-9 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M37 26C26 27 13 21 6 8M5 15.5 5.5 7 13.5 9.5" />
            </svg>
            <span className="-rotate-2">{s.note}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

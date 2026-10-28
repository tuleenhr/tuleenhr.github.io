import { ArrowDown, ArrowUpRight } from "lucide-react";
import { intro } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { HeroFigure } from "../HeroFigure";
import { GarmentPattern } from "./GarmentPattern";

/**
 * Optical left alignment for the two name lines. The boxes already share one edge, but Satoshi's
 * "T" and "R" carry different left side-bearings (measured: 0.017em and 0.081em), so without this
 * the "R" of Rowaihy sits visibly to the right of the "T" of Tuleen.
 */
const NAME_INK_OFFSET = ["-0.017em", "-0.081em"];
const LABEL = "font-mono text-xs tracking-[0.08em] text-fg-2 uppercase";

/**
 * Hero as one full-bleed sheet of warm paper, the same tone as the KBT figure's own backdrop, so the
 * figure stands directly on the page instead of in a panel. From 1024px the two labels share one
 * row and one cobalt ruler runs under both, tying the name to the figure; below that the ruler
 * opens the hero and the KBT label, product line and figure follow the actions directly, as part
 * of the same sheet. Name, intro and actions in columns 1–7 (1–6 from 1280px); the live KBT fit
 * figure, centred, in the rest, with a small pattern sketch at its lower left where there is room.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="theme-light mb-12 bg-paper! px-5 sm:px-8 lg:mb-14 xl:px-12">
      <div className="relative mx-auto grid max-w-[1344px] [container-type:inline-size] gap-x-8 pt-7 pb-10 sm:pt-10 lg:grid-cols-12 lg:pb-12">
        <p className={`ruled ruled-span ${LABEL} pb-4 lg:col-[1/8] lg:row-start-1 xl:col-[1/7]`}>{intro.label}</p>

        <div className="lg:col-[1/8] lg:row-start-2 xl:col-[1/7]">
          <h1
            id="hero-title"
            className="mt-8 text-[clamp(3.5rem,8.4vw,7.25rem)] leading-[0.9] font-bold tracking-[-0.045em] text-[#1e1b22] sm:mt-10 lg:mt-12"
          >
            {intro.name.map((part, i) => (
              <span key={part} className="name-line" style={{ marginLeft: NAME_INK_OFFSET[i] }}>
                {part}
                {i < intro.name.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-[1.55] text-pretty sm:mt-7 sm:text-[1.25rem]">
            <span className="sm:hidden">{intro.lineShort}</span>
            <span className="hidden sm:inline">{intro.line}</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <ButtonLink href={intro.primary.href} variant="primary">
              {intro.primary.label} <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={intro.secondary.href} variant="secondary">
              {intro.secondary.label}
            </ButtonLink>
          </div>
        </div>

        <p
          className={`${LABEL} mt-12 flex justify-between gap-4 sm:mt-14 lg:col-[8/-1] lg:row-start-1 lg:mt-0 lg:pb-4 xl:col-[7/-1]`}
        >
          <span className="text-fg">{intro.figureLabel}</span>
          <a
            href={intro.figureStatus.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 hover:text-fg"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-go" />
            {intro.figureStatus.label}
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </p>
        <div className="hero-media lg:col-[8/-1] lg:row-start-2 xl:col-[7/-1]">
          <p className="mt-3 text-[1.375rem] leading-tight font-medium tracking-[-0.015em] text-pretty text-[#1e1b22] lg:mt-9">
            {intro.figureLine}
          </p>
          <div className="relative mx-auto mt-2 w-full max-w-[480px] lg:mt-0">
            {/* A small technical sketch on the free paper at the figure's lower left, below the
                left callouts; from 768px only. */}
            <GarmentPattern className="pointer-events-none absolute right-[calc(100%-98px)] bottom-[84px] z-10 hidden w-[108px] opacity-70 md:block lg:right-[calc(100%-86px)] lg:w-[82px] xl:right-[calc(100%-104px)] xl:w-[112px]" />
            <HeroFigure controlNote={<FigureNote />} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The one handwritten note, pointing at the S / M / L control from its right. Where there is room
 * beside the control (640–1023px, and from 1280px) it sits level with it; otherwise just above its
 * right end, on the figure's free paper (see .fit-note in globals.css).
 */
function FigureNote() {
  return (
    <p className="fit-note pointer-events-none absolute flex gap-1 font-hand leading-[0.95] font-semibold whitespace-nowrap text-accent-deep">
      <svg viewBox="0 0 26 26" aria-hidden="true" className="fit-note-up w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 3 C18 6 9 10 5 21 M4 15 L5 21.5 L11 19" />
      </svg>
      <svg viewBox="0 0 30 22" aria-hidden="true" className="fit-note-side w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 6 C20 4 10 8 4 15 M4.5 9 L4 15.5 L10.5 15.5" />
      </svg>
      <span className="-rotate-3">
        {intro.figureNote[0]}
        <br />
        {intro.figureNote[1]}
      </span>
    </p>
  );
}

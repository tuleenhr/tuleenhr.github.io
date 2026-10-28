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
const LABEL = "pb-4 font-mono text-xs tracking-[0.08em] text-fg-2 uppercase";

/**
 * Hero as one full-bleed sheet of warm paper, the same tone as the KBT figure's own backdrop, so the
 * figure stands directly on the page instead of in a panel. From 1024px the two labels share one
 * row and one cobalt ruler runs under both, tying the name to the figure; below that each label
 * has its own ruler and the figure follows the intro. Name, intro, actions and one personal line
 * in columns 1–7 (1–6 from 1280px); the live KBT fit figure, centred, in the rest, with a pattern
 * piece in the gutter beside it where there is room for one.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="theme-light mb-12 bg-paper! px-5 sm:px-8 lg:mb-14 xl:px-12">
      <div className="relative mx-auto grid max-w-[1344px] [container-type:inline-size] gap-x-8 pt-8 pb-10 sm:pt-10 lg:grid-cols-12 lg:pb-12">
        <p className={`ruled ruled-span ${LABEL} lg:col-[1/8] lg:row-start-1 xl:col-[1/7]`}>{intro.label}</p>

        <div className="flex flex-col lg:col-[1/8] lg:row-start-2 xl:col-[1/7]">
          <h1
            id="hero-title"
            className="mt-10 text-[clamp(3.5rem,8.4vw,7.25rem)] leading-[0.9] font-bold tracking-[-0.045em] text-[#1e1b22] lg:mt-12"
          >
            {intro.name.map((part, i) => (
              <span key={part} className="name-line" style={{ marginLeft: NAME_INK_OFFSET[i] }}>
                {part}
                {i < intro.name.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-[1.55] text-pretty sm:text-[1.25rem]">{intro.line}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={intro.primary.href} variant="primary">
              {intro.primary.label} <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={intro.secondary.href} variant="secondary">
              {intro.secondary.label}
            </ButtonLink>
          </div>
          {/* Sits on the shared bottom edge with the figure's caption from 1024px. */}
          <p className="mt-10 max-w-[34rem] text-[15px] text-fg-2 lg:mt-auto lg:pt-10">
            <span className="mr-3 font-mono text-xs tracking-[0.08em] uppercase">{intro.offClock.label}</span>
            {intro.offClock.text}
          </p>
        </div>

        <p
          className={`ruled ${LABEL} mt-10 flex justify-between gap-4 lg:col-[8/-1] lg:row-start-1 lg:mt-0 xl:col-[7/-1]`}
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
          <div className="relative mx-auto mt-6 w-full max-w-[480px] lg:mt-8">
            {/* Tucked half under the figure's faded left edge, in the free paper beside it; only where
                the column leaves room (tablet, and from 1280px). */}
            <GarmentPattern className="pointer-events-none absolute right-[calc(100%-60px)] bottom-[84px] z-10 hidden w-[136px] md:block lg:hidden xl:block xl:w-[144px]" />
            <HeroFigure controlNote={<FigureNote />} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The one handwritten note, pointing at the S / M / L control: beside it from 640px; on phones,
 * where there is no room beside it, just above it on the free paper at the figure's lower left.
 */
function FigureNote() {
  return (
    <p className="pointer-events-none absolute right-[calc(100%-44px)] bottom-full flex items-end gap-1 font-hand text-[1.1rem] leading-[0.95] font-semibold whitespace-nowrap text-accent-deep sm:top-1/2 sm:right-[calc(100%+12px)] sm:bottom-auto sm:-translate-y-1/2 sm:items-center sm:text-2xl">
      <span className="-rotate-3 text-right">
        {intro.figureNote[0]}
        <br />
        {intro.figureNote[1]}
      </span>
      <svg viewBox="0 0 30 22" aria-hidden="true" className="w-6 shrink-0 sm:w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 6 C10 4 20 8 26 15 M20 15.5 L26.5 15.5 L25 9.5" />
      </svg>
    </p>
  );
}

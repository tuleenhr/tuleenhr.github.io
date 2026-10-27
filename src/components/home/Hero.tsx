import { ArrowDown } from "lucide-react";
import { intro } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { HeroFigure } from "../HeroFigure";

/**
 * Optical left alignment for the two name lines. The boxes already share one edge, but Satoshi's
 * "T" and "R" carry different left side-bearings (measured: 0.017em and 0.081em), so without this
 * the "R" of Rowaihy sits visibly to the right of the "T" of Tuleen.
 */
const NAME_INK_OFFSET = ["-0.017em", "-0.081em"];

/**
 * Hero as one full-bleed sheet of warm paper, the same tone as the KBT figure's own backdrop, so the
 * figure stands directly on the page instead of in a panel. Two columns on the 12-column grid share
 * a ruled header line (label | figure label) and a common bottom edge: name, intro, actions and one
 * personal line in columns 1–7 (1–6 from 1280px); the live fit figure, centred, in the rest.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="theme-light mb-12 bg-paper! px-5 sm:px-8 lg:mb-14 xl:px-12">
      <div className="mx-auto grid max-w-[1344px] gap-x-8 gap-y-10 pt-8 pb-10 sm:pt-10 lg:grid-cols-12 lg:pb-12">
        <div className="flex flex-col lg:col-span-7 xl:col-span-6">
          <p className="border-b border-hair-paper pb-4 font-mono text-xs tracking-[0.08em] text-fg-2 uppercase">{intro.label}</p>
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

        <div className="hero-media flex flex-col lg:col-span-5 xl:col-span-6">
          <p className="border-b border-hair-paper pb-4 font-mono text-xs tracking-[0.08em] text-fg-2 uppercase">{intro.figureLabel}</p>
          <div className="mx-auto mt-6 w-full max-w-[480px] lg:mt-8">
            <HeroFigure />
          </div>
        </div>
      </div>
    </section>
  );
}

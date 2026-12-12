import { ArrowRight } from "lucide-react";
import { work } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { FitFigure } from "../FitFigure";
import { Reveal } from "../ui";

/**
 * KBT, full width after the hero, on the lilac stage. One demo only: the interactive fit figure
 * (S / M / L). From 1024px: the copy on the left (a descriptive heading, the status, one bold line on
 * what it does, the body, one engineering line, stack, links), the figure on the right. Below that,
 * "Open the case study" comes straight after the copy, before the demo.
 */
export function KbtFeature() {
  const k = work.kbt;
  return (
    <section aria-labelledby="work-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto max-w-[1344px]">
        <h2 id="work-title" className="flex items-baseline gap-4 text-[clamp(1.8rem,3vw,2.3rem)] leading-none font-bold tracking-[-0.035em]">
          <span className="font-mono text-sm font-normal tracking-normal text-fg-2">{work.number}</span>
          {work.heading}
        </h2>

        <Reveal className="mt-5 sm:mt-7">
          <article
            id={k.id}
            aria-labelledby="kbt-title"
            className="grid gap-y-4 rounded-[28px] bg-stage px-5 pt-6 pb-6 sm:gap-y-6 sm:rounded-[32px] sm:px-8 sm:pt-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0 lg:px-10 lg:py-9"
          >
            <div className="lg:col-span-6 lg:row-start-1">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 id="kbt-title" className="text-[clamp(2.3rem,3.4vw,2.9rem)] leading-none font-bold tracking-[-0.055em]">
                  {k.title}
                  <span className="text-[0.55em] tracking-[-0.03em] text-stage-ink"> — {k.kind}</span>
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold shadow-[var(--shadow-rest)]">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-go" />
                  {k.status}
                </span>
              </div>
              <p className="mt-3 text-[15px] font-semibold text-stage-ink">
                {k.role} · {k.dates}
              </p>
              <p className="mt-4 text-[1.3rem] leading-snug font-bold tracking-[-0.02em] text-fg sm:text-[1.45rem]">{k.headline}</p>
              <p className="mt-2 text-[16px] leading-relaxed text-[#3a3449]">
                <span className="sm:hidden">{k.bodyShort}</span>
                <span className="hidden sm:inline">{k.body}</span>
              </p>
              <p className="mt-3 border-l-2 border-stage-ink/40 pl-3 text-[15.5px] leading-relaxed font-semibold text-fg">{k.engineering}</p>
              <p className="mt-3 font-mono text-[12.5px] text-stage-ink">{k.stack.join(" · ")}</p>
            </div>

            {/* On phones and tablets this comes right after the summary, before the demo. */}
            <div className="flex flex-wrap gap-3 lg:col-span-6 lg:row-start-2 lg:mt-6 lg:self-start">
              <ButtonLink href={k.story.href} variant="primary">
                {k.story.label} <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={k.live.href} variant="secondary" newTab track="kbt-live">
                {k.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </ButtonLink>
            </div>

            {/* The one demo: the interactive fit figure. */}
            <div className="flex justify-center lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:items-center">
              <div className="w-full max-w-[380px]">
                <div className="fit-card rotate-[1.5deg] rounded-[22px] bg-white p-3 shadow-[var(--shadow-lift)]">
                  <FitFigure demo />
                </div>
                <p className="mt-2.5 -rotate-2 text-right font-hand text-[1.35rem] leading-none font-semibold text-stage-ink">{k.figureNote}</p>
              </div>
            </div>

          </article>
        </Reveal>
      </div>
    </section>
  );
}

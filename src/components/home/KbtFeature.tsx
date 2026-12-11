import { ArrowRight } from "lucide-react";
import { work } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { FitFigure } from "../FitFigure";
import { Reveal } from "../ui";

/**
 * KBT, full width after the hero, on the lilac stage. One demo only: the interactive fit figure
 * (S / M / L). The shopper-flow video and the QR code live on the case study.
 * From 1024px: the copy on the left (summary, my part, the number, stack, links), the figure on the
 * right. Below that, "Open the case study" comes straight after the summary, before the demo.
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
            className="grid gap-y-4 rounded-[28px] bg-stage px-5 pt-6 pb-6 sm:gap-y-6 sm:rounded-[32px] sm:px-8 sm:pt-7 lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr] lg:gap-x-10 lg:gap-y-0 lg:px-10 lg:py-9"
          >
            <div className="lg:col-span-6 lg:row-start-1">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 id="kbt-title" className="text-[clamp(2.3rem,3.4vw,2.9rem)] leading-none font-bold tracking-[-0.055em]">
                  {k.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold shadow-[var(--shadow-rest)]">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-go" />
                  {k.status}
                </span>
              </div>
              <p className="mt-3 text-[15px] font-semibold text-stage-ink">
                {k.role} · {k.dates}
              </p>
              <p className="mt-3 text-[clamp(1.15rem,1.5vw,1.35rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance lg:mt-4">
                {k.tagline}
              </p>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#3a3449]">
                <span className="sm:hidden">{k.bodyShort}</span>
                <span className="hidden sm:inline">{k.body}</span>
              </p>
              <p className="mt-3 font-mono text-[12.5px] text-stage-ink">{k.stack.join(" · ")}</p>
            </div>

            {/* On phones and tablets this comes right after the summary, before the demo. */}
            <div className="flex flex-wrap gap-3 lg:col-span-6 lg:row-start-3 lg:mt-6 lg:self-start">
              <ButtonLink href={k.story.href} variant="primary">
                {k.story.label} <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={k.live.href} variant="secondary" newTab>
                {k.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </ButtonLink>
            </div>

            {/* The one demo: the interactive fit figure. */}
            <div className="flex justify-center lg:col-span-6 lg:col-start-7 lg:row-span-3 lg:row-start-1 lg:items-center">
              <div className="w-full max-w-[380px]">
                <div className="fit-card rotate-[1.5deg] rounded-[22px] bg-white p-3 shadow-[var(--shadow-lift)]">
                  <FitFigure demo />
                </div>
                <p className="mt-2.5 -rotate-2 text-right font-hand text-[1.35rem] leading-none font-semibold text-stage-ink">{k.figureNote}</p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:row-start-2 lg:mt-5">
              <p className="text-[14.5px] leading-relaxed text-[#3a3449]">
                <span className="font-semibold text-fg">{work.myPartLabel}: </span>
                <span className="sm:hidden">{k.myPartPhone}</span>
                <span className="hidden sm:inline">{k.myPartShort}</span>
              </p>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-[1.3rem] leading-tight font-bold tracking-[-0.025em]">{k.stat.value}</span>
                <span className="text-[14px] font-semibold text-stage-ink">{k.stat.label}</span>
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

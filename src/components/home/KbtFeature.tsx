import { ArrowRight } from "lucide-react";
import { kbtCase, work } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { DeviceClip } from "../case/ClipPlayer";
import { Reveal } from "../ui";

/**
 * KBT, full width after the hero, on the lilac stage. One demo only: the size tool's
 * Compare sizes screen, looping. From 1024px: the copy on the left (a descriptive heading, the status, one bold line on
 * what it does, the body, one engineering line, stack, links), the phone on the right. Below that,
 * "Open the case study" comes straight after the copy, before the demo.
 */
export function KbtFeature() {
  const k = work.kbt;
  const compare = kbtCase.tool.loops[2];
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
            className="grid gap-y-4 rounded-[28px] bg-stage px-5 pt-6 pb-6 sm:gap-y-6 sm:rounded-[32px] sm:px-8 sm:pt-7 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-0 lg:px-10 lg:py-9"
          >
            <div className="lg:col-span-6 lg:row-start-1 lg:self-end">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 id="kbt-title" className="text-[clamp(2.3rem,3.4vw,2.9rem)] leading-none font-bold tracking-[-0.055em]">
                  {k.title}
                  <span className="text-[0.55em] tracking-[-0.03em] text-stage-ink"> — {k.kind}</span>
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold shadow-[var(--shadow-rest)]">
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
              {k.live && (
                <ButtonLink href={k.live.href} variant="secondary" newTab track="kbt-live">
                  {k.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </ButtonLink>
              )}
            </div>

            {/* The one demo: how each size fits, area by area. */}
            <div className="flex justify-center lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:items-center">
              <DeviceClip
                clip={compare.clip}
                name={compare.title}
                className="w-full max-w-[236px]"
                caption={
                  <>
                    <p className="-rotate-2 font-hand text-[1.35rem] leading-none font-semibold text-stage-ink">{k.figureNote}</p>
                    <p className="mt-1.5 text-[13px] leading-snug text-stage-ink">{k.figureCaption}</p>
                  </>
                }
              />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

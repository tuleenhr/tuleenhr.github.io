import { ArrowRight } from "lucide-react";
import { work } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { FitFigure } from "../FitFigure";
import { PhoneVideo } from "../PhoneVideo";
import { QrCode } from "../QrCode";
import { Reveal } from "../ui";

/**
 * KBT, full width after the hero, on the same lilac as the hero's stage (KBT's colour on the page).
 * Copy in columns 1–5 (the intro, then my part, stack and links); in 6–12 the shopper flow as two
 * real phones: the brand's product page (where the flow starts) behind, tilted and breaking out of
 * the panel's top edge, and the shopper-flow video in front of it as the main media. The QR code
 * sits under the back phone. Below 1024px the video comes straight after the intro.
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
            className="grid gap-y-7 rounded-[28px] bg-stage px-5 pt-6 pb-5 sm:rounded-[32px] sm:px-8 sm:pt-7 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-8 lg:gap-y-0 lg:px-10 lg:py-7"
          >
            <div className="lg:col-span-5 lg:self-end">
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
            </div>

            {/* The shopper flow: the QR, the video, and the live fit figure in front of its corner. */}
            <div className="flex items-center justify-center lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
              <div className="relative flex items-end gap-4">
                {/* From 640px: scan to try it on your phone (on a phone, you're already on one). */}
                <div className="mb-[58px] hidden sm:block">
                  <QrCode url={k.qr.url} caption={k.qr.caption} captionClassName="text-stage-ink" />
                </div>
                <PhoneVideo className="relative z-10 mx-0! w-[min(44vw,170px)]! sm:w-[clamp(165px,13vw,190px)]!" />
              </div>
              {/* The live fit figure (from 768px), in front of the video's lower right corner. */}
              <div className="relative z-20 -ml-6 hidden w-[clamp(190px,16vw,225px)] shrink-0 self-end md:block lg:mb-2">
                <div className="fit-card rotate-[2deg] rounded-[20px] bg-white p-2.5 shadow-[var(--shadow-lift)]">
                  <FitFigure demo />
                </div>
                <p className="mt-2 -rotate-2 text-right font-hand text-[1.3rem] leading-none font-semibold text-stage-ink">{k.figureNote}</p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
              <p className="text-[14.5px] leading-relaxed text-[#3a3449] lg:mt-3">
                <span className="font-semibold text-fg">{work.myPartLabel}: </span>
                {k.myPartShort}
              </p>
              <p className="mt-4 font-mono text-[12.5px] text-stage-ink">{k.stack.join(" · ")}</p>
              <div className="mt-4 flex flex-wrap gap-3 lg:mt-5">
                <ButtonLink href={k.story.href} variant="primary">
                  {k.story.label} <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={k.live.href} variant="secondary" newTab>
                  {k.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </ButtonLink>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

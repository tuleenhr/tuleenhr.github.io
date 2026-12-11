import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { work } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { PhoneFrame } from "../PhoneFrame";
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
        <h2 id="work-title" className="flex items-baseline gap-4 text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-[-0.035em]">
          <span className="font-mono text-sm font-normal tracking-normal text-fg-2">{work.number}</span>
          {work.heading}
        </h2>

        <Reveal className="mt-6 sm:mt-10">
          <article
            id={k.id}
            aria-labelledby="kbt-title"
            className="grid gap-y-7 rounded-[28px] bg-stage px-6 pt-7 pb-6 sm:rounded-[36px] sm:px-10 sm:pt-8 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-8 lg:gap-y-0 lg:px-12 lg:py-9"
          >
            <div className="lg:col-span-5 lg:self-end">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 id="kbt-title" className="text-[clamp(2.6rem,4.4vw,3.5rem)] leading-none font-bold tracking-[-0.055em]">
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
              <p className="mt-4 text-[clamp(1.25rem,1.8vw,1.55rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-balance lg:mt-5">
                {k.tagline}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3a3449]">
                <span className="sm:hidden">{k.bodyShort}</span>
                <span className="hidden sm:inline">{k.body}</span>
              </p>
            </div>

            {/* The shopper flow: the product page behind (the one overlap), the video in front. */}
            <div className="flex items-center justify-center lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
              <div className="relative flex items-start">
                {/* From 640px only: on a phone there's room for just a sliver of it beside the video. */}
                <figure className="relative z-0 -mr-14 hidden w-[clamp(150px,12.5vw,185px)] -rotate-[5deg] sm:block lg:-translate-y-10">
                  <PhoneFrame className="shadow-[var(--shadow-lift)]!" screenStyle={{ aspectRatio: `${k.entry.width} / ${k.entry.height}` }}>
                    <Image
                      src={k.entry.src}
                      alt={k.entry.alt}
                      width={k.entry.width}
                      height={k.entry.height}
                      sizes="(min-width: 1024px) 185px, 150px"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </PhoneFrame>
                </figure>
                <PhoneVideo className="relative z-10 mx-0! w-[min(48vw,190px)]! sm:w-[clamp(190px,15.5vw,225px)]!" />
                {/* Centred under the part of the back phone the video leaves visible, level with the
                    video's base (from 768px). */}
                <div className="absolute bottom-[58px] left-0 flex w-[calc(clamp(150px,12.5vw,185px)-3.5rem)] justify-center">
                  <QrCode url={k.qr.url} caption={k.qr.caption} captionClassName="text-stage-ink" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
              <p className="text-[15px] leading-relaxed text-[#3a3449] lg:mt-3">
                <span className="font-semibold text-fg">{work.myPartLabel}: </span>
                {k.myPartShort}
              </p>
              <p className="mt-4 font-mono text-[12.5px] text-stage-ink">{k.stack.join(" · ")}</p>
              <div className="mt-5 flex flex-wrap gap-3 lg:mt-6">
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

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { work } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { PhoneVideo } from "../PhoneVideo";
import { QrCode } from "../QrCode";
import { Reveal } from "../ui";

/**
 * KBT, the flagship, full width straight after the hero: the copy on the left; on the right the real
 * shopper-flow video (PhoneVideo), the existing QR code beside it, and one real fit-result card.
 */
export function KbtFeature() {
  const k = work.kbt;
  return (
    <section id="work" aria-labelledby="kbt-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto max-w-[1344px]">
        <div className="flex items-baseline justify-between gap-6 px-1">
          <h2 className="flex items-baseline gap-4 text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-[-0.035em]">
            <span className="font-mono text-sm font-normal tracking-normal text-fg-2">{work.number}</span>
            {work.heading}
          </h2>
          <p className="hidden text-[15px] text-fg-2 sm:block">
            {work.kicker.before}
            <span className="mark-soft">{work.kicker.highlight}</span>
            {work.kicker.after}
          </p>
        </div>

        <Reveal className="mt-14 lg:mt-16">
          <article id={k.id} aria-labelledby="kbt-title" className="relative grid rounded-[36px] bg-wash lg:grid-cols-12">
            <div className="p-6 pt-8 sm:p-10 lg:col-span-6 lg:p-14 lg:pr-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 id="kbt-title" className="text-[clamp(3rem,6vw,4.5rem)] leading-none font-bold tracking-[-0.055em]">
                  {k.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold ring-1 ring-hair">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-go shadow-[0_0_0_3px_rgb(52_199_123/0.18)]" />
                  {k.status}
                </span>
              </div>
              <p className="mt-3 text-[15px] font-medium text-fg-2">
                {k.role} · {k.dates}
              </p>
              <p className="mt-6 max-w-[34rem] text-[clamp(1.4rem,2.4vw,1.85rem)] leading-[1.18] font-semibold tracking-[-0.02em] text-balance">
                {k.tagline}
              </p>
              <p className="mt-4 max-w-[34rem] leading-relaxed text-fg-2">{k.body}</p>
              <p className="mt-4 max-w-[34rem] leading-relaxed">
                <span className="font-semibold">{work.myPartLabel}: </span>
                <span className="text-fg-2">{k.myPart}</span>
              </p>
              <p className="mt-5 font-mono text-[12.5px] text-fg-2">{k.stack.join(" · ")}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={k.story.href} variant="primary">
                  {k.story.label} <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={k.live.href} variant="secondary" newTab>
                  {k.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </ButtonLink>
              </div>
            </div>

            {/* Media: the video rises above the card on desktop; the QR sits beside it from 768px. */}
            <div className="relative flex items-end justify-center gap-6 px-6 pb-10 lg:col-span-6 lg:-mt-12 lg:justify-start lg:pb-14 lg:pl-6">
              <div className="relative">
                <PhoneVideo gallery className="mx-0! w-[min(64vw,250px)]!" />
                {/* Sits over the phone's upper-right edge: clear of the copy, the QR and the Pause button. */}
                <div className="absolute top-28 -right-24 z-10 hidden w-[230px] rotate-[2.5deg] overflow-hidden rounded-[16px] border border-hair bg-white shadow-[0_24px_44px_-20px_rgb(43_40_48/0.45)] sm:block lg:-right-28 lg:w-[240px]">
                  <Image src={k.detail.src} alt={k.detail.alt} width={k.detail.width} height={k.detail.height} sizes="250px" className="h-auto w-full" />
                </div>
              </div>
              <QrCode url={k.qr.url} caption={k.qr.caption} className="mb-24" />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

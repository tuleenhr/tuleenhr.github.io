import { ArrowRight } from "lucide-react";
import { work } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { PhoneVideo } from "../PhoneVideo";
import { QrCode } from "../QrCode";
import { Reveal } from "../ui";

/**
 * KBT, full width after the hero. Inside the panel the same 12-column split as the hero:
 * copy in columns 1–6, and in 7–12 the real shopper-flow video as the one focal point,
 * with its play/pause control under it and the QR code aligned to the phone's base (from 768px).
 */
export function KbtFeature() {
  const k = work.kbt;
  return (
    <section id="work" aria-labelledby="work-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto max-w-[1344px]">
        <h2 id="work-title" className="flex items-baseline gap-4 text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-[-0.035em]">
          <span className="font-mono text-sm font-normal tracking-normal text-fg-2">{work.number}</span>
          {work.heading}
        </h2>

        <Reveal className="mt-8 lg:mt-10">
          <article id={k.id} aria-labelledby="kbt-title" className="grid items-center gap-12 rounded-[24px] bg-wash px-6 py-10 sm:px-12 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:py-14">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 id="kbt-title" className="text-[clamp(3rem,6vw,4.5rem)] leading-none font-bold tracking-[-0.055em]">
                  {k.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold ring-1 ring-hair">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-go" />
                  {k.status}
                </span>
              </div>
              <p className="mt-3 text-[15px] font-medium text-fg-2">
                {k.role} · {k.dates}
              </p>
              <p className="mt-8 max-w-[34rem] text-[clamp(1.4rem,2.4vw,1.85rem)] leading-[1.18] font-semibold tracking-[-0.02em] text-balance">
                {k.tagline}
              </p>
              <p className="mt-4 max-w-[32rem] leading-relaxed text-fg-2">{k.body}</p>
              <p className="mt-4 max-w-[32rem] leading-relaxed">
                <span className="font-semibold">{work.myPartLabel}: </span>
                <span className="text-fg-2">{k.myPart}</span>
              </p>
              <p className="mt-6 font-mono text-[12.5px] text-fg-2">{k.stack.join(" · ")}</p>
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

            <div className="flex items-end justify-center gap-8 lg:col-span-6">
              <PhoneVideo gallery className="mx-0! w-[min(66vw,250px)]!" />
              {/* Aligned to the bottom of the phone, above the play/pause control row. */}
              <QrCode url={k.qr.url} caption={k.qr.caption} className="mb-[58px]" />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

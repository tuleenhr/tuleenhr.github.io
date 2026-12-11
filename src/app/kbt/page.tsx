import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { CaseStudyLayout, ClosingText, caseTones } from "@/components/case/CaseStudy";
import { PhoneFrame } from "@/components/PhoneFrame";
import { PhoneVideo } from "@/components/PhoneVideo";
import { QrCode } from "@/components/QrCode";
import { SwipeRow } from "@/components/SwipeRow";
import { caseStudyLabels, images, kbtCase as study, startup } from "@/content";

export const metadata: Metadata = {
  title: "KBT · Tuleen Rowaihy",
  description: study.intro,
  alternates: { canonical: "/kbt/" },
};

export default function KbtPage() {
  const fig = images.heroFigure;
  const tone = caseTones.kbt;
  return (
    <CaseStudyLayout
      study={study}
      tone={tone}
      heroVisual={
        // On the lilac stage, as on the homepage: the shopper-flow video, with the fit figure in front of
        // its lower-right corner from 1024px (stacked below that). The QR sits in the top-right corner.
        <div className="relative">
          <QrCode url={startup.qr.url} caption={startup.qr.caption} captionClassName="text-stage-ink" className="mx-auto mb-6 lg:absolute lg:top-0 lg:right-0 lg:m-0" />
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-0">
            <PhoneVideo className="lg:mx-0 lg:shrink-0" />
            <div className="relative z-10 w-full max-w-[340px] overflow-hidden rounded-[22px] bg-[#f2ede7] shadow-[var(--shadow-lift)] lg:mt-56 lg:-ml-12 lg:w-[270px] lg:max-w-none">
              <Image src={fig.src} alt={fig.alt} width={fig.width} height={fig.height} loading="eager" sizes="(min-width: 1024px) 270px, 88vw" className="h-auto w-full" />
            </div>
          </div>
        </div>
      }
      heroAction={
        <ButtonLink href={study.live.href} variant="primary" newTab>
          {study.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </ButtonLink>
      }
      closing={
        // Outcome and what's next on the left, the Shopify app's three screens on the right from 1024px;
        // stacked below that.
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-x-12">
          <div>
            <section aria-labelledby="outcome-title">
              <ClosingText id="outcome-title" label={caseStudyLabels.outcome} tone={tone}>
                {study.outcome}
              </ClosingText>
            </section>
            <section aria-labelledby="next-title" className="mt-10">
              <ClosingText id="next-title" label={caseStudyLabels.whatsNext} tone={tone} chip={caseStudyLabels.notLive} quiet>
                {study.whatsNext}
              </ClosingText>
            </section>
          </div>

          {/* The Shopify app on the demo store: the product page, the fit window's first screen, an example
              result. The same swipe row as How it works on phones (arrows and a counter); three across from 768px. */}
          <figure className="min-w-0 border-t border-white/60 pt-8 lg:border-0 lg:pt-0">
            <p className={`mb-5 text-[15px] font-bold ${tone.ink}`}>{study.widget.label}</p>
            <SwipeRow
              label={study.widget.label}
              tone={tone.ink}
              gridClassName="pt-1 md:grid-cols-3 md:gap-5 lg:gap-4"
              bleedClassName="-mx-6 px-6 scroll-px-6 sm:-mx-12 sm:px-12 sm:scroll-px-12"
              itemClassName="w-[min(62vw,220px)]"
              items={study.widget.shots.map((s) => ({
                key: s.src,
                node: (
                  <PhoneFrame screenStyle={{ aspectRatio: "364 / 630" }}>
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 180px, (min-width: 768px) 240px, 62vw" className="object-cover object-top" />
                  </PhoneFrame>
                ),
              }))}
            />
            <figcaption className={`mt-5 max-w-2xl text-[14.5px] leading-relaxed ${tone.body}`}>{study.widget.caption}</figcaption>
          </figure>
        </div>
      }
    />
  );
}

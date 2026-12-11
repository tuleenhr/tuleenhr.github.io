import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { CaseStudyLayout, ClosingText, caseTones } from "@/components/case/CaseStudy";
import { PhoneVideo } from "@/components/PhoneVideo";
import { QrCode } from "@/components/QrCode";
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
            <PhoneVideo gallery className="lg:mx-0 lg:shrink-0" />
            <div className="relative z-10 w-full max-w-[340px] overflow-hidden rounded-[22px] bg-[#f2ede7] shadow-[var(--shadow-lift)] lg:mt-56 lg:-ml-12 lg:w-[270px] lg:max-w-none">
              <Image src={fig.src} alt={fig.alt} width={fig.width} height={fig.height} loading="eager" sizes="(min-width: 1024px) 270px, 88vw" className="h-auto w-full" />
            </div>
          </div>
        </div>
      }
      closing={
        <section aria-labelledby="next-title">
          <ClosingText id="next-title" label={caseStudyLabels.whatsNext} tone={tone} chip={caseStudyLabels.notLive}>
            {study.whatsNext}
          </ClosingText>
          <div className="mt-8">
            <ButtonLink href={study.live.href} variant="primary" newTab>
              {study.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </ButtonLink>
          </div>
        </section>
      }
    />
  );
}

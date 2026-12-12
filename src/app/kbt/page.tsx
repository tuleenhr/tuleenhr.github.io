import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { CaseSection, CaseStudyLayout, PROSE, caseTones } from "@/components/case/CaseStudy";
import { PhoneFrame } from "@/components/PhoneFrame";
import { caseStudyLabels as L, kbtCase as study } from "@/content";

export const metadata: Metadata = {
  title: "KBT · Tuleen Rowaihy",
  description: study.metaDescription,
  alternates: { canonical: "/kbt/" },
};

export default function KbtPage() {
  return (
    <CaseStudyLayout
      study={study}
      tone={caseTones.kbt}
      heroAction={
        <ButtonLink href={study.live.href} variant="primary" newTab track="kbt-live">
          {study.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </ButtonLink>
      }
      howVisual={
        // The real result screen, whole and readable, beside the diagram.
        <PhoneFrame className="mx-auto w-[220px]" screenStyle={{ aspectRatio: `${study.shot.width} / ${study.shot.height}` }}>
          <Image src={study.shot.src} alt={study.shot.alt} fill sizes="220px" className="object-cover" />
        </PhoneFrame>
      }
      whatsNext={
        <CaseSection
          id="next-title"
          title={L.whatsNext}
          chip={L.notLive}
        >
          <p className={`mt-3 ${PROSE}`}>{study.whatsNext}</p>
          {/* The Shopify app on the demo store: three small screens in one row, then the caption. */}
          <figure className="mt-6 max-w-[440px]">
            <ul className="grid grid-cols-3 gap-3 sm:gap-4">
              {study.widget.shots.map((s) => (
                <li key={s.src}>
                  <PhoneFrame className="rounded-[22px] p-[5px]" screenStyle={{ aspectRatio: "364 / 630", borderRadius: 17 }}>
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 140px, 30vw" className="object-cover object-top" />
                  </PhoneFrame>
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 text-[14px] leading-snug text-fg-2">{study.widget.caption}</figcaption>
          </figure>
        </CaseSection>
      }
    />
  );
}

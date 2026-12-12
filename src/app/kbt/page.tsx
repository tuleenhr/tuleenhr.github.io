import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Caption, CaseRow, CaseStudyLayout, H3, PROSE, WorkedExample, caseTones } from "@/components/case/CaseStudy";
import { FlowDiagram } from "@/components/case/FlowDiagram";
import { PhoneFrame } from "@/components/PhoneFrame";
import { QrCode } from "@/components/QrCode";
import { caseStudyLabels as L, kbtCase as study } from "@/content";

export const metadata: Metadata = {
  title: study.title,
  description: study.metaDescription,
  alternates: { canonical: "/kbt/" },
};

const tone = caseTones.kbt;

export default function KbtPage() {
  return (
    <CaseStudyLayout
      study={study}
      tone={tone}
      heroAction={
        // KBT is a phone product: desktop visitors get a QR code beside the link (hidden below 768px).
        <div className="flex items-center gap-6">
          <ButtonLink href={study.live.href} variant="primary" newTab track="kbt-live">
            {study.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </ButtonLink>
          <QrCode url={study.live.href} caption={L.qr} className="w-[120px]" />
        </div>
      }
      heroVisual={
        // Two real screens: where the flow starts, and the result. Loaded eagerly (the first visual).
        <figure>
          <div className="grid max-w-[460px] grid-cols-2 gap-4 sm:gap-6">
            {study.hero.shots.map((s, i) => (
              <PhoneFrame key={s.src} className="rounded-[34px] p-[7px]" screenStyle={{ aspectRatio: `${s.width} / ${s.height}`, borderRadius: 27 }}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 220px, 45vw"
                  loading="eager"
                  fetchPriority={i === 1 ? "high" : "auto"}
                  className="object-cover object-top"
                />
              </PhoneFrame>
            ))}
          </div>
          <Caption>{study.hero.caption}</Caption>
        </figure>
      }
    >
      <CaseRow id="how-title" title={L.howItWorks} visual={<FlowDiagram id="how-flow" flow={study.how.flow} tone={tone} />}>
        {study.how.text.map((t) => (
          <p key={t.slice(0, 24)} className={`mt-4 ${PROSE}`}>
            {t}
          </p>
        ))}
      </CaseRow>

      <CaseRow id="rebuilt-title" title={L.rebuilt} visual={<FlowDiagram id="rebuilt-flow" flow={study.rebuilt.flow} tone={tone} />}>
        {study.rebuilt.text.map((t) => (
          <p key={t.slice(0, 24)} className={`mt-4 ${PROSE}`}>
            {t}
          </p>
        ))}
      </CaseRow>

      <CaseRow
        id="hard-title"
        title={L.hardProblem}
        visual={
          // How it's tested, beside the worked example (after it on phones).
          <aside aria-labelledby="tested-title" className="rounded-[20px] bg-white p-6 ring-1 ring-hair sm:p-7">
            <h3 id="tested-title" className={H3}>
              {L.tested}
            </h3>
            <p className={`mt-3 ${PROSE}`}>{study.worked.tests}</p>
            <p className={`mt-4 ${PROSE}`}>{study.worked.accuracy}</p>
          </aside>
        }
      >
        <h3 className={`mt-4 ${H3}`}>{study.worked.title}</h3>
        <WorkedExample steps={study.worked.steps} tone={tone} />
      </CaseRow>

      <CaseRow
        id="going-title"
        title={L.going}
        visual={
          // The Shopify app on the demo store: three screens in one row, then the caption.
          <figure className="max-w-[480px]">
            <ul className="grid grid-cols-3 gap-3 sm:gap-4">
              {study.widget.shots.map((s) => (
                <li key={s.src}>
                  <PhoneFrame className="rounded-[22px] p-[5px]" screenStyle={{ aspectRatio: "364 / 630", borderRadius: 17 }}>
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 150px, 30vw" loading="eager" className="object-cover object-top" />
                  </PhoneFrame>
                </li>
              ))}
            </ul>
            <Caption>{study.widget.caption}</Caption>
          </figure>
        }
      >
        <ul className="mt-4 space-y-3">
          {study.going.map((g) => (
            <li key={g.title} className={PROSE}>
              <span
                className={`mr-2 inline-block rounded-full px-2.5 py-0.5 align-[2px] text-[13px] font-semibold ${
                  g.status === "built" ? `${tone.soft} ${tone.ink}` : "border border-dashed border-fg/40 text-fg"
                }`}
              >
                {g.status === "built" ? L.built : L.planned}
              </span>
              <strong className="font-bold">{g.title}:</strong> {g.text}
            </li>
          ))}
        </ul>
      </CaseRow>
    </CaseStudyLayout>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Bullets, Caption, CaseRow, CaseStudyLayout, H3, PROSE, Rich, WorkedExample, caseTones } from "@/components/case/CaseStudy";
import { FlowDiagram } from "@/components/case/FlowDiagram";
import { Zoomable } from "@/components/case/Zoomable";
import { PhoneFrame } from "@/components/PhoneFrame";
import { QrCode } from "@/components/QrCode";
import { caseStudyLabels as L, kbtCase as study, type Img } from "@/content";

export const metadata: Metadata = {
  title: study.title,
  description: study.metaDescription,
  alternates: { canonical: "/kbt/" },
};

const tone = caseTones.kbt;

/** A phone screenshot that opens full screen. Loaded eagerly, so it's never blank in a sticky column. */
function Phone({ shot, sizes, small = false, high = false }: { shot: Img; sizes: string; small?: boolean; high?: boolean }) {
  return (
    <Zoomable src={shot.src} alt={shot.alt} width={shot.width} compact={small}>
      <PhoneFrame
        className={small ? "rounded-[22px] p-[5px]" : "rounded-[34px] p-[7px]"}
        screenStyle={{ aspectRatio: `${shot.width} / ${shot.height}`, borderRadius: small ? 17 : 27 }}
      >
        <Image src={shot.src} alt="" fill sizes={sizes} loading="eager" fetchPriority={high ? "high" : "auto"} className="object-cover object-top" />
      </PhoneFrame>
    </Zoomable>
  );
}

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
          <QrCode url={study.live.href} caption={L.qr} row captionClassName="text-stage-ink" />
        </div>
      }
      heroVisual={
        <figure>
          <div className="grid max-w-[380px] grid-cols-2 gap-4 sm:gap-5">
            {study.hero.shots.map((s, i) => (
              <Phone key={s.src} shot={s} sizes="(min-width: 1024px) 180px, 45vw" high={i === 1} />
            ))}
          </div>
          <figcaption className="mt-3 text-[15px] leading-snug text-stage-ink">{study.hero.caption}</figcaption>
        </figure>
      }
    >
      <CaseRow id="how-title" title={study.headings.how} visual={<FlowDiagram id="how-flow" flow={study.how.flow} tone={tone} />}>
        <Bullets items={study.how.points.map((t) => <Rich key={t} text={t} />)} />
      </CaseRow>

      <CaseRow
        id="rebuilt-title"
        title={study.headings.rebuilt}
        wide
        visual={<FlowDiagram id="rebuilt-flow" flow={study.rebuilt.flow} tone={tone} size="lg" />}
      >
        <Bullets cols items={study.rebuilt.points.map((t) => <Rich key={t} text={t} />)} />
      </CaseRow>

      <CaseRow
        id="hard-title"
        title={study.headings.hard}
        visual={
          // How it's tested, beside the worked example (after it on phones).
          <aside aria-labelledby="tested-title" className="rounded-[20px] bg-white p-6 ring-1 ring-hair sm:p-7">
            <h3 id="tested-title" className={H3}>
              {study.headings.tested}
            </h3>
            <p className={`mt-3 ${PROSE}`}>{study.worked.tests}</p>
            <p className={`mt-3 ${PROSE}`}>{study.worked.limits}</p>
          </aside>
        }
      >
        <h3 className={`mt-3 ${H3}`}>{study.worked.title}</h3>
        <WorkedExample steps={study.worked.steps} tone={tone} />
      </CaseRow>

      <CaseRow
        id="going-title"
        title={study.headings.going}
        visual={
          // The Shopify app on the demo store: three screens in one row, then the caption.
          <figure className="max-w-[480px]">
            <ul className="grid grid-cols-3 gap-3 sm:gap-4">
              {study.widget.shots.map((s) => (
                <li key={s.src}>
                  <Phone shot={s} sizes="(min-width: 640px) 150px, 30vw" small />
                </li>
              ))}
            </ul>
            <Caption>{study.widget.caption}</Caption>
          </figure>
        }
      >
        <ul className="mt-4 space-y-2">
          {study.going.items.map((g) => (
            <li key={g.title} className={PROSE}>
              <span
                className={`mr-2 inline-block rounded-full px-2.5 py-0.5 align-[2px] text-[13px] font-semibold ${
                  g.status === "built" ? `${tone.soft} ${tone.ink}` : "border border-dashed border-fg/50 text-fg"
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

import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Bullets, Caption, CaseRow, CaseStudyLayout, H3, Lead, More, PROSE, Rich, WorkedExample, caseTones } from "@/components/case/CaseStudy";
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
const H = study.headings;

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
      <CaseRow
        id="rebuilt-title"
        title={H.rebuilt}
        wide
        visual={<FlowDiagram id="rebuilt-flow" flow={study.rebuilt.flow} tone={tone} size="lg" />}
        more={
          <More title={H.rebuiltMore}>
            <Bullets items={study.rebuilt.points.map((t) => <Rich key={t} text={t} />)} />
          </More>
        }
      >
        <Lead>{study.rebuilt.lead}</Lead>
      </CaseRow>

      <CaseRow
        id="hard-title"
        title={H.hard}
        wide
        visual={<FlowDiagram id="hard-flow" flow={study.worked.flow} tone={tone} size="lg" />}
        more={
          <>
            <More title={H.hardMore}>
              <WorkedExample steps={study.worked.steps} tone={tone} />
            </More>
            <More title={H.howMore}>
              <FlowDiagram id="how-flow" flow={study.how.flow} tone={tone} />
              <Bullets items={study.how.points.map((t) => <Rich key={t} text={t} />)} className="mt-6" />
            </More>
            <More title={H.tested}>
              <p className={PROSE}>{study.worked.tests}</p>
            </More>
          </>
        }
      >
        <h3 className={`mt-3 ${H3}`}>{study.worked.title}</h3>
        <Lead>{study.worked.lead}</Lead>
      </CaseRow>

      <CaseRow
        id="going-title"
        title={H.going}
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
        more={
          <More title={H.goingMore}>
            {study.going.items
              .filter((g) => g.more)
              .map((g) => (
                <p key={g.title} className={`mt-3 ${PROSE}`}>
                  <strong className="font-bold">{g.title}.</strong> {g.more}
                </p>
              ))}
          </More>
        }
      >
        <Lead>{study.going.lead}</Lead>
        {(["built", "planned"] as const).map((status) => (
          <div key={status} className="mt-6">
            <h3
              className={`inline-block rounded-full px-3 py-1 text-[14px] font-semibold ${
                status === "built" ? `${tone.soft} ${tone.ink}` : "border border-dashed border-fg/50 text-fg"
              }`}
            >
              {status === "built" ? L.built : L.planned}
            </h3>
            <ul className="mt-2.5 space-y-1.5">
              {study.going.items
                .filter((g) => g.status === status)
                .map((g) => (
                  <li key={g.title} className={PROSE}>
                    <strong className="font-bold">{g.title}:</strong> {g.text}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </CaseRow>
    </CaseStudyLayout>
  );
}

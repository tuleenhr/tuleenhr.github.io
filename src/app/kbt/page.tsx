import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Bullets, Caption, CaseRow, CaseStudyLayout, H3, Lead, More, PROSE, Rich, WorkedExample, caseTones } from "@/components/case/CaseStudy";
import { DeviceClip } from "@/components/case/ClipPlayer";
import { FlowDiagram } from "@/components/case/FlowDiagram";
import { Zoomable } from "@/components/case/Zoomable";
import { QrCode } from "@/components/QrCode";
import { caseStudyLabels as L, kbtCase as study, type Img } from "@/content";

export const metadata: Metadata = {
  title: study.title,
  description: study.metaDescription,
  alternates: { canonical: "/kbt/" },
};

const tone = caseTones.kbt;
const H = study.headings;

/** A picture of phones, frames included, on a transparent background; it opens full screen. */
function Shot({ shot, sizes, high = false }: { shot: Img; sizes: string; high?: boolean }) {
  return (
    <Zoomable src={shot.src} alt={shot.alt} width={shot.width} compact>
      <Image
        src={shot.src}
        alt=""
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        loading="eager"
        fetchPriority={high ? "high" : "auto"}
        className="h-auto w-full bg-transparent drop-shadow-[0_18px_22px_rgb(43_30_80/0.22)]"
      />
    </Zoomable>
  );
}

export default function KbtPage() {
  return (
    <CaseStudyLayout
      study={study}
      tone={tone}
      heroAction={
        // Only while there's something public to try. KBT is a phone product: desktop visitors also get a
        // QR code beside the link (hidden below 768px).
        study.live && (
          <div className="flex items-center gap-6">
            <ButtonLink href={study.live.href} variant="primary" newTab track="kbt-live">
              {study.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </ButtonLink>
            <QrCode url={study.live.href} caption={L.qr} row captionClassName="text-stage-ink" />
          </div>
        )
      }
      heroVisual={
        <div className="grid max-w-[400px] grid-cols-2 items-start gap-4 sm:gap-5">
          <DeviceClip
            clip={study.hero.clip}
            name={study.hero.clipName}
            caption={<p className="text-[13.5px] leading-snug text-stage-ink sm:text-[14.5px]">{study.hero.caption}</p>}
          />
          <Shot shot={study.hero.shot} sizes="(min-width: 1024px) 190px, 45vw" high />
        </div>
      }
    >
      <CaseRow
        id="tool-title"
        title={H.tool}
        wide
        visual={
          // Three across from 640px; on phones a row you swipe, so it stays one screen tall.
          <ul className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-16">
            {study.tool.loops.map((l) => (
              <li key={l.title} className="w-[66%] shrink-0 snap-center sm:w-full">
                <DeviceClip
                  clip={l.clip}
                  name={l.title}
                  className="mx-auto max-w-[270px]"
                  caption={
                    <p className="text-[15.5px] leading-snug text-fg">
                      <strong className="block font-bold">{l.title}</strong>
                      {l.text}
                    </p>
                  }
                />
              </li>
            ))}
          </ul>
        }
      >
        <Lead>{study.tool.lead}</Lead>
      </CaseRow>

      <CaseRow
        id="mtm-title"
        title={H.mtm}
        wide
        visual={
          // From 640px the phone and the laptop stand side by side at the same height (1 : 3.24 for these two shapes).
          <div className="grid items-start gap-8 sm:grid-cols-[1fr_3.24fr] sm:gap-6 lg:gap-12">
            <figure className="mx-auto w-[62%] sm:w-full">
              <Shot shot={study.mtm.client.shot} sizes="(min-width: 1024px) 290px, (min-width: 640px) 22vw, 60vw" />
              <figcaption className="mt-3 text-[15.5px] leading-snug text-fg">
                <strong className="block font-bold">{study.mtm.client.title}</strong>
                {study.mtm.client.text}
              </figcaption>
            </figure>
            <DeviceClip
              device="laptop"
              clip={study.mtm.tailor.clip}
              name={study.mtm.tailor.title}
              caption={
                <p className="text-[15.5px] leading-snug text-fg">
                  <strong className="block font-bold">{study.mtm.tailor.title}</strong>
                  {study.mtm.tailor.text}
                </p>
              }
            />
          </div>
        }
        more={
          <>
            <More title={H.mtmDemo}>
              {/* Plays only when asked, and downloads only then. The captions are part of the picture. */}
              <video
                controls
                muted
                playsInline
                preload="none"
                poster={study.mtm.demo.poster}
                width={study.mtm.demo.width}
                height={study.mtm.demo.height}
                aria-label={study.mtm.demo.label}
                className="block h-auto w-full rounded-[14px] ring-1 ring-hair"
              >
                <source src={study.mtm.demo.mp4} type="video/mp4" />
              </video>
            </More>
            <More title={H.mtmMore}>
              <div className="space-y-8">
                <figure className="w-[62%] max-w-[270px]">
                  <Shot shot={study.mtm.measurements.shot} sizes="270px" />
                  <figcaption className="mt-3 text-[15.5px] leading-snug text-fg">
                    <strong className="block font-bold">{study.mtm.measurements.title}</strong>
                    {study.mtm.measurements.text}
                  </figcaption>
                </figure>
                {study.mtm.more.map((m) => (
                  <DeviceClip
                    key={m.title}
                    device="laptop"
                    clip={m.clip}
                    name={m.title}
                    caption={
                      <p className="text-[15.5px] leading-snug text-fg">
                        <strong className="block font-bold">{m.title}</strong>
                        {m.text}
                      </p>
                    }
                  />
                ))}
              </div>
            </More>
          </>
        }
      >
        <Lead>{study.mtm.lead}</Lead>
      </CaseRow>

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
          <figure className="max-w-[560px]">
            <Shot shot={study.widget.shot} sizes="(min-width: 1024px) 520px, 90vw" />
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

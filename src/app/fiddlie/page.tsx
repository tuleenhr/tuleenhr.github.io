import type { Metadata } from "next";
import Image from "next/image";
import { Bullets, Caption, CaseRow, CaseStudyLayout, H3, PROSE, WorkedExample, caseTones } from "@/components/case/CaseStudy";
import { ClipPlayer } from "@/components/case/ClipPlayer";
import { ReorderDemo } from "@/components/case/FiddlieDemos";
import { FlowDiagram } from "@/components/case/FlowDiagram";
import { Zoomable } from "@/components/case/Zoomable";
import { fiddlieCase as study, type Shot as ShotData } from "@/content";

export const metadata: Metadata = {
  title: study.title,
  description: study.metaDescription,
  alternates: { canonical: "/fiddlie/" },
};

const tone = caseTones.fiddlie;
const H = study.headings;

/**
 * A real screenshot: inline, a focused crop of the part being discussed; tap or click for the full screen.
 * Loaded eagerly so it's never blank in the sticky column.
 */
function Shot({ shot, caption, high = false, captionClass }: { shot: ShotData; caption: string; high?: boolean; captionClass?: string }) {
  const full = shot.full ?? shot;
  return (
    <figure className="max-w-[600px]">
      <Zoomable src={full.src} alt={full.alt} width={full.width} className="overflow-hidden rounded-[14px]">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes="(min-width: 1024px) 600px, 100vw"
          loading="eager"
          fetchPriority={high ? "high" : "auto"}
          className="h-auto w-full rounded-[14px] shadow-[0_20px_50px_-30px_rgb(60_20_40/0.45)] ring-1 ring-hair"
        />
      </Zoomable>
      {captionClass ? <figcaption className={`mt-3 text-[15px] leading-snug ${captionClass}`}>{caption}</figcaption> : <Caption>{caption}</Caption>}
    </figure>
  );
}

export default function FiddliePage() {
  const d = study.decision;
  return (
    <CaseStudyLayout
      study={study}
      tone={tone}
      heroVisual={<Shot shot={study.hero.shot} caption={study.hero.caption} high captionClass="text-[#7d2a4b]" />}
    >
      {/* The strongest engineering first: isolation in the database, its tests, and the bug they caught. */}
      <CaseRow
        id="hard-title"
        title={H.decision}
        visual={<FlowDiagram id="access-flow" flow={d.flow} tone={tone} />}
        after={
          <div className="mt-7 grid gap-x-16 gap-y-6 lg:grid-cols-2 xl:gap-x-24">
            <div>
              <h3 className={H3}>{H.tested}</h3>
              <p className={`mt-2 ${PROSE}`}>{d.tests}</p>
            </div>
            <div>
              <h3 className={H3}>{H.bug}</h3>
              <p className={`mt-2 ${PROSE}`}>{d.bug}</p>
            </div>
          </div>
        }
      >
        <WorkedExample steps={d.steps} tone={tone} />
      </CaseRow>

      <section aria-labelledby="how-title" className="mt-11">
        <span aria-hidden="true" className="mb-3 block h-1 w-8 rounded-full bg-[var(--tone)]" />
        <h2 id="how-title" className="text-[1.6rem] leading-tight font-bold tracking-[-0.03em] text-balance sm:text-[1.8rem]">
          {H.how}
        </h2>
        {/* Four steps, two by two from 1024px: each step's text, then its screen. */}
        <div className="mt-6 grid gap-x-16 gap-y-10 lg:grid-cols-2 xl:gap-x-24">
          {study.how.steps.map((s) => (
            <section key={s.id} aria-labelledby={s.id} className="flex min-w-0 flex-col">
              <h3 id={s.id} className={H3}>
                {s.title}
              </h3>
              {s.text.map((t) => (
                <p key={t.slice(0, 24)} className={`mt-2 ${PROSE}`}>
                  {t}
                </p>
              ))}
              <div className="mt-5 lg:mt-auto lg:pt-5">
                {s.clip ? (
                  <figure className="max-w-[600px]">
                    <ClipPlayer clip={s.clip} />
                    <Caption>{s.caption}</Caption>
                  </figure>
                ) : s.shot ? (
                  <Shot shot={s.shot} caption={s.caption ?? ""} />
                ) : s.demo ? (
                  <figure className="max-w-[420px]">
                    <ReorderDemo />
                    {s.caption && <Caption>{s.caption}</Caption>}
                  </figure>
                ) : null}
              </div>
            </section>
          ))}
        </div>
        <div className="mt-10">
          <h3 className={H3}>{H.underneath}</h3>
          <Bullets cols items={study.how.underneath} className="mt-3" />
        </div>
      </section>
    </CaseStudyLayout>
  );
}

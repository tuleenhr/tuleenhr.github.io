import type { Metadata } from "next";
import Image from "next/image";
import { Caption, CaseRow, CaseStudyLayout, H3, PROSE, WorkedExample, caseTones } from "@/components/case/CaseStudy";
import { ReorderDemo } from "@/components/case/FiddlieDemos";
import { FlowDiagram } from "@/components/case/FlowDiagram";
import { caseStudyLabels as L, fiddlieCase as study, type Img } from "@/content";

export const metadata: Metadata = {
  title: study.title,
  description: study.metaDescription,
  alternates: { canonical: "/fiddlie/" },
};

const tone = caseTones.fiddlie;

/** A real screenshot in a light frame, loaded eagerly so it's never blank in the sticky column. */
function Shot({ shot, caption, high = false }: { shot: Img; caption: string; high?: boolean }) {
  return (
    <figure className="max-w-[500px]">
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes="(min-width: 1024px) 500px, 100vw"
        loading="eager"
        fetchPriority={high ? "high" : "auto"}
        className="h-auto w-full rounded-[14px] shadow-[0_20px_50px_-30px_rgb(60_20_40/0.45)] ring-1 ring-hair"
      />
      <Caption>{caption}</Caption>
    </figure>
  );
}

export default function FiddliePage() {
  const d = study.decision;
  return (
    <CaseStudyLayout study={study} tone={tone} heroVisual={<Shot shot={study.hero.shot} caption={study.hero.caption} high />}>
      {/* The strongest engineering first: isolation in the database, its tests, and the bug they caught. */}
      <CaseRow id="hard-title" title={L.hardProblem} visual={<FlowDiagram id="access-flow" flow={d.flow} tone={tone} />}>
        <h3 className={`mt-4 ${H3}`}>{d.title}</h3>
        <WorkedExample steps={d.steps} tone={tone} />
        <h3 className={`mt-8 ${H3}`}>{L.tested}</h3>
        <p className={`mt-2 ${PROSE}`}>{d.tests}</p>
        <h3 className={`mt-8 ${H3}`}>{d.wentWrong.title}</h3>
        <p className={`mt-2 ${PROSE}`}>{d.wentWrong.text}</p>
      </CaseRow>

      <section aria-labelledby="how-title" className="mt-14 lg:mt-16">
        <h2 id="how-title" className="text-[1.6rem] leading-tight font-bold tracking-[-0.03em] sm:text-[1.8rem]">
          {L.howItWorks}
        </h2>
        {study.how.steps.map((s, i) => (
          <CaseRow
            key={s.id}
            id={s.id}
            title={s.title}
            level={3}
            className={i === 0 ? "mt-5" : "mt-10 lg:mt-12"}
            visual={
              s.shot ? (
                <Shot shot={s.shot} caption={s.caption ?? ""} />
              ) : s.demo ? (
                <figure className="max-w-[360px]">
                  <ReorderDemo />
                  {s.caption && <Caption>{s.caption}</Caption>}
                </figure>
              ) : undefined
            }
          >
            {s.text.map((t) => (
              <p key={t.slice(0, 24)} className={`mt-3 ${PROSE}`}>
                {t}
              </p>
            ))}
          </CaseRow>
        ))}
        <p className={`mt-10 max-w-[600px] ${PROSE}`}>{study.how.also}</p>
      </section>
    </CaseStudyLayout>
  );
}

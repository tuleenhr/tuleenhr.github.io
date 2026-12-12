import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { caseStudyLabels as L, type CaseStudy } from "@/content";
import { Footer } from "../Footer";
import { Nav } from "../Nav";
import { SkipLink } from "../SkipLink";
import { FlowDiagram } from "./FlowDiagram";

/** The project's colour, used only as a thin accent: the eyebrow, labels, the diagram's own boxes. */
export type CaseTone = { ink: string; soft: string; rule: string };

export const caseTones = {
  kbt: { ink: "text-stage-ink", soft: "bg-stage", rule: "bg-stage-ink" },
  fiddlie: { ink: "text-[#7d2a4b]", soft: "bg-[#f0cbd7]", rule: "bg-[#7d2a4b]" },
} satisfies Record<string, CaseTone>;

/** The text column, and the wider band visuals (never text) may break out to. */
export const COL = "mx-auto w-full max-w-[700px]";
export const WIDE = "mx-auto w-full max-w-[1040px]";
export const PROSE = "text-[17px] leading-[1.65] text-fg sm:text-[18px]";
const H2 = "text-[1.5rem] leading-tight font-bold tracking-[-0.03em] sm:text-[1.7rem]";
const H3 = "text-[1.2rem] leading-snug font-bold tracking-[-0.02em] sm:text-[1.3rem]";

/** One section style for the whole article: a heading, then text in the column; visuals may follow wider. */
export function CaseSection({
  id,
  title,
  chip,
  children,
  wide,
}: {
  id: string;
  title: string;
  chip?: string;
  children: ReactNode;
  wide?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-11 sm:mt-12">
      <div className={COL}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 id={id} className={H2}>
            {title}
          </h2>
          {chip && <span className="rounded-full border border-hair bg-white px-2.5 py-0.5 text-[12.5px] font-semibold">{chip}</span>}
        </div>
        {children}
      </div>
      {wide}
    </section>
  );
}

/** A small label over a paragraph ("How it's tested", "Problem"). */
function Label({ tone, children }: { tone: CaseTone; children: ReactNode }) {
  return <p className={`text-[14px] font-bold tracking-[0.01em] ${tone.ink}`}>{children}</p>;
}

/**
 * /kbt and /fiddlie as one article: a single readable column with one section style (a heading, then
 * text). Only visuals (the diagram, a screenshot, the demo) break out wider. Order: hero, overview (the
 * only place the outcome appears), how it works, one hard problem, what went wrong, what's next (KBT),
 * built with, then the next case study.
 */
export function CaseStudyLayout({
  study,
  tone,
  heroAction,
  howVisual,
  whatsNext,
}: {
  study: CaseStudy;
  tone: CaseTone;
  /** Optional link under the facts row (KBT: try the live launch). */
  heroAction?: ReactNode;
  /** The screenshot or demo beside the diagram. */
  howVisual: ReactNode;
  /** KBT only: what's next, with the Shopify app's screens. */
  whatsNext?: ReactNode;
}) {
  return (
    <>
      <SkipLink />
      <Nav progress />
      <main id="top" tabIndex={-1} className="theme-light outline-none">
        <article aria-labelledby="case-title" className="px-5 pb-6 sm:px-8">
          {/* Hero: plain page, the project colour only as a short rule and the eyebrow. */}
          <header className={`${COL} pt-6`}>
            <Link href={study.backHref} className="inline-flex text-sm font-semibold text-fg-2 hover:text-fg">
              {L.back}
            </Link>
            <div aria-hidden="true" className={`mt-8 h-1 w-10 rounded-full sm:mt-10 ${tone.rule}`} />
            <p className={`mt-4 font-mono text-[12px] tracking-[0.08em] ${tone.ink}`}>{study.eyebrow}</p>
            <h1 id="case-title" className="mt-3 text-[clamp(2.1rem,5vw,3.2rem)] leading-[1.05] font-bold tracking-[-0.045em] text-balance">
              {study.heading}
            </h1>
            <p className="mt-5 text-[18px] leading-[1.6] text-fg sm:text-[19px]">{study.summary}</p>
            <ul aria-label="At a glance" className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-[15px] font-semibold text-fg-2">
              {study.meta.map((m, i) => (
                <li key={m} className="flex gap-2">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  {m}
                </li>
              ))}
            </ul>
            {heroAction && <div className="mt-6">{heroAction}</div>}
          </header>

          <CaseSection id="overview-title" title={L.overview}>
            <dl className="mt-5 space-y-5">
              {study.facts.map((f) => (
                <div key={f.title}>
                  <dt>
                    <Label tone={tone}>{f.title}</Label>
                  </dt>
                  <dd className={`mt-1 ${PROSE}`}>{f.text}</dd>
                </div>
              ))}
            </dl>
          </CaseSection>

          <CaseSection
            id="how-title"
            title={L.howItWorks}
            wide={
              <div className={`${WIDE} mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12`}>
                <FlowDiagram id="how-flow" flow={study.how.flow} tone={tone} />
                <div className="mx-auto w-full max-w-[280px]">{howVisual}</div>
              </div>
            }
          >
            {study.how.text.map((t) => (
              <p key={t.slice(0, 24)} className={`mt-4 ${PROSE}`}>
                {t}
              </p>
            ))}
          </CaseSection>

          {(study.how.why || study.how.also) && (
            <div className={`${COL} mt-10`}>
              {study.how.why && (
                <>
                  <Label tone={tone}>{L.whyLabel}</Label>
                  <dl className="mt-2 space-y-4">
                    {study.how.why.map((w) => (
                      <div key={w.title} className={PROSE}>
                        <dt className="inline font-bold">{w.title}. </dt>
                        <dd className="inline">{w.text}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
              {study.how.also && <p className={`${study.how.why ? "mt-4" : ""} ${PROSE}`}>{study.how.also}</p>}
            </div>
          )}

          <CaseSection id="hard-title" title={L.hardProblem}>
            <h3 className={`mt-4 ${H3}`}>{study.worked.title}</h3>
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-[80px_minmax(0,1fr)]">
              {study.worked.steps.map((s) => (
                <div key={s.label} className="contents">
                  <dt className={`pt-[5px] font-mono text-[12px] font-semibold tracking-[0.06em] uppercase ${tone.ink}`}>{s.label}</dt>
                  <dd className={`-mt-2 sm:mt-0 ${PROSE}`}>{s.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7">
              <Label tone={tone}>{L.tested}</Label>
              <p className={`mt-1 ${PROSE}`}>{study.worked.tests}</p>
            </div>
            <div className="mt-6">
              <Label tone={tone}>{L.alsoHard}</Label>
              <ul className={`mt-1 list-disc space-y-1 pl-5 marker:text-fg-2 ${PROSE}`}>
                {study.challenges.map((c) => (
                  <li key={c.title}>
                    <strong className="font-bold">{c.title}:</strong> {c.text}
                  </li>
                ))}
              </ul>
            </div>
          </CaseSection>

          {study.wentWrong && (
            <CaseSection id="wrong-title" title={L.wentWrong}>
              <h3 className={`mt-4 ${H3}`}>{study.wentWrong.title}</h3>
              <p className={`mt-2 ${PROSE}`}>{study.wentWrong.text}</p>
            </CaseSection>
          )}

          {whatsNext}

          <CaseSection id="stack-title" title={L.builtWith}>
            <p className="mt-3 font-mono text-[13px] leading-relaxed text-fg sm:text-[14px]">{study.stack}</p>
            {study.stackNote && <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{study.stackNote}</p>}
          </CaseSection>

          <nav aria-label="Next case study" className={`${COL} mt-11 sm:mt-12`}>
            <Link href={study.next.href} className="group flex items-center justify-between gap-6 border-t border-hair pt-6 pb-2">
              <span className="flex flex-col gap-1">
                <span className="text-[14px] font-semibold text-fg-2">{L.next}</span>
                <span className="text-[clamp(1.8rem,4vw,2.4rem)] leading-none font-bold tracking-[-0.045em]">{study.next.label}</span>
              </span>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-fg text-page transition-transform group-hover:translate-x-1">
                <ArrowRight className="size-5" aria-hidden="true" />
              </span>
            </Link>
          </nav>
        </article>
      </main>
      <Footer withContact />
    </>
  );
}

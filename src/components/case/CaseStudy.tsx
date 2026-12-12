import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { caseStudyLabels as L, type CaseBase, type WorkedStep } from "@/content";
import { Footer } from "../Footer";
import { Nav } from "../Nav";
import { SkipLink } from "../SkipLink";

/** The project's colour, used only as a thin accent: the eyebrow, the diagram's own boxes, labels. */
export type CaseTone = { ink: string; soft: string; rule: string };

export const caseTones = {
  kbt: { ink: "text-stage-ink", soft: "bg-stage", rule: "bg-stage-ink" },
  fiddlie: { ink: "text-[#7d2a4b]", soft: "bg-[#f0cbd7]", rule: "bg-[#7d2a4b]" },
} satisfies Record<string, CaseTone>;

/** Body text: 17–18px, the page's darkest ink, line height 1.6. */
export const PROSE = "text-[17px] leading-[1.6] text-fg";
const H2 = "text-[1.6rem] leading-tight font-bold tracking-[-0.03em] sm:text-[1.8rem]";
export const H3 = "text-[1.2rem] leading-snug font-bold tracking-[-0.02em] sm:text-[1.3rem]";

/**
 * One row of the article. From 1024px: text on the left (600px), its visual on the right, sticky while
 * that row's text is read, so the visual beside the reader always belongs to the section in view.
 * Below 1024px: one column, the visual right after its text.
 */
export function CaseRow({
  id,
  title,
  chip,
  level = 2,
  children,
  visual,
  className = "mt-14 lg:mt-16",
}: {
  id?: string;
  title?: string;
  chip?: string;
  /** 3 for a sub-row inside a section (its heading is an h3). */
  level?: 2 | 3;
  children: ReactNode;
  visual?: ReactNode;
  className?: string;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section
      aria-labelledby={title ? id : undefined}
      className={`lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] lg:gap-x-16 xl:gap-x-24 ${className}`}
    >
      <div className="min-w-0">
        {title && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Heading id={id} className={level === 2 ? H2 : H3}>
              {title}
            </Heading>
            {chip && <span className="rounded-full border border-hair bg-white px-2.5 py-0.5 text-[13px] font-semibold">{chip}</span>}
          </div>
        )}
        {children}
      </div>
      {visual && <div className="mt-8 min-w-0 lg:sticky lg:top-24 lg:mt-0 lg:self-start">{visual}</div>}
    </section>
  );
}

/** A caption under a visual. */
export function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-3 text-[15px] leading-snug text-fg-2">{children}</figcaption>;
}

/** Input → Rule → Result → Rejected: the one place small all-caps labels stay. */
export function WorkedExample({ steps, tone }: { steps: WorkedStep[]; tone: CaseTone }) {
  return (
    <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-[84px_minmax(0,1fr)]">
      {steps.map((s) => (
        <div key={s.label} className="contents">
          <dt className={`pt-[6px] font-mono text-[12.5px] font-semibold tracking-[0.06em] uppercase ${tone.ink}`}>{s.label}</dt>
          <dd className={`-mt-2 sm:mt-0 ${PROSE}`}>{s.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * /kbt and /fiddlie: the hero and overview as the first row (with the page's lead visual beside them),
 * then the rows each page composes, then "Built with", the next case study and the footer. The page is
 * up to 1280px wide, so nothing sits in an empty margin at 1440px.
 */
export function CaseStudyLayout({
  study,
  tone,
  heroAction,
  heroVisual,
  children,
}: {
  study: CaseBase;
  tone: CaseTone;
  /** Under the facts row (KBT: try the live launch, with a QR code for desktop). */
  heroAction?: ReactNode;
  heroVisual: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <SkipLink />
      <Nav progress />
      <main id="top" tabIndex={-1} className="theme-light outline-none">
        <article aria-labelledby="case-title" className="mx-auto w-full max-w-[1280px] px-5 pb-6 sm:px-8">
          <CaseRow className="pt-6" visual={heroVisual}>
            <header>
              <Link href={study.backHref} className="inline-flex text-[15px] font-semibold text-fg-2 hover:text-fg">
                {L.back}
              </Link>
              <p className={`mt-8 flex items-center gap-3 text-[15px] font-bold ${tone.ink}`}>
                <span aria-hidden="true" className={`h-1 w-8 rounded-full ${tone.rule}`} />
                {study.eyebrow}
              </p>
              <h1
                id="case-title"
                className="mt-2 text-[clamp(2.1rem,4.4vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.045em] text-balance"
              >
                {study.heading}
              </h1>
              <p className="mt-4 text-[18px] leading-[1.55] text-fg">{study.summary}</p>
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
            <section aria-labelledby="overview-title" className="mt-10">
              <h2 id="overview-title" className={H2}>
                {L.overview}
              </h2>
              {study.facts.map((f) => (
                <p key={f.title} className={`mt-3 ${PROSE}`}>
                  <strong className="font-bold">{f.title}.</strong> {f.text}
                </p>
              ))}
            </section>
          </CaseRow>

          {children}

          <section aria-labelledby="stack-title" className="mt-14 max-w-[600px] lg:mt-16">
            <h2 id="stack-title" className={H2}>
              {L.builtWith}
            </h2>
            <p className="mt-3 font-mono text-[14px] leading-relaxed text-fg">{study.stack}</p>
            {study.stackNote && <p className="mt-2 text-[16px] leading-relaxed text-fg">{study.stackNote}</p>}
          </section>

          <nav aria-label="Next case study" className="mt-12">
            <Link href={study.next.href} className="group flex items-center justify-between gap-6 border-t border-hair pt-6 pb-2">
              <span className="flex flex-col gap-1">
                <span className="text-[15px] font-semibold text-fg-2">{L.next}</span>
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

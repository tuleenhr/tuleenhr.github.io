import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { caseStudyLabels as L, type CaseBase, type WorkedStep } from "@/content";
import { Footer } from "../Footer";
import { Nav } from "../Nav";
import { SkipLink } from "../SkipLink";

/**
 * The project's colour: the hero band (soft), headings' accent rule and labels (ink), diagram borders
 * (line). `hex` is the ink, for the few places a CSS variable is simpler. All ink-on-soft pairs pass AA.
 */
export type CaseTone = { ink: string; soft: string; rule: string; line: string; hex: string };

export const caseTones = {
  kbt: { ink: "text-stage-ink", soft: "bg-stage", rule: "bg-stage-ink", line: "border-stage-ink/30", hex: "#3b2f86" },
  fiddlie: { ink: "text-[#7d2a4b]", soft: "bg-[#f0cbd7]", rule: "bg-[#7d2a4b]", line: "border-[#7d2a4b]/30", hex: "#7d2a4b" },
} satisfies Record<string, CaseTone>;

/** Body text: 17px, the page's darkest ink, line height 1.6. */
export const PROSE = "text-[17px] leading-[1.6] text-fg";
const H2 = "text-[1.6rem] leading-tight font-bold tracking-[-0.03em] text-balance sm:text-[1.8rem]";
export const H3 = "text-[1.2rem] leading-snug font-bold tracking-[-0.02em] sm:text-[1.3rem]";

/** A section heading, a claim, with a short rule in the project colour above it. */
function SectionHeading({ id, level, children }: { id?: string; level: 2 | 3; children: ReactNode }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <>
      {level === 2 && <span aria-hidden="true" className="mb-3 block h-1 w-8 rounded-full bg-[var(--tone)]" />}
      <Heading id={id} className={level === 2 ? H2 : H3}>
        {children}
      </Heading>
    </>
  );
}

/**
 * One row of the article. From 1024px: text on the left (600px), its visual on the right, sticky while
 * that row's text is read, so the visual beside the reader always belongs to the section in view.
 * With `wide`, the visual spans the whole row under the text instead (the KBT before/after diagram).
 * Below 1024px: one column, the visual right after its text.
 */
export function CaseRow({
  id,
  title,
  level = 2,
  children,
  visual,
  wide = false,
  after,
  className = "mt-11",
}: {
  id?: string;
  title?: string;
  /** 3 for a sub-row inside a section (its heading is an h3). */
  level?: 2 | 3;
  children: ReactNode;
  visual?: ReactNode;
  wide?: boolean;
  /** Full width, under the text and its visual (still part of this section). */
  after?: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-labelledby={title ? id : undefined}
      className={`${wide ? "" : "lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] lg:gap-x-16 xl:gap-x-24"} ${className}`}
    >
      <div className="min-w-0">
        {title && (
          <SectionHeading id={id} level={level}>
            {title}
          </SectionHeading>
        )}
        {children}
      </div>
      {visual && <div className={`mt-8 min-w-0 ${wide ? "lg:mt-7" : "lg:sticky lg:top-24 lg:mt-0 lg:self-start"}`}>{visual}</div>}
      {after && <div className="col-span-full">{after}</div>}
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
    <dl className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-[84px_minmax(0,1fr)]">
      {steps.map((s) => (
        <div key={s.label} className="contents">
          <dt className={`pt-[6px] font-mono text-[12.5px] font-semibold tracking-[0.06em] uppercase ${tone.ink}`}>{s.label}</dt>
          <dd className={`-mt-2 sm:mt-0 ${PROSE}`}>{s.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A short list, one idea per line, with markers in the project colour. */
export function Bullets({ items, cols = false, className = "mt-4" }: { items: ReactNode[]; cols?: boolean; className?: string }) {
  return (
    <ul className={`${cols ? "lg:columns-2 lg:gap-x-12 [&>li]:mb-2.5 [&>li]:break-inside-avoid" : "space-y-2.5"} ${className}`}>
      {items.map((t, i) => (
        <li key={i} className={`relative pl-5 ${PROSE}`}>
          <span aria-hidden="true" className="absolute top-[0.62em] left-0 size-2 rounded-full bg-[var(--tone)]" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Renders "**phrase**" in a content string as bold (at most one per section, by convention). */
export function Rich({ text }: { text: string }) {
  const parts = text.split("**");
  return <>{parts.map((p, i) => (i % 2 ? <strong key={i} className="font-bold">{p}</strong> : p))}</>;
}

/**
 * /kbt and /fiddlie. A full-width band in the project colour holds the hero (eyebrow, headline, intro,
 * facts row, link) with the lead visual beside it, then the "At a glance" facts. Below, on the plain page:
 * the overview (three columns from 1024px), the rows each page composes, "Built with", the next case study
 * and the footer. The content is up to 1280px wide, so nothing sits in an empty margin at 1440px.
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
      <main id="top" tabIndex={-1} className="theme-light outline-none" style={{ "--tone": tone.hex } as CSSProperties}>
        <article aria-labelledby="case-title">
          <div className={tone.soft}>
            <div className="mx-auto w-full max-w-[1280px] px-5 pt-5 pb-8 sm:px-8">
              <CaseRow className="" visual={heroVisual}>
                <header>
                  <Link href={study.backHref} className={`inline-flex text-[15px] font-semibold ${tone.ink} hover:underline`}>
                    {L.back}
                  </Link>
                  <p className={`mt-6 flex items-center gap-3 text-[15px] font-bold ${tone.ink}`}>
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
                  <ul aria-label="Role and dates" className={`mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[15px] font-semibold ${tone.ink}`}>
                    {study.meta.map((m, i) => (
                      <li key={m} className="flex gap-2">
                        {i > 0 && <span aria-hidden="true">·</span>}
                        {m}
                      </li>
                    ))}
                  </ul>
                  {heroAction && <div className="mt-5">{heroAction}</div>}
                </header>
              </CaseRow>
              {/* At a glance: four facts, 2×2 on phones. */}
              <dl aria-label={L.glance} className={`mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t-2 pt-5 lg:grid-cols-4 ${tone.line}`}>
                {study.glance.map((g) => (
                  <div key={g.label} className="flex flex-col-reverse">
                    <dt className={`mt-1 text-[14px] leading-snug font-semibold ${tone.ink}`}>{g.label}</dt>
                    <dd className="text-[clamp(1.5rem,2.6vw,2.1rem)] leading-none font-bold tracking-[-0.035em] text-fg">{g.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1280px] px-5 pb-6 sm:px-8">
            <section aria-labelledby="overview-title" className="mt-10">
              <SectionHeading id="overview-title" level={2}>
                {L.overview}
              </SectionHeading>
              <div className="mt-3 grid gap-x-12 gap-y-4 lg:grid-cols-3">
                {study.facts.map((f) => (
                  <p key={f.title} className={PROSE}>
                    <strong className="block font-bold">{f.title}</strong>
                    {f.text}
                  </p>
                ))}
              </div>
            </section>

            {children}

            <section aria-labelledby="stack-title" className="mt-12 max-w-[900px]">
              <SectionHeading id="stack-title" level={2}>
                {L.builtWith}
              </SectionHeading>
              <p className="mt-3 font-mono text-[14px] leading-relaxed text-fg">{study.stack}</p>
              {study.stackNote && <p className="mt-2 text-[16px] leading-relaxed text-fg">{study.stackNote}</p>}
            </section>

            <nav aria-label="Next case study" className="mt-10">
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
          </div>
        </article>
      </main>
      <Footer withContact />
    </>
  );
}

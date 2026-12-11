import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { caseStudyLabels as L, type CaseStudy } from "@/content";
import { Footer } from "../Footer";
import { Nav } from "../Nav";
import { HowItWorks } from "../HowItWorks";
import { SkipLink } from "../SkipLink";
import { Reveal } from "../ui";

/** The project's own colour on the homepage: its panel, its labels, and its body text. */
export type CaseTone = { panel: string; ink: string; body: string };

export const caseTones = {
  kbt: { panel: "bg-stage", ink: "text-stage-ink", body: "text-[#3a3449]" },
  fiddlie: { panel: "bg-[#f0cbd7]", ink: "text-[#7d2a4b]", body: "text-[#4f3a44]" },
} satisfies Record<string, CaseTone>;

/** Section heading in the homepage's style: a small mono number, then the bold title. */
export function CaseHeading({ id, number, children }: { id: string; number: string; children: ReactNode }) {
  return (
    <h2 id={id} className="flex items-baseline gap-3 text-[clamp(1.85rem,3.6vw,2.6rem)] leading-none font-bold tracking-[-0.035em]">
      <span className="font-mono text-[13px] font-normal tracking-normal text-fg-2">{number}</span>
      {children}
    </h2>
  );
}

/**
 * Shared layout for /kbt and /fiddlie, in the homepage's light gallery style: the hero is a rounded
 * panel in the project's own homepage colour, then the overview cards, How it works on a soft wash,
 * the stack and challenges, a closing panel in the project colour again, and the next case study.
 */
export function CaseStudyLayout({
  study,
  tone,
  heroVisual,
  heroAction,
  closing,
}: {
  study: CaseStudy;
  tone: CaseTone;
  heroVisual: ReactNode;
  /** Optional button under the hero's badges (KBT: try the live launch). */
  heroAction?: ReactNode;
  /** Closing panel content (outcome / what's next); it sits in the project's colour. */
  closing: ReactNode;
}) {
  const h = study.heading;
  return (
    <>
      <SkipLink />
      <Nav progress />
      <main id="top" tabIndex={-1} className="theme-light outline-none">
        <div className="px-5 sm:px-8 xl:px-12">
          <div className="mx-auto max-w-[1240px]">
            <Link href={study.backHref} className="mt-6 inline-flex text-sm font-semibold text-fg-2 hover:text-fg">
              {L.back}
            </Link>

            {/* Hero */}
            <section
              aria-labelledby="case-title"
              className={`mt-4 grid items-center gap-10 rounded-[32px] px-6 py-8 sm:rounded-[44px] sm:px-12 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-12 lg:px-14 lg:py-14 ${tone.panel}`}
            >
              <div>
                <p className={`font-mono text-[12px] tracking-[0.08em] ${tone.ink}`}>{study.eyebrow}</p>
                <h1
                  id="case-title"
                  className="isolate mt-4 text-[clamp(2.3rem,4.6vw,3.75rem)] leading-[1.04] font-bold tracking-[-0.045em] text-balance"
                >
                  {h.before}
                  {/* The white box sits behind every line of the heading, so it never clips descenders above it. */}
                  <span className="relative whitespace-nowrap">
                    <span aria-hidden="true" className="absolute -inset-x-[0.1em] top-[0.12em] -bottom-[0.04em] -z-10 rounded-[0.14em] bg-white" />
                    {h.highlight}
                  </span>
                  {h.after}
                </h1>
                <p className={`mt-6 max-w-xl text-[17px] leading-relaxed ${tone.body}`}>{study.intro}</p>
                <ul aria-label="At a glance" className="mt-6 flex flex-wrap gap-2">
                  {study.pills.map((p) => (
                    <li key={p} className="rounded-full bg-white px-3 py-1 text-[13px] font-semibold shadow-[var(--shadow-rest)]">
                      {p}
                    </li>
                  ))}
                </ul>
                {heroAction && <div className="mt-6">{heroAction}</div>}
              </div>
              {heroVisual}
            </section>

            {/* Overview */}
            <section aria-labelledby="facts-title" className="mt-6">
              <h2 id="facts-title" className="sr-only">
                Overview
              </h2>
              <div className={`grid gap-4 ${study.facts.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                {study.facts.map((f, i) => (
                  <Reveal key={f.title} delay={(i % 2) * 60}>
                    <div className="h-full rounded-[24px] bg-white p-6 shadow-[var(--shadow-rest)] sm:p-7">
                      <h3 className={`text-[13px] font-bold tracking-[0.02em] uppercase ${tone.ink}`}>{f.title}</h3>
                      <p className="mt-2.5 text-[16.5px] leading-relaxed text-fg">{f.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* How it works */}
            <section id="how-it-works" aria-labelledby="how-title" className="mt-6 rounded-[32px] bg-wash px-5 py-10 sm:rounded-[44px] sm:px-12 sm:py-14 lg:px-14">
              <Reveal>
                <CaseHeading id="how-title" number="01">
                  {L.howItWorks}
                </CaseHeading>
              </Reveal>
              <HowItWorks steps={study.blocks} aspect={study.stepAspect} />
              {study.alsoBuilt && (
                <Reveal className="mt-12 md:mt-14">
                  <h3 className="font-mono text-[12px] tracking-[0.08em] text-fg-2 uppercase">{L.alsoBuilt}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {study.alsoBuilt.map((item) => (
                      <li key={item} className="rounded-full bg-white px-3 py-1.5 text-[13.5px] text-fg shadow-[var(--shadow-rest)]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </section>

            {/* Stack + challenges */}
            <section aria-labelledby="challenges-title" className="px-1 pt-16 sm:px-2 md:pt-20">
              <Reveal>
                <CaseHeading id="challenges-title" number="02">
                  {L.challenges}
                </CaseHeading>
              </Reveal>
              {/* One decision traced end to end, then the other challenges. */}
              <Reveal className="mt-8">
                <article aria-labelledby="worked-title" className="rounded-[24px] border border-hair bg-white p-6 sm:p-8">
                  <p className="font-mono text-[12px] tracking-[0.08em] text-fg-2 uppercase">{L.worked}</p>
                  <h3 id="worked-title" className="mt-2 text-[clamp(1.3rem,2vw,1.6rem)] leading-snug font-bold tracking-[-0.02em]">
                    {study.worked.title}
                  </h3>
                  <ol className="mt-6 grid gap-x-6 gap-y-5 md:grid-cols-2 xl:grid-cols-4">
                    {study.worked.steps.map((s, i) => (
                      <li key={s.label} className="border-t-2 border-accent pt-3">
                        <p className="font-mono text-[12px] font-semibold tracking-[0.06em] text-accent-deep uppercase">
                          {i + 1}. {s.label}
                        </p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-[#4a4552]">{s.text}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 rounded-[16px] bg-paper px-5 py-4">
                    <p className="font-mono text-[12px] tracking-[0.08em] text-fg-2 uppercase">{L.tested}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#4a4552]">{study.worked.tests}</p>
                  </div>
                </article>
              </Reveal>

              <ul aria-labelledby="challenges-title" className={`mt-4 grid gap-4 ${study.challenges.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
                {study.challenges.map((c, i) => (
                  <Reveal as="li" key={c.title} delay={(i % 2) * 60}>
                    <div className="h-full rounded-[24px] bg-paper p-6 sm:p-7">
                      <h3 className="text-[18px] leading-snug font-bold tracking-[-0.015em]">{c.title}</h3>
                      <p className="mt-3 leading-relaxed text-[#4a4552]">{c.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>

              <Reveal className="mt-10">
                <h3 className="font-mono text-[12px] tracking-[0.08em] text-fg-2 uppercase">{L.underTheHood}</h3>
                <p className="mt-3 rounded-[16px] border border-hair bg-white px-5 py-4 font-mono text-[12.5px] leading-relaxed text-fg sm:text-[13.5px]">
                  {study.stack}
                </p>
                {study.stackNote && <p className="mt-3 text-sm text-fg-2">{study.stackNote}</p>}
              </Reveal>
            </section>

            {/* Closing */}
            <Reveal className="mt-16 md:mt-20">
              <div className={`rounded-[32px] px-6 py-10 sm:rounded-[44px] sm:px-12 sm:py-14 lg:px-14 ${tone.panel}`}>{closing}</div>
            </Reveal>

            {/* Next case study */}
            <nav aria-label="Next case study" className="mt-6 mb-10">
              <Link
                href={study.next.href}
                className="group flex items-center justify-between gap-6 rounded-[24px] border border-hair bg-white px-6 py-6 transition-colors hover:border-fg/30 sm:px-10 sm:py-8"
              >
                <span className="flex flex-col gap-1.5">
                  <span className="font-mono text-[12px] tracking-[0.08em] text-fg-2 uppercase">{L.next}</span>
                  <span className="text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-[-0.045em]">{study.next.label}</span>
                </span>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-fg text-page transition-transform group-hover:translate-x-1">
                  <ArrowRight className="size-5" aria-hidden="true" />
                </span>
              </Link>
            </nav>
          </div>
        </div>
      </main>
      <Footer withContact />
    </>
  );
}

/** Closing panel text: a small label row, then one bold statement (or, `quiet`, a plain paragraph for planned work). */
export function ClosingText({
  id,
  label,
  tone,
  chip,
  quiet = false,
  children,
}: {
  id: string;
  label: string;
  tone: CaseTone;
  chip?: string;
  quiet?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <h2 id={id} className={`font-mono text-[12px] tracking-[0.08em] uppercase ${tone.ink}`}>
          {label}
        </h2>
        {chip && <span className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold shadow-[var(--shadow-rest)]">{chip}</span>}
      </div>
      {quiet ? (
        <p className={`mt-3 max-w-2xl text-[17px] leading-relaxed ${tone.body}`}>{children}</p>
      ) : (
        <p className="mt-4 max-w-4xl text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance">{children}</p>
      )}
    </>
  );
}

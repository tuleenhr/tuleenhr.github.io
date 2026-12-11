import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { projects, work, type Project } from "@/content";
import { BrowserChrome } from "../BrowserWindows";
import { ButtonLink } from "../ButtonLink";
import { CodeLink } from "../CodeLink";
import { PhoneFrame } from "../PhoneFrame";
import { Reveal, SectionTitle } from "../ui";

/**
 * Featured work as short rows: KBT and Fiddlie each get a small real preview, one sentence (what it
 * is and my part), one proof point and the case-study link; the demos live in the case studies.
 * Respawn and Sidekick follow as plain text entries, clearly secondary.
 */
export function Work() {
  const k = work.kbt;
  const f = work.fiddlie;
  const grid: Project[] = projects.grid;
  const personal = ["Respawn", "Sidekick"].map((t) => grid.find((p) => p.title === t)!);
  const taglines: Record<string, string> = { Respawn: work.respawn.tagline, Sidekick: work.sidekick.tagline };

  return (
    <section aria-labelledby="work-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto max-w-[1344px]">
        <SectionTitle id="work-title" number={work.number}>
          {work.heading}
        </SectionTitle>

        <div className="mt-6 grid gap-5 sm:mt-8">
          <Reveal>
            <ProjectRow
              id={k.id}
              panel="bg-stage"
              ink="text-stage-ink"
              body="text-[#3a3449]"
              title={k.title}
              status={k.status}
              meta={`${k.role} · ${k.dates}`}
              summary={k.summary}
              proof={k.proof}
              preview={
                // The real size result, the top of the screen peeking out of the panel.
                <div className="flex h-full justify-center overflow-hidden pt-5">
                  <PhoneFrame className="w-[150px] shrink-0 self-start" screenStyle={{ aspectRatio: `${k.preview.width} / ${k.preview.height}` }}>
                    <Image src={k.preview.src} alt={k.preview.alt} fill sizes="150px" className="object-cover object-top" />
                  </PhoneFrame>
                </div>
              }
              links={
                <>
                  <ButtonLink href={k.story.href} size="sm">
                    {k.story.label} <ArrowRight className="size-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href={k.live.href} variant="secondary" size="sm" newTab>
                    {k.live.label} <span aria-hidden="true" className="btn-arrow-ne">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </ButtonLink>
                </>
              }
            />
          </Reveal>
          <Reveal delay={60}>
            <ProjectRow
              id={f.id}
              panel="bg-[#f0cbd7]"
              ink="text-[#7d2a4b]"
              body="text-[#4f3a44]"
              title={f.title}
              status={f.status}
              meta={`${f.role} · ${f.dates}`}
              summary={f.summaryHome}
              proof={f.proof}
              preview={
                // The client dashboard, its top in a small browser window.
                <div className="flex h-full items-start px-4 pt-5 sm:px-5">
                  <BrowserChrome className="w-full">
                    <div className="relative aspect-[1100/620]">
                      <Image src={f.preview.src} alt={f.preview.alt} fill sizes="(min-width: 768px) 260px, 90vw" className="object-cover object-top" />
                    </div>
                  </BrowserChrome>
                </div>
              }
              links={
                <ButtonLink href={f.story.href} size="sm">
                  {f.story.label} <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              }
            />
          </Reveal>
        </div>

        {/* Personal projects: text only, a step down from the two rows above. */}
        <div className="mt-10">
          <p className="font-mono text-xs tracking-[0.08em] text-fg-2 uppercase">{work.personalLabel}</p>
          <ul className="mt-4 grid gap-x-10 gap-y-6 border-t border-hair pt-5 md:grid-cols-2">
            {personal.map((p) => (
              <li key={p.title}>
                <h3 className="text-xl font-bold tracking-[-0.02em]">
                  {p.title} <span className="font-semibold text-accent-deep">· {taglines[p.title]}</span>
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-fg-2">{p.short}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {p.href && <CodeLink href={p.href} title={p.title} className="text-accent-deep" />}
                  <span className="font-mono text-[12.5px] text-fg-2">{p.stack.slice(0, 3).join(" · ")}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** One featured project: a small preview panel beside its name, sentence, proof point and links. */
function ProjectRow({
  id,
  panel,
  ink,
  body,
  title,
  status,
  meta,
  summary,
  proof,
  preview,
  links,
}: {
  id: string;
  panel: string;
  ink: string;
  body: string;
  title: string;
  status: string;
  meta: string;
  summary: string;
  proof: string;
  preview: ReactNode;
  links: ReactNode;
}) {
  return (
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      className={`grid overflow-hidden rounded-[28px] md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)] ${panel}`}
    >
      <div aria-hidden="true" className="h-[180px] overflow-hidden bg-white/35 md:h-auto md:min-h-[230px]">
        {preview}
      </div>
      <div className="p-6 sm:p-7 lg:px-9">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 id={`${id}-title`} className="text-[2rem] leading-none font-bold tracking-[-0.045em]">
            {title}
          </h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[12.5px] font-semibold shadow-[var(--shadow-rest)]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-go" />
            {status}
          </span>
        </div>
        <p className={`mt-2 text-[14px] font-semibold ${ink}`}>{meta}</p>
        <p className={`mt-3 max-w-[62ch] text-[16px] leading-relaxed ${body}`}>{summary}</p>
        <p className="mt-3 flex max-w-[62ch] gap-2 text-[15px] leading-snug font-semibold">
          <span aria-hidden="true" className={`mt-[0.45em] size-1.5 shrink-0 rounded-full bg-current ${ink}`} />
          {proof}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">{links}</div>
      </div>
    </article>
  );
}

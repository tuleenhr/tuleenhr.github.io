import { ArrowDown, ArrowRight, CornerDownRight } from "lucide-react";
import type { Flow } from "@/content";
import type { CaseTone } from "./CaseStudy";

/** Down arrow between two boxes. */
function Down({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex h-5 w-full max-w-[340px] items-center justify-center text-fg/45 ${className}`}>
      <ArrowDown className="size-4" strokeWidth={2.25} />
    </div>
  );
}

/**
 * "How it works" as real text in boxes, in the site's own type and colours. Groups say whose part is
 * whose (a supplier's boxes are plain and dashed, mine are in the project colour). Phones read it top to
 * bottom; from 768px the groups sit side by side, joined by an arrow, or split by a dashed boundary line
 * (Fiddlie: row-level security). One step can branch off, indented under it (KBT: refuse, don't guess).
 */
export function FlowDiagram({ flow, tone, id }: { flow: Flow; tone: CaseTone; id: string }) {
  const titleId = `${id}-label`;
  return (
    <figure aria-labelledby={titleId} className="min-w-0">
      <figcaption id={titleId} className="mb-4 text-[14px] font-bold text-fg-2">
        {flow.label}
      </figcaption>
      <ol className="list-none md:flex md:items-stretch">
        {flow.groups.map((g, gi) => (
          <li
            key={g.label}
            className={`relative md:min-w-0 md:flex-1 ${
              gi === 0 ? "" : g.boundary ? `md:ml-7 md:border-l-2 md:border-dashed md:pl-7 md:border-current ${tone.ink}` : "md:ml-12"
            }`}
          >
            {gi > 0 && <Down className="md:hidden" />}
            {gi > 0 && !g.boundary && (
              <ArrowRight aria-hidden="true" className="absolute top-[52px] -left-8 hidden size-4 text-fg/45 md:block" strokeWidth={2.25} />
            )}
            {g.boundary && (
              <>
                <p className={`border-t-2 border-dashed border-current pt-2 text-[13.5px] leading-snug font-semibold md:mb-3 md:border-0 md:pt-0 ${tone.ink}`}>
                  {g.boundary}
                </p>
                <Down className="md:hidden" />
              </>
            )}
            <p className={`mb-2 font-mono text-[11.5px] font-semibold tracking-[0.08em] uppercase ${g.kind === "mine" ? tone.ink : "text-fg-2"}`}>
              {g.label}
            </p>
            <ol className="list-none">
              {g.steps.map((s, si) => (
                <li key={s.title}>
                  {si > 0 && <Down />}
                  <div
                    className={`max-w-[340px] rounded-[14px] px-4 py-1.5 ${
                      g.kind === "mine" ? tone.soft : "border border-dashed border-fg/35 bg-white"
                    }`}
                  >
                    <p className="text-[15.5px] leading-snug font-bold text-fg">{s.title}</p>
                    <p className="text-[14px] leading-snug text-fg/75">{s.text}</p>
                  </div>
                  {g.branch?.after === si && (
                    <div className="mt-1.5 flex max-w-[340px] items-start gap-2">
                      <CornerDownRight aria-hidden="true" className="mt-1 ml-4 size-4 shrink-0 text-fg/45" strokeWidth={2.25} />
                      <div className="min-w-0 rounded-[14px] border-2 border-dashed border-fg/30 bg-white px-4 py-1.5">
                        <p className={`text-[15.5px] leading-snug font-bold ${tone.ink}`}>{g.branch.title}</p>
                        <p className="text-[14px] leading-snug text-fg/75">{g.branch.text}</p>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </figure>
  );
}

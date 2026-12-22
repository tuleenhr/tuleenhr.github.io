import { ArrowDown, ArrowRight, CornerDownRight } from "lucide-react";
import type { Flow } from "@/content";
import type { CaseTone } from "./CaseStudy";

const ARROW = "text-fg/60";

/** Down arrow between two boxes. */
function Down({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex h-6 w-full max-w-[360px] items-center justify-center ${ARROW} ${className}`}>
      <ArrowDown className="size-5" strokeWidth={2.75} />
    </div>
  );
}

/**
 * A diagram as real text in boxes, in the site's own type: the project's boxes filled in its colour with
 * a darker border, a supplier's (or the old version's) plain and dashed. Phones read it top to bottom;
 * from 768px the groups sit side by side, joined by an arrow, or split by a dashed boundary (Fiddlie:
 * row-level security). One step can branch off under it. A "facets" group shows its steps as cards in a
 * row with no arrows (they're aspects of one thing, not a sequence). `size="lg"` is the big version.
 */
export function FlowDiagram({ flow, tone, id, size = "md" }: { flow: Flow; tone: CaseTone; id: string; size?: "md" | "lg" }) {
  const titleId = `${id}-label`;
  const lg = size === "lg";
  const box = (kind: "theirs" | "mine") =>
    `rounded-[16px] ${lg ? "px-4 py-3 sm:px-5 sm:py-4" : "px-4 py-2.5"} ${
      kind === "mine" ? `border-2 ${tone.line} ${tone.soft}` : "border-2 border-dashed border-fg/45 bg-white"
    }`;
  const title = lg ? "text-[18px] sm:text-[19px]" : "text-[16px]";
  const text = lg ? "text-[15.5px] sm:text-[16px]" : "text-[14.5px]";

  return (
    <figure aria-labelledby={titleId} className="min-w-0">
      <figcaption id={titleId} className={lg ? "sr-only" : "mb-3 text-[15px] font-bold text-fg"}>
        {flow.label}
      </figcaption>
      <ol className="list-none md:flex md:items-stretch">
        {flow.groups.map((g, gi) => (
          <li
            key={g.label}
            className={`relative md:min-w-0 ${g.facets ? "md:flex-[3]" : "md:flex-1"} ${
              gi === 0 ? "" : g.boundary ? `md:ml-7 md:border-l-2 md:border-dashed md:pl-7 md:border-current ${tone.ink}` : lg ? "md:ml-14" : "md:ml-12"
            }`}
          >
            {gi > 0 && <Down className="md:hidden" />}
            {gi > 0 && !g.boundary && (
              <ArrowRight
                aria-hidden="true"
                className={`absolute hidden md:block ${lg ? "top-[62px] -left-10 size-6" : "top-[52px] -left-9 size-5"} ${ARROW}`}
                strokeWidth={2.75}
              />
            )}
            {g.boundary && (
              <>
                <p className={`border-t-2 border-dashed border-current pt-2 text-[14px] leading-snug font-bold md:mb-3 md:border-0 md:pt-0 ${tone.ink}`}>
                  {g.boundary}
                </p>
                <Down className="md:hidden" />
              </>
            )}
            <p className={`mb-2 text-[14px] font-bold ${g.kind === "mine" ? tone.ink : "text-fg/75"}`}>{g.label}</p>
            <ol className={`list-none ${g.facets ? `grid gap-2.5 sm:gap-3 ${g.steps.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}` : ""}`}>
              {g.steps.map((s, si) => (
                <li key={s.title} className="min-w-0">
                  {si > 0 && !g.facets && <Down />}
                  <div className={`${g.facets ? "h-full" : "max-w-[360px]"} ${s.big ? "grid grid-cols-[104px_minmax(0,1fr)] items-center gap-x-3 sm:block" : ""} ${box(g.kind)}`}>
                    {s.big && (
                      <p className={`font-bold tracking-[-0.03em] whitespace-nowrap sm:mb-1 ${lg ? "text-[1.6rem] leading-none sm:text-[2.1rem]" : "text-[1.5rem] leading-none"} ${g.kind === "mine" ? tone.ink : "text-fg"}`}>
                        {s.big}
                      </p>
                    )}
                    <div>
                      <p className={`${title} leading-snug font-bold text-fg`}>{s.title}</p>
                      <p className={`${text} leading-snug text-fg`}>{s.text}</p>
                    </div>
                  </div>
                  {g.branch?.after === si && (
                    <div className="mt-2 flex max-w-[360px] items-start gap-2">
                      <CornerDownRight aria-hidden="true" className={`mt-1 ml-4 size-5 shrink-0 ${ARROW}`} strokeWidth={2.75} />
                      <div className="min-w-0 rounded-[16px] border-2 border-dashed border-fg/45 bg-white px-4 py-2.5">
                        <p className={`text-[16px] leading-snug font-bold ${tone.ink}`}>{g.branch.title}</p>
                        <p className="text-[14.5px] leading-snug text-fg">{g.branch.text}</p>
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

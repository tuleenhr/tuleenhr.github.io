import { ArrowDown, Mail } from "lucide-react";
import { contact, intro } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { ResumeMenu } from "../ResumeMenu";
import { GitHubIcon, LinkedInIcon } from "../ui";

const LINK_ICONS = { mail: Mail, linkedin: LinkedInIcon, github: GitHubIcon } as const;

/**
 * Optical left alignment for the two name lines. The boxes already share one edge, but Satoshi's
 * "T" and "R" carry different left side-bearings (measured: 0.017em and 0.081em), so without this
 * the "R" of Rowaihy sits visibly to the right of the "T" of Tuleen.
 */
const NAME_INK_OFFSET = ["-0.017em", "-0.081em"];

/**
 * Hero, from 1024px in two columns. Left: what I am, then the name (the anchor, not the whole screen)
 * with a handwritten underline that draws itself under the surname. Right, in order: the school block,
 * the two things I built, where and when I can work, then the buttons and contact links. Stacked below
 * 1024px in the same order.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto max-w-[1344px] pt-7 pb-12 sm:pt-10 sm:pb-14 lg:px-10 lg:pt-14 lg:pb-20 xl:px-14">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:items-start lg:gap-x-10">
          <div className="lg:col-span-6">
            <p className="font-mono text-[12.5px] tracking-[0.14em] text-accent-deep uppercase sm:text-[13px]">{intro.label}</p>
            <h1
              id="hero-title"
              className="mt-3 text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.88] font-bold tracking-[-0.05em] text-[#1e1b22]"
            >
              {intro.name.map((part, i) => (
                <span key={part} className="name-line" style={{ marginLeft: NAME_INK_OFFSET[i] }}>
                  <span className="relative inline-block">
                    {part}
                    {/* A handwritten underline under the surname, in the notes' purple; it draws itself once. */}
                    {i === intro.name.length - 1 && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 300 24"
                        preserveAspectRatio="none"
                        className="name-swoosh pointer-events-none absolute -bottom-[0.2em] left-[0.02em] h-[0.24em] w-[102%] overflow-visible text-accent-deep"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 15C58 7 150 3 296 8" strokeWidth="5" pathLength={1} />
                        <path d="M38 20C112 13 196 12 262 15" strokeWidth="3.5" pathLength={1} />
                      </svg>
                    )}
                  </span>
                  {i < intro.name.length - 1 && " "}
                </span>
              ))}
            </h1>
          </div>

          <div className="mt-2 lg:col-span-6 lg:mt-0">
            {/* Two separate groups, education then experience, each line its own row (15–16px). A school
                name never breaks, and the graduation year never wraps alone. */}
            <div className="space-y-4">
              {[
                { label: intro.schoolLabel, items: intro.school.map((s) => ({ key: s.name, lead: s.name, sep: " — ", text: s.detail })) },
                { label: intro.workLabel, items: intro.proof.map((p) => ({ key: p.lead, lead: p.lead, sep: ", ", text: p.text })) },
              ].map((g, gi) => (
                <div key={g.label} className={gi ? "border-t border-hair-paper pt-4" : ""}>
                  <p className="font-mono text-[12px] tracking-[0.12em] text-fg-2 uppercase">{g.label}</p>
                  <ul aria-label={g.label} className="mt-1.5 space-y-1 text-[15px] leading-[1.45] text-fg sm:text-[16px]">
                    {g.items.map((it) => (
                      <li key={it.key}>
                        <strong className={`font-bold ${gi ? "" : "whitespace-nowrap"}`}>{it.lead}</strong>
                        {it.sep}
                        {it.text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {/* Where and when I can work. */}
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13.5px] font-semibold text-[#2f6b4c] shadow-[var(--shadow-rest)] sm:text-sm">
              <span aria-hidden="true" className="live-dot relative size-2 shrink-0 rounded-full bg-go shadow-[0_0_0_3px_rgb(52_199_123/0.18)]" />
              {intro.status}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ButtonLink href={intro.primary.href} variant="primary">
                {intro.primary.label} <ArrowDown className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ResumeMenu label={intro.resume} variant="light" />
              {/* Email, LinkedIn and GitHub, one tap from the first screen: round buttons like Résumé. */}
              <ul className="flex items-center gap-1.5">
                {contact.links.map((l) => {
                  const Icon = LINK_ICONS[l.icon];
                  const external = l.icon !== "mail";
                  return (
                    <li key={l.href} className="flex">
                      <a
                        href={l.href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        aria-label={external ? `${l.label} (opens in a new tab)` : `${l.label}: ${l.value}`}
                        title={l.value}
                        className="btn group inline-flex rounded-full"
                      >
                        <span className="btn-face inline-flex size-12 items-center justify-center rounded-full border border-fg/25 bg-white/60 text-fg group-hover:border-fg/60 group-hover:bg-white">
                          <Icon className="size-[19px]" />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

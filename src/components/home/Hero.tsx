import { ArrowDown } from "lucide-react";
import { intro } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { HeroFigure } from "../HeroFigure";

/**
 * Optical left alignment for the two name lines. The boxes already share one edge, but Satoshi's
 * "T" and "R" carry different left side-bearings (measured: 0.017em and 0.081em), so without this
 * the "R" of Rowaihy sits visibly to the right of the "T" of Tuleen.
 */
const NAME_INK_OFFSET = ["-0.017em", "-0.081em"];

/**
 * Hero on the 12-column grid: name, intro and actions in columns 1–6; the live KBT fit figure,
 * centred on its own stage, in columns 7–12. Both halves are vertically centred on each other.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="theme-light px-5 pt-10 pb-20 sm:px-8 md:pt-14 lg:pt-16 lg:pb-24 xl:px-12">
      <div className="mx-auto grid max-w-[1344px] items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs tracking-[0.08em] text-fg-2 uppercase">{intro.label}</p>
          <h1
            id="hero-title"
            className="mt-6 text-[clamp(3.6rem,10.5vw,8.75rem)] leading-[0.92] font-bold tracking-[-0.05em] text-[#1e1b22]"
          >
            {intro.name.map((part, i) => (
              <span key={part} className="name-line" style={{ marginLeft: NAME_INK_OFFSET[i] }}>
                <span style={{ animationDelay: `${i * 70}ms` }}>{part}</span>
                {i < intro.name.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-[30rem] text-lg leading-[1.55] text-pretty sm:text-[1.3rem]">{intro.line}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={intro.primary.href} variant="primary">
              {intro.primary.label} <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={intro.secondary.href} variant="secondary">
              {intro.secondary.label}
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-2 border-t border-hair pt-6 text-[15px]">
            {intro.study.map((s) => (
              <li key={s.place}>
                <span className="font-semibold">{s.place}</span>
                <span className="text-fg-2"> · {s.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* The KBT stage: one focal point, the live figure, centred */}
        <div className="hero-media lg:col-span-6">
          <div className="flex justify-center rounded-[24px] bg-wash px-6 py-8 sm:px-12 sm:py-12">
            <div className="w-full max-w-[440px]">
              <HeroFigure />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

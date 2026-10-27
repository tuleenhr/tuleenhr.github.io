import { ArrowDown } from "lucide-react";
import { intro } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { HeroFigure } from "../HeroFigure";
import { ResumeMenu } from "../ResumeMenu";

/**
 * Asymmetric hero: name and intro on the left (7 of 12 columns), the live KBT fit figure on the
 * right, sitting lower than the name. Entrance: the name rises inside a mask (readable from the
 * first frame), then the figure eases in. Both are off with reduced motion (globals.css).
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="theme-light relative z-10 px-4 pt-12 pb-14 sm:px-8 md:pt-16 lg:pt-20 lg:pb-12">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 lg:pt-4">
          <p className="flex items-center gap-3 text-sm font-medium text-fg-2">
            <span aria-hidden="true" className="h-px w-6 bg-accent-deep" />
            {intro.label}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(3.5rem,12.5vw,8.25rem)] leading-[0.9] font-bold tracking-[-0.045em]"
          >
            {intro.name.map((part, i) => (
              <span key={part} className="name-line">
                <span style={{ animationDelay: `${i * 70}ms` }}>{part}</span>
                {i < intro.name.length - 1 && " "}
              </span>
            ))}
          </h1>

          <p className="mt-8 max-w-[34rem] text-xl leading-[1.5] text-pretty sm:text-[1.375rem]">{intro.line}</p>

          <dl className="mt-8 grid max-w-[36rem] gap-x-8 gap-y-3 border-t border-hair pt-5 text-sm sm:grid-cols-2">
            {intro.study.map((s) => (
              <div key={s.place}>
                <dt className="font-semibold">{s.place}</dt>
                <dd className="mt-0.5 text-fg-2">{s.detail}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={intro.primary.href} variant="primary">
              {intro.primary.label} <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ResumeMenu label={intro.resume} variant="light" />
          </div>
        </div>

        <div className="hero-media relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mx-0 lg:mt-20 lg:max-w-none">
          <p
            className="font-hand mb-3 ml-2 text-[1.45rem] leading-none font-medium text-accent-deep lg:absolute lg:-top-11 lg:left-2 lg:mb-0"
            style={{ transform: "rotate(-3deg)" }}
          >
            {intro.note}
          </p>
          <div className="rounded-[30px] bg-wash p-3 sm:p-4">
            <div className="rounded-[24px] border border-hair bg-white p-3 pb-4 shadow-[0_24px_48px_-32px_rgb(20_19_23/0.35)] sm:p-4 sm:pb-5">
              <HeroFigure />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { images, intro } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { HeroFigure } from "../HeroFigure";

/**
 * Hero: the name and intro on the left, the live KBT fit figure as the one main visual on the right.
 * Both name lines share one left edge. Behind the figure, a single real KBT screen (the size result)
 * tilts out past the stage. The name rises in a mask and the stage eases in (off with reduced motion).
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="theme-light relative z-10 overflow-x-clip px-5 pt-10 pb-16 sm:px-8 md:pt-14 lg:pb-20 xl:px-12">
      <div className="mx-auto grid max-w-[1344px] items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs tracking-[0.08em] text-fg-2 uppercase">{intro.label}</p>
          <h1
            id="hero-title"
            className="mt-5 text-[clamp(3.6rem,10.5vw,8.75rem)] leading-[0.92] font-bold tracking-[-0.05em] text-[#1e1b22]"
          >
            {intro.name.map((part, i) => (
              <span key={part} className="name-line">
                <span style={{ animationDelay: `${i * 70}ms` }}>{part}</span>
                {i < intro.name.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-[30rem] text-lg leading-[1.55] text-pretty sm:text-[1.3rem]">{intro.line}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={intro.primary.href} variant="primary">
              {intro.primary.label} <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={intro.secondary.href} variant="secondary">
              {intro.secondary.label}
            </ButtonLink>
          </div>
          <dl className="mt-9 grid max-w-[34rem] gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2">
            {intro.study.map((s) => (
              <div key={s.place}>
                <dt className="font-semibold">{s.place}</dt>
                <dd className="mt-0.5 text-fg-2">{s.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The KBT stage */}
        <div className="hero-media relative lg:col-span-6">
          <p
            className="font-hand relative z-20 mb-3 ml-3 text-[1.6rem] leading-tight font-semibold text-accent-deep sm:ml-12"
            style={{ transform: "rotate(-3deg)" }}
          >
            {intro.note}
          </p>
          <div className="relative rounded-[40px] bg-wash px-4 py-6 sm:px-10 sm:py-10 lg:mr-14">
            <div className="relative z-10 mx-auto max-w-[400px] rotate-[-1.5deg] rounded-[28px] bg-white p-3 pb-4 shadow-[0_44px_80px_-40px_rgb(43_30_80/0.5),0_0_0_1px_rgb(43_40_48/0.05)] sm:p-4 sm:pb-5 lg:mx-0">
              <HeroFigure />
            </div>
            {/* One real KBT screen behind the figure, tilting out past the stage */}
            <div
              aria-hidden="true"
              className="absolute top-12 -right-14 hidden w-[180px] rotate-[6deg] rounded-[30px] bg-[#1e1b22] p-[6px] shadow-[0_34px_60px_-30px_rgb(43_30_80/0.55)] sm:block lg:-right-16 xl:w-[200px]"
            >
              <Image
                src={images.kbtSizeResult.src}
                alt=""
                width={images.kbtSizeResult.width}
                height={images.kbtSizeResult.height}
                sizes="200px"
                className="h-auto w-full rounded-[24px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

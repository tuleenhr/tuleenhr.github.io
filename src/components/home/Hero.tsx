import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { intro } from "@/content";
import { ButtonLink } from "../ButtonLink";
import { Drift } from "../Drift";
import { FitFigure } from "../FitFigure";

/**
 * Optical left alignment for the two name lines. The boxes already share one edge, but Satoshi's
 * "T" and "R" carry different left side-bearings (measured: 0.017em and 0.081em), so without this
 * the "R" of Rowaihy sits visibly to the right of the "T" of Tuleen.
 */
const NAME_INK_OFFSET = ["-0.017em", "-0.081em"];

/**
 * Hero: the name and intro on the left (columns 1–5), and KBT's product stage on the right
 * (columns 6–12, from 1024px): a lilac stage holding the live fit figure in a white KBT app card,
 * with one real screen from the live Hajruss flow on a phone. The phone is the one overlap: it
 * breaks out of the stage's top edge and just over the card's edge, clear of the fit callouts.
 * Below 640px the phone sits above the card instead, beside the handwritten note.
 */
export function Hero() {
  const s = intro.stage;
  return (
    <section aria-labelledby="hero-title" className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto grid max-w-[1344px] gap-x-8 gap-y-7 pt-8 pb-8 sm:pt-12 sm:pb-10 lg:grid-cols-12 lg:items-center lg:pb-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.08em] text-fg-2 uppercase">{intro.label}</p>
          <h1
            id="hero-title"
            className="mt-5 text-[clamp(3.5rem,8.4vw,7.25rem)] leading-[0.9] font-bold tracking-[-0.045em] text-[#1e1b22] lg:mt-6"
          >
            {intro.name.map((part, i) => (
              <span key={part} className="name-line" style={{ marginLeft: NAME_INK_OFFSET[i] }}>
                {part}
                {i < intro.name.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[30rem] text-lg leading-[1.55] text-pretty sm:mt-8 sm:text-[1.25rem]">
            <span className="sm:hidden">{intro.lineShort}</span>
            <span className="hidden sm:inline">{intro.line}</span>
          </p>
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
            <ButtonLink href={intro.primary.href} variant="primary">
              {intro.primary.label} <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={intro.secondary.href} variant="secondary">
              {intro.secondary.label}
            </ButtonLink>
          </div>
        </div>

        <div className="hero-media relative sm:mt-8 lg:col-span-7">
          <div className="relative rounded-[32px] bg-stage px-3 pt-[72px] pb-3 sm:rounded-[44px] sm:p-[6%]">
            {/* The note: in the stage's top band beside the phone below 640px; under the phone, in the
                stage's lower right, from 640px, pointing up at it. */}
            <p className="absolute top-5 left-5 max-w-[13rem] font-hand text-[1.45rem] leading-[0.95] font-semibold text-stage-ink sm:top-auto sm:right-[6%] sm:bottom-[7%] sm:left-auto sm:w-[34%] sm:max-w-none sm:-rotate-2 sm:text-right sm:text-balance sm:text-[clamp(1.35rem,2.1vw,1.85rem)]">
              <svg
                viewBox="0 0 40 50"
                aria-hidden="true"
                className="mb-1 ml-auto mr-[30%] hidden w-9 sm:block"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M30 46 C12 38 6 22 12 5 M5 12 L12 4.5 L18 12" />
              </svg>
              {s.note}
            </p>

            {/* In front of the phone, so the phone tucks behind its right edge and never covers a callout. */}
            <div className="relative z-10 w-full rounded-[24px] bg-white p-3 shadow-[var(--shadow-lift)] sm:w-[64%] sm:rounded-[28px] sm:p-3">
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 px-1.5 pt-1">
                <span className="text-xl font-bold tracking-[-0.03em]">{s.title}</span>
                <span className="text-sm text-fg-2">{s.role}</span>
                <a
                  href={s.status.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex basis-full items-center gap-1.5 text-sm font-medium text-[#2f7d55] hover:underline sm:basis-auto"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-go" />
                  {s.status.label}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
              <FitFigure eager />
            </div>

            {/* The one real product screen: KBT's result in the live Hajruss flow. */}
            <Drift max={10} className="absolute -top-6 right-3 z-20 w-[100px] sm:top-[-7%] sm:right-[17%] sm:z-0 sm:w-[26%]">
              <div className="relative rotate-[4deg] rounded-[20px] bg-[#1e1b22] p-[5px] shadow-[var(--shadow-lift)] sm:rounded-[34px] sm:p-[7px]">
                <Image
                  src={s.phone.src}
                  alt={s.phone.alt}
                  width={s.phone.width}
                  height={s.phone.height}
                  sizes="(min-width: 1024px) 200px, (min-width: 640px) 26vw, 100px"
                  className="block h-auto w-full rounded-[15px] sm:rounded-[27px]"
                />
                {/* A fixed screen from the live flow: it doesn't follow the S / M / L control. */}
                <p className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-fg shadow-[var(--shadow-rest)] sm:text-xs">
                  {s.phone.label}
                </p>
              </div>
            </Drift>
          </div>
        </div>
      </div>
    </section>
  );
}

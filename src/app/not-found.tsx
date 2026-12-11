import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { notFound as copy } from "@/content";

export const metadata: Metadata = {
  title: copy.title,
  robots: { index: false },
};

/**
 * Static export writes this as 404.html, which GitHub Pages serves for unknown paths. Same light
 * gallery style as the rest of the site: a lilac panel like the KBT stage, and a bold heading.
 */
export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="top" className="theme-light px-5 py-10 sm:px-8 sm:py-16 xl:px-12">
        <div className="mx-auto flex min-h-[calc(100svh-4rem-16rem)] max-w-[1240px] flex-col justify-center rounded-[32px] bg-stage px-6 py-14 sm:rounded-[44px] sm:px-12 lg:px-14">
          <p className="font-mono text-[13px] text-stage-ink">{copy.eyebrow}</p>
          <h1 className="isolate mt-3 text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.04] font-bold tracking-[-0.045em] text-balance">
            {copy.heading.before}
            <span className="relative whitespace-nowrap">
              <span aria-hidden="true" className="absolute -inset-x-[0.1em] top-[0.12em] -bottom-[0.04em] -z-10 rounded-[0.14em] bg-white" />
              {copy.heading.highlight}
            </span>
            {copy.heading.after}
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#3a3449]">{copy.body}</p>
          <div className="mt-8">
            <ButtonLink href="/" variant="primary">
              {copy.cta} <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

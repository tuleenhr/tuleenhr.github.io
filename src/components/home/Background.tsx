import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { path, personal } from "@/content";
import { Reveal, SectionTitle } from "../ui";
import { Doodles } from "./Doodles";
import { PhotoGallery } from "./PhotoGallery";

type Row = (typeof path.rows)[number];

/**
 * Background, after the work: About and Journey side by side from 1024px, as plain text on the page
 * (no panels). About is a small portrait and two short paragraphs; Journey is one line per milestone,
 * newest first, with the 2023–2024 entries folded under "Earlier".
 */
export function Background() {
  return (
    <div className="theme-light px-5 sm:px-8 xl:px-12">
      <div className="mx-auto mt-14 grid max-w-[1344px] gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-2">
        <Reveal>
          <About />
        </Reveal>
        <Reveal delay={60}>
          <Journey />
        </Reveal>
      </div>
    </div>
  );
}

function About() {
  const a = personal;
  return (
    <section id="about" aria-labelledby="about-title">
      <SectionTitle id="about-title" number={a.number}>
        {a.heading}
      </SectionTitle>
      <div className="mt-6 flex items-start gap-5 sm:gap-6">
        <Image
          src={a.portrait.src}
          alt={a.portrait.alt}
          width={a.portrait.width}
          height={a.portrait.height}
          sizes="112px"
          className="aspect-[4/5] w-[88px] shrink-0 rounded-[14px] bg-[#e7e1d8] object-cover object-[45%_25%] sm:w-[112px]"
        />
        <div className="min-w-0">
          <p className="text-[1.3rem] leading-[1.15] font-bold tracking-[-0.02em]">{a.hello}</p>
          <p className="mt-2 text-[15.5px] leading-[1.65] text-fg-2">{a.body}</p>
        </div>
      </div>
      <p className="mt-4 text-[15.5px] leading-[1.65] text-fg-2">{a.offClock}</p>
      {/* Outside the paragraph: the gallery renders a <dialog>, which can't sit inside a <p>. */}
      <PhotoGallery className="mt-1 text-[15px]" />
      {/* Building, then the three things in the line above, drawn small. */}
      <Doodles className="mt-4 max-w-[360px]" size="small" />
      <p className="mt-4 text-[13.5px] text-fg-2">{a.languages}</p>
    </section>
  );
}

function Journey() {
  const now = path.rows.filter((r) => !("earlier" in r && r.earlier));
  const earlier = path.rows.filter((r) => "earlier" in r && r.earlier);
  return (
    <section id="journey" aria-labelledby="journey-title">
      <SectionTitle id="journey-title" number={path.number}>
        {path.heading}
      </SectionTitle>
      <ol className="mt-6 border-t border-hair">
        {now.map((r) => (
          <JourneyRow key={r.title} r={r} />
        ))}
      </ol>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 py-3 text-[14.5px] font-semibold text-accent-deep [&::-webkit-details-marker]:hidden">
          {path.earlierLabel} ({earlier.length})
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ol className="border-t border-hair">
          {earlier.map((r) => (
            <JourneyRow key={r.title} r={r} />
          ))}
        </ol>
      </details>
    </section>
  );
}

/** One milestone on one line from 640px: dates, then the role and where. The current role is marked. */
function JourneyRow({ r }: { r: Row }) {
  const current = "current" in r && r.current;
  return (
    <li className="grid gap-x-5 gap-y-0.5 border-b border-hair py-3 sm:grid-cols-[132px_minmax(0,1fr)]">
      <span className="flex items-center gap-2 font-mono text-[12.5px] text-fg-2 sm:pt-[3px]">
        {r.dates}
        {current && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-deep" />}
      </span>
      <span className="text-[15.5px] leading-snug">
        <span className="font-semibold">{r.title}</span>
        <span className="text-fg-2"> · {r.place}</span>
      </span>
    </li>
  );
}

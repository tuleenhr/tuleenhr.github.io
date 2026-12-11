import type { Metadata } from "next";
import { CaseStudyLayout, ClosingText, caseTones } from "@/components/case/CaseStudy";
import { BrowserFrame } from "@/components/BrowserWindows";
import { caseStudyLabels, fiddlieCase as study } from "@/content";

export const metadata: Metadata = {
  title: "Fiddlie · Tuleen Rowaihy",
  description: study.intro,
  alternates: { canonical: "/fiddlie/" },
};

export default function FiddliePage() {
  const tone = caseTones.fiddlie;
  return (
    <CaseStudyLayout
      study={study}
      tone={tone}
      heroVisual={
        // One larger window: the client dashboard, from the header to the "ready for your feedback" card.
        <BrowserFrame shot={{ label: "", image: study.heroImage }} eager sizes="(min-width: 1024px) 500px, 92vw" />
      }
      closing={
        <section aria-labelledby="outcome-title">
          <ClosingText id="outcome-title" label={caseStudyLabels.outcome} tone={tone}>
            {study.outcome.text}
          </ClosingText>
          <p className={`mt-6 max-w-2xl text-[17px] leading-relaxed ${tone.body}`}>{study.outcome.small}</p>
        </section>
      }
    />
  );
}

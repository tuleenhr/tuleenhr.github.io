import type { Metadata } from "next";
import { CaseStudyLayout, caseTones } from "@/components/case/CaseStudy";
import { ReorderDemo } from "@/components/case/FiddlieDemos";
import { fiddlieCase as study } from "@/content";

export const metadata: Metadata = {
  title: "Fiddlie · Tuleen Rowaihy",
  description: study.metaDescription,
  alternates: { canonical: "/fiddlie/" },
};

export default function FiddliePage() {
  return (
    <CaseStudyLayout
      study={study}
      tone={caseTones.fiddlie}
      howVisual={
        // The lanes' drag-to-reorder, live, beside the diagram.
        <figure>
          <ReorderDemo />
          <figcaption className="mt-3 text-[14px] leading-snug text-fg-2">{study.demoCaption}</figcaption>
        </figure>
      }
    />
  );
}

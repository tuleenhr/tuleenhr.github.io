import Image from "next/image";
import { fiddlieDemos, type CaseBlock } from "@/content";
import { PinDemo, ReorderDemo } from "./case/FiddlieDemos";
import { SwipeRow } from "./SwipeRow";

/**
 * "How it works" for the case studies: four steps, each a number, a title, one visual and one line.
 * Four across from 1280px, 2×2 from 768px, and a swipe row with a counter on phones (shorter than
 * stacking all four). Each visual is a crop of the real screen, or, on Fiddlie, a small live demo.
 */
export function HowItWorks({ steps, aspect }: { steps: CaseBlock[]; /** Visual box ratio, e.g. "600 / 640". */ aspect: string }) {
  return (
    <div className="mt-8 md:mt-10">
      <SwipeRow
        label="Steps"
        gridClassName="md:grid-cols-2 md:gap-x-6 md:gap-y-10 xl:grid-cols-4"
        items={steps.map((s, i) => ({
          key: s.title,
          node: (
            <>
              <Visual step={s} aspect={aspect} />
              <p className="mt-5 font-mono text-[15px] text-accent-deep">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-[1.3rem] leading-[1.15] font-bold tracking-[-0.025em]">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#3d3946]">{s.text}</p>
            </>
          ),
        }))}
      />
    </div>
  );
}

function Visual({ step, aspect }: { step: CaseBlock; aspect: string }) {
  const box = "relative overflow-hidden rounded-[18px] border border-hair bg-white";
  if (step.demo) {
    const caption = step.demo === "reorder" ? fiddlieDemos.reorder.label : fiddlieDemos.pins.caption;
    return (
      <div className={box} style={{ aspectRatio: aspect }}>
        {step.demo === "reorder" ? <ReorderDemo tone="embedded" showCaption={false} className="pt-3" /> : <PinDemo />}
        <p className="pointer-events-none absolute top-2.5 left-3 rounded-full bg-[#f4dbe4] px-2.5 py-1 text-[12px] font-semibold text-[#7d2a4b]">
          {caption}
        </p>
      </div>
    );
  }
  const img = step.image!;
  return (
    <div className={box} style={{ aspectRatio: aspect }}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes="(min-width: 1280px) 290px, (min-width: 768px) 45vw, 85vw"
        className="object-cover object-top"
      />
    </div>
  );
}

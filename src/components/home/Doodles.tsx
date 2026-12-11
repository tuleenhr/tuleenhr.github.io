/**
 * Four small hand-drawn scenes for About: a laptop with code on its screen (what I build), then one
 * for each thing in "baking, planning a trip, or halfway through a film": a mixing bowl with a
 * whisk, a suitcase with stickers and a tag, and a popcorn bucket with a ticket. Lilac ink over a
 * slightly offset wash, like a misregistered print. Spread across the card's width. Decorative only.
 */
const INK = "#5b4bb7";
const WASH = "#ddd3fb";

const SCENES = [
  {
    key: "building",
    tilt: "rotate-2",
    wash: <path d="M16.5 15.5c14-.7 28-.7 42 .2.8 8.8.9 17.6.3 26.6-14.2.6-28.2.6-42.3-.2-.6-8.8-.6-17.7 0-26.6Z" />,
    ink: (
      <>
        <path d="M14.6 12.6c14.4-.8 28.6-.8 42.8.2.9 9.4 1 18.8.4 28.4-14.6.6-29 .6-43.4-.2-.6-9.4-.6-18.9.2-28.4Z" />
        <path d="M14.2 41.2 7 52.4c19.4 1.2 38.8 1.2 58.2-.2L58 41" />
        <path d="M7 52.4c.2 1.5 1 2.3 2.5 2.4 17.7.9 35.4.9 53.2-.2 1.4-.1 2.3-.9 2.5-2.3" />
        <path d="M30.4 48.4c3.8-.3 7.6-.3 11.4 0" />
        <path d="M27.6 21.8l-5.4 4.8 5.4 4.8M44.4 21.8l5.4 4.8-5.4 4.8M38.6 19.8l-4.8 13.6" />
      </>
    ),
  },
  {
    key: "baking",
    tilt: "-rotate-3",
    wash: <path d="M10 36c1 11 11 19 27 19.5S62 47 63.5 36Z" />,
    ink: (
      <>
        <path d="M8 33c1 11 11 20 27 20.5S61 45 62 33" />
        <path d="M6 32.6c10-1.6 47-1.8 57.6.2" />
        <path d="M14 31.6c4-2.4 8 1.6 12-.6s8-2 12 .4 9 1.2 13-1" />
        <path d="M50 4.5 43.5 21.2" />
        <path d="M48.4 8.4l2.4 1M47.3 11.2l2.4 1" />
        <path d="M43.4 21.4c-4.6 1.6-7.6 5.6-6.4 8.9M43.4 21.4c-1 4.5 0 8.3 2.9 9.6M43.4 21.4c2.8 3 4.3 6.8 3.8 9.4" />
        <path d="M19.6 24.6c-.8-1.8.9-3.3 2.4-2.2M25.4 22.2c.3-1.7 2.5-2 3.1-.4" />
      </>
    ),
  },
  {
    key: "travel",
    tilt: "rotate-2",
    wash: <path d="M13 24c16-1 32-1 48 .2l.4 30.6c-16 .8-32 .8-48 0Z" />,
    ink: (
      <>
        <path d="M10.5 21c15.9-1 32.2-1 48.7.1 2.6.2 4.1 1.9 4.2 4.5.4 7.6.4 15.2 0 22.8-.2 2.5-1.8 4-4.3 4.1-16.2.8-32.5.8-48.8-.1-2.4-.1-3.9-1.7-4.1-4.1-.5-7.6-.5-15.2 0-22.9.2-2.6 1.8-4.2 4.3-4.4Z" />
        <path d="M27.4 20.8c-.4-3.3-.2-6.2.6-8.9 4.5-.7 9.2-.7 13.9.1.7 2.8.8 5.7.4 8.6" />
        <path d="M20.6 21.6c.5 10.3.5 20.6-.1 31M48.8 21.4c.6 10.4.6 20.8 0 31.2" />
        <circle cx="34.6" cy="36.6" r="5.4" />
        <path d="M32 37.4l5.6-2.4-1.4 4.4" />
        <path d="M52.4 27.4l7 1.2-1.2 6.8-7-1.2Z" />
        <path d="M41.6 14.6c4 2.2 6.6 5.6 7.4 9.8" />
        <path d="M47.6 24.2l5.2-2.2 3.4 8.2-5.2 2.2Z" />
      </>
    ),
  },
  {
    key: "film",
    tilt: "-rotate-2",
    wash: (
      <>
        <path d="M19 29l3.4 26.4 5.2.3L25.4 29ZM35.4 29v27.2h5.2l1.6-27Z" />
        <path d="M18 27c-2.2-3 .4-6.4 3.6-5.4.8-3.8 6-4.4 7.6-1 2-3.2 7-3 7.8.6 3-2.2 7.2.2 6.6 3.6 3 .6 4 3.8 2.2 5.8Z" />
      </>
    ),
    ink: (
      <>
        <path d="M14.5 26.6c11.7-1 23.6-1.1 35.8-.2" />
        <path d="M16 26.8 21.2 57c7.3.9 14.7.9 22.1.1L48.8 26.6" />
        <path d="M24.4 27.2l2.6 30M32.6 26.8v30.8M40.8 27l-2.1 30.2" />
        <path d="M16.4 26c-2.6-3.4.2-7.6 4-6.4.6-4.2 6.4-5 8.2-1.2 2-3.6 7.6-3.4 8.6.6 3.2-2.4 7.8.2 7 4 3.4.6 4.4 4.2 2.4 6.4" />
        <path d="M24.6 14.2c.6-1.8 2.8-1.8 3.2 0M38.4 12.6c1-1.4 3-.8 2.9.9" />
        <path d="M52.6 34.8l11.8 2.6-3.2 15.2-11.8-2.6c1-1.6.4-3.4-1.2-4l1-4.6c1.7-.1 2.9-1.6 2.6-3.4Z" />
        <path d="M54.6 39.6l5.6 1.2M53.6 44.2l5.6 1.2" strokeDasharray="1.6 2.4" />
      </>
    ),
  },
];

export function Doodles({ className = "", size = "regular" }: { className?: string; size?: "regular" | "small" }) {
  return (
    <div aria-hidden="true" className={`flex items-end justify-between gap-3 pr-1 ${className}`}>
      {SCENES.map((s) => (
        <svg key={s.key} viewBox="0 0 72 64" className={`${size === "small" ? "w-[46px]" : "w-[64px]"} overflow-visible ${s.tilt}`} fill="none">
          <g fill={WASH} transform="translate(2.5 2)">
            {s.wash}
          </g>
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {s.ink}
          </g>
        </svg>
      ))}
    </div>
  );
}

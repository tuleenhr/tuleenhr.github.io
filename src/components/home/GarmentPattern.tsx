/**
 * A front-bodice pattern piece in cobalt drafting ink, as printed on a graded pattern sheet: the
 * M cutting line with the S and L lines nested inside and outside it, centre front on the fold,
 * a waist dart, grainline and notches. Decorative only; it carries no measurements.
 * Units are pattern units with centre front at x = 0.
 */
const CUT = "M0 44 C28 44 46 26 50 0 L126 16 C118 46 114 92 148 108 L138 226 C92 230 40 236 0 240";
const INK = "var(--color-cobalt)";
const GRADES = [
  { size: "S", scale: "0.94 0.965", corner: [130, 223], opacity: 0.32 },
  { size: "M", scale: "1 1", corner: [138, 226], opacity: 0.8 },
  { size: "L", scale: "1.06 1.035", corner: [146, 229], opacity: 0.32 },
];

export function GarmentPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="-26 -10 196 262"
      aria-hidden="true"
      className={`overflow-visible font-mono ${className}`}
      fill="none"
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {GRADES.map((g) => (
        <path
          key={g.size}
          d={CUT}
          transform={`translate(0 140) scale(${g.scale}) translate(0 -140)`}
          strokeOpacity={g.opacity}
          strokeWidth={g.size === "M" ? 1.25 : 0.9}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <g strokeOpacity="0.6" strokeWidth="0.9" vectorEffect="non-scaling-stroke">
        {/* Centre front on the fold, and the fold bracket */}
        <path d="M0 44 V240" strokeDasharray="6 3 1 3" />
        <path d="M0 76 H-12 V208 H0 M-4 72 L0 76 L-4 80 M-4 204 L0 208 L-4 212" />
        {/* Waist dart and bust point */}
        <path d="M60 238 L72 142 L86 236 M68 130 h8 M72 126 v8" />
        {/* Grainline */}
        <path d="M104 142 V208 M100 150 L104 142 L108 150 M100 200 L104 208 L108 200" />
        {/* Notches: armhole and side seam */}
        <path d="M121 67 L114 68 M143 167 L136 167" />
      </g>
      <g fill={INK} stroke="none" fontSize="9" letterSpacing="0.06em">
        <text x="14" y="88" fillOpacity="0.85">FRONT BODICE</text>
        <text x="14" y="100" fillOpacity="0.6">CUT 1 ON FOLD</text>
        <text x="-18" y="142" fillOpacity="0.6" transform="rotate(-90 -18 142)" textAnchor="middle">
          PLACE ON FOLD
        </text>
        {GRADES.map((g) => (
          <text key={g.size} x={g.corner[0] + 7} y={g.corner[1] + 3} fillOpacity={g.opacity + 0.15} fontSize="8">
            {g.size}
          </text>
        ))}
      </g>
    </svg>
  );
}

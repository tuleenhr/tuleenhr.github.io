import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { intro } from "@/content";

// Built once into out/og.png (a real .png file, so GitHub Pages serves it as image/png).
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

/**
 * 1200×630 share card in the site's light gallery style: the page's off-white, the hero's label,
 * name and short intro on the left, and KBT's “How it fits” screen on the lilac stage on the right.
 * Satoshi can't be committed (its licence), so the card uses Inter Tight, which can.
 */
export async function GET() {
  const root = process.cwd();
  const [body, figure] = await Promise.all([
    readFile(path.join(root, "src/assets/InterTight-Medium.woff")),
    readFile(path.join(root, "src/assets/kbt-og-phone.png")),
  ]);
  const figureSrc = `data:image/png;base64,${figure.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 56, background: "#FAF9F7", padding: "56px 64px", fontFamily: "Inter Tight", color: "#141317" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, color: "#6B6873", textTransform: "uppercase" }}>{intro.label}</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 18, fontSize: 112, lineHeight: 0.95, letterSpacing: -5 }}>
            {intro.name.map((part) => (
              <span key={part}>{part}</span>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 28, lineHeight: 1.35, color: "#4A4552", maxWidth: 560 }}>{intro.lineShort}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", width: 440, height: 518, paddingTop: 44, overflow: "hidden", borderRadius: 40, background: "#D9CFF8" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only */}
          <img src={figureSrc} width={300} height={634} alt="" />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Inter Tight", data: body, weight: 500, style: "normal" }] },
  );
}

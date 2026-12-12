import type { Metadata, Viewport } from "next";
import { Caveat } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { RevealObserver } from "@/components/RevealObserver";
import { SmoothAnchors } from "@/components/SmoothAnchors";
import { site } from "@/content";
import "./globals.css";

// Satoshi, the primary sans, comes from Fontshare's CSS API (see <head> below). Its licence
// allows self-hosting on our own site but not redistributing the files, and this repo is
// public, so the font files are never committed here.
const SATOSHI_CSS = "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap";
const caveat = Caveat({
  variable: "--font-caveat",
  weight: ["500"],
  subsets: ["latin"],
  display: "swap",
  // Only used for small notes, mostly below the fold.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [{ url: "/og.png", alt: site.ogAlt }],
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${caveat.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        {/* Marks that JS is running so scroll reveals only hide content when they can show it again
            (and un-marks it after 3s if the reveal script never started, e.g. its chunk failed to load).
            Also attaches the Satoshi stylesheet without blocking the first paint (a third-party
            stylesheet in <head> would hold back all text); text shows in the metric-matched
            fallback for a moment, then swaps. <noscript> keeps the font without JS. */}
        <script
          dangerouslySetInnerHTML={{
            // media=print is never render-blocking; it switches to all once loaded.
            __html: `document.documentElement.classList.add('js');setTimeout(function(){if(!document.documentElement.hasAttribute('data-reveal-ready'))document.documentElement.classList.remove('js')},3000);var l=document.createElement('link');l.rel='stylesheet';l.media='print';l.onload=function(){l.media='all'};l.href=${JSON.stringify(SATOSHI_CSS)};document.head.appendChild(l);`,
          }}
        />
        <noscript>
          <link rel="stylesheet" href={SATOSHI_CSS} />
        </noscript>
      </head>
      <body>
        {children}
        <RevealObserver />
        <SmoothAnchors />
        {/* GoatCounter page views and click events; off on localhost and until a site code is set. */}
        <Analytics />
      </body>
    </html>
  );
}

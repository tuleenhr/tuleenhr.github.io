import QRCode from "qrcode";

/**
 * QR code rendered at build time (server component in a static export), so the
 * qrcode package never ships to the browser. Hidden under 768px, where the
 * "Try it live" button does the job.
 */
export async function QrCode({
  url,
  caption,
  className = "",
  captionClassName = "text-fg-2",
}: {
  url: string;
  caption: string;
  className?: string;
  /** Caption colour, for contrast on the section behind it. */
  captionClassName?: string;
}) {
  const svg = await QRCode.toString(url, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#141414", light: "#00000000" },
  });
  return (
    <figure className={`hidden w-[112px] flex-col items-center gap-2 md:flex ${className}`}>
      <div
        className="size-24 rounded-xl bg-white p-2 shadow-[var(--shadow-rest)] [&_svg]:size-full"
        role="img"
        aria-label={`QR code for ${url.replace(/^https:\/\//, "")}`}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <figcaption className={`text-center font-mono text-xs leading-snug ${captionClassName}`}>{caption}</figcaption>
    </figure>
  );
}

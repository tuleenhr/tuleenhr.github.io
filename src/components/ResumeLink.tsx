import { site } from "@/content";

/**
 * "Résumé": one click straight to the US résumé PDF, in a new tab. The same link everywhere, styled
 * for where it sits. (The UK CV is a plain secondary link in the Contact section.)
 */
export function ResumeLink({
  label,
  variant,
  className = "",
  onClick,
}: {
  label: string;
  /** button: outline button on the dark Contact band. light: outline button on light sections.
   *  nav: compact nav item. link: footer link. menu: full-width button in the phone menu. */
  variant: "button" | "light" | "nav" | "link" | "menu";
  className?: string;
  onClick?: () => void;
}) {
  const arrow = <span aria-hidden="true">↗</span>;
  const sr = <span className="sr-only">(PDF, opens in a new tab)</span>;
  const common = { href: site.resume, target: "_blank", rel: "noopener noreferrer", onClick };

  if (variant === "button" || variant === "light") {
    const face =
      variant === "light"
        ? "btn-face inline-flex items-center gap-2 rounded-full border border-fg/25 bg-white/60 px-6 py-3 font-semibold text-fg group-hover:border-fg/60 group-hover:bg-white"
        : "btn-face inline-flex items-center gap-2 rounded-full border border-[#faf8f5]/60 px-4 py-3 text-[15px] font-semibold text-[#faf8f5] group-hover:border-[#faf8f5]";
    return (
      <a {...common} className={`btn group inline-flex rounded-full ${className}`}>
        <span className={face}>
          {label} {arrow}
          {sr}
        </span>
      </a>
    );
  }

  const cls = {
    nav: "inline-flex items-center gap-1 rounded-full px-1 py-1 text-sm font-medium text-fg-2 hover:text-fg",
    link: "inline-flex items-center gap-1 font-semibold decoration-accent decoration-[3px] underline-offset-[5px] hover:underline",
    menu: "flex min-h-11 items-center justify-center gap-1 rounded-full border border-fg/25 bg-white px-4 text-[15px] font-semibold",
  }[variant];
  return (
    <a {...common} className={`${cls} ${className}`}>
      {label} {arrow}
      {sr}
    </a>
  );
}

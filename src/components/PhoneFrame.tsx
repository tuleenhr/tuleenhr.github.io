import type { CSSProperties, ReactNode } from "react";

/** CSS phone mockup (rounded near-black bezel, no device image), with a soft lift shadow. */
export function PhoneFrame({
  children,
  className = "",
  screenStyle,
}: {
  children: ReactNode;
  className?: string;
  screenStyle?: CSSProperties;
}) {
  return (
    <div className={`rounded-[42px] bg-fg p-[9px] shadow-[0_30px_60px_-30px_rgb(43_30_80/0.5)] ${className}`}>
      <div className="relative overflow-hidden rounded-[33px] bg-paper" style={screenStyle}>
        {children}
      </div>
    </div>
  );
}

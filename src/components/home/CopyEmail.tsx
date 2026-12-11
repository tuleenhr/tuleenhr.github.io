"use client";

import { Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { contact } from "@/content";

/** Copies the email address and confirms for 2s (announced politely to screen readers). */
export function CopyEmail({
  email,
  className = "border border-fg/25 bg-white/60 px-4 py-3 text-[15px] text-fg hover:border-fg/60",
}: {
  email: string;
  /** Border, padding and colour; the default suits the light gallery sections. */
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the mailto link still works.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full font-semibold ${className}`}
    >
      {copied ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="copy-check size-4">
          <path d="M5 12.5 9.5 17 19 7.5" pathLength={1} />
        </svg>
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? contact.copyEmail.done : contact.copyEmail.label}</span>
    </button>
  );
}

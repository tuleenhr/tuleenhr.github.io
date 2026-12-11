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
      {/* The "Copied ✓" text carries its own tick */}
      {!copied && <Copy className="size-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? contact.copyEmail.done : contact.copyEmail.label}</span>
    </button>
  );
}

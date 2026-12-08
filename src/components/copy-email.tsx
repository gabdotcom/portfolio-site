"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function CopyEmail({
  email,
  className,
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group inline-flex items-center gap-2 rounded-sm border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors",
        copied
          ? "border-emerald-400/30 bg-emerald-400/[0.07] text-emerald-300"
          : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-cyan-400/30 hover:text-cyan-300",
        className,
      )}
      aria-label={copied ? "Email copied" : `Copy email address ${email}`}
    >
      {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

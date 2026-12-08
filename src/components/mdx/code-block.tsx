"use client";

import { Check, Copy } from "lucide-react";
import {
  isValidElement,
  useState,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

function getText(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getText(node.props.children);
  }
  return "";
}

function getLanguage(node: ReactNode) {
  if (isValidElement<{ className?: string }>(node)) {
    return node.props.className?.match(/language-([\w-]+)/)?.[1];
  }
  return undefined;
}

export function CodeBlock({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const text = getText(children).replace(/\n$/, "");
  const language = getLanguage(children) ?? "cli";

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-block group/code my-5 overflow-hidden rounded-md border border-white/[0.08] bg-[#03070b]">
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-3 py-2">
        <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500">
          <span className="flex gap-1">
            <span className="size-1 rounded-full bg-rose-400/60" />
            <span className="size-1 rounded-full bg-amber-300/60" />
            <span className="size-1 rounded-full bg-emerald-400/60" />
          </span>
          {language}
        </span>
        <button
          type="button"
          onClick={copy}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] transition-colors",
            copied
              ? "border-emerald-400/30 bg-emerald-400/[0.07] text-emerald-300"
              : "border-white/[0.08] text-slate-500 hover:border-cyan-400/30 hover:text-cyan-300",
          )}
          aria-label={copied ? "Copied to clipboard" : "Copy code"}
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-[1.8] text-slate-300">
        {children}
      </pre>
    </div>
  );
}

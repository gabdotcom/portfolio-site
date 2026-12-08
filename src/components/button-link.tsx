import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  external?: boolean;
  download?: boolean;
  icon?: ReactNode;
  ariaLabel?: string;
};

const variants = {
  primary:
    "border border-cyan-200/60 bg-cyan-300 text-[#031016] shadow-[0_0_32px_-12px_rgba(34,211,238,0.8)] hover:bg-cyan-200",
  secondary:
    "border border-white/12 bg-white/[0.035] text-slate-100 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]",
  ghost:
    "border border-transparent text-slate-300 hover:bg-white/[0.045] hover:text-white",
};

const sizes = {
  sm: "h-9 px-3.5 text-[10px]",
  md: "h-11 px-5 text-[11px]",
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  external = false,
  download = false,
  icon,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-sm font-mono font-semibold uppercase tracking-[0.15em] transition-all duration-200",
    variants[variant],
    sizes[size],
    className,
  );

  if (download) {
    return (
      <a href={href} download className={classes} aria-label={ariaLabel}>
        {children}
        {icon}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
      {icon}
    </Link>
  );
}

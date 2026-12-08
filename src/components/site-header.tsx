"use client";

import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/brand-mark";
import { ButtonLink } from "@/components/button-link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#05090e]/85 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent" />
      <div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${site.name} — home`}
        >
          <BrandMark className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="leading-none">
            <span className="block font-mono text-[13px] font-semibold tracking-[0.18em] text-slate-100">
              GAB<span className="text-cyan-400">{"//"}</span>NET
            </span>
            <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.28em] text-slate-500">
              Network portfolio
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                isActive(item.href)
                  ? "text-cyan-300"
                  : "text-slate-400 hover:text-slate-100",
              )}
            >
              {item.label}
              {isActive(item.href) ? (
                <span className="absolute inset-x-4 -bottom-[1px] h-px bg-cyan-400/70" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500 lg:flex">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            {site.status}
          </span>
          {site.resumeUrl ? (
            <ButtonLink
              href={site.resumeUrl}
              external
              size="sm"
              variant="secondary"
              icon={<Download className="size-3.5" />}
            >
              Resume
            </ButtonLink>
          ) : (
            <ButtonLink
              href="/contact"
              size="sm"
              variant="secondary"
              icon={<ArrowUpRight className="size-3.5" />}
            >
              Email me
            </ButtonLink>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-sm border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/30 hover:text-cyan-300 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          "overflow-hidden border-t border-white/[0.06] bg-[#05090e]/98 transition-[max-height,opacity] duration-300 md:hidden",
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="mx-auto flex w-full max-w-[1240px] flex-col gap-1 px-5 py-5 sm:px-8">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center justify-between border-b border-white/[0.05] py-3.5 font-mono text-xs uppercase tracking-[0.16em]",
                isActive(item.href) ? "text-cyan-300" : "text-slate-300",
              )}
            >
              {item.label}
              <ArrowUpRight className="size-3.5 opacity-50" />
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-3">
            <ButtonLink
              href="/contact"
              variant="primary"
              icon={<ArrowUpRight className="size-3.5" />}
            >
              Start a conversation
            </ButtonLink>
            <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              {site.status}
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}

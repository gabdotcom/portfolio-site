"use client";

import { Download, Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/brand-mark";
import { ButtonLink } from "@/components/button-link";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({
    open: false,
    path: pathname,
  });

  // Reset the menu when the route changes without an effect.
  if (menuState.path !== pathname) {
    setMenuState({ open: false, path: pathname });
  }

  const open = menuState.open;
  const setOpen = (value: boolean | ((current: boolean) => boolean)) => {
    setMenuState((current) => ({
      path: pathname,
      open:
        typeof value === "function" ? value(current.open) : value,
    }));
  };

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuState((current) => ({ ...current, open: false }));
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/[0.06] bg-[#05090e]/88 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/55 to-transparent" />
      <div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${site.name} — home`}
          onClick={() => setOpen(false)}
        >
          <BrandMark className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="leading-none">
            <span className="block font-mono text-[12px] font-semibold tracking-[0.17em] text-slate-100">
              GABRIEL REYES
            </span>
            <span className="mt-1 block font-mono text-[7px] uppercase tracking-[0.28em] text-slate-500">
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
                "relative px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
                isActive(item.href)
                  ? "text-sky-300"
                  : "text-slate-400 hover:text-slate-100",
              )}
            >
              {item.label}
              {isActive(item.href) ? (
                <span className="absolute inset-x-3.5 -bottom-[1px] h-px bg-sky-400/70" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <span className="hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500 lg:flex">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            {site.status}
          </span>
          <ButtonLink
            href={site.resumeUrl}
            download
            size="sm"
            icon={<Download className="size-3.5" />}
            ariaLabel="Download Gabriel Reyes's CV as a PDF"
          >
            Download CV
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-sm border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-sky-400/30 hover:text-sky-300 md:hidden"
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
          "border-t border-white/[0.06] bg-[#05090e]/98 transition-[max-height,opacity] duration-300 md:hidden",
          open
            ? "max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain opacity-100"
            : "max-h-0 overflow-hidden opacity-0",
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
                isActive(item.href) ? "text-sky-300" : "text-slate-300",
              )}
            >
              {item.label}
              <span className="font-mono text-[9px] text-slate-600">
                {item.href.startsWith("/#") ? "section" : "page"}
              </span>
            </Link>
          ))}

          <div className="mt-4 grid gap-2.5">
            <ButtonLink
              href={site.resumeUrl}
              download
              icon={<Download className="size-3.5" />}
              ariaLabel="Download Gabriel Reyes's CV as a PDF"
            >
              Download CV
            </ButtonLink>
            <ButtonLink
              href={`mailto:${site.email}`}
              external
              variant="secondary"
              icon={<Mail className="size-3.5" />}
            >
              Email me
            </ButtonLink>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
            <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              {site.status}
            </span>
            <span className="flex items-center gap-3">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Gabriel Reyes on LinkedIn"
                className="text-slate-500 transition-colors hover:text-sky-300"
              >
                <LinkedinIcon className="size-4" />
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Gabriel Reyes on GitHub"
                className="text-slate-500 transition-colors hover:text-sky-300"
              >
                <GithubIcon className="size-4" />
              </a>
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}

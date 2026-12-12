import {
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
} from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/button-link";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { ToolMarquee } from "@/components/tool-marquee";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-64 size-[760px] rounded-full bg-sky-400/[0.13] blur-3xl" />
      <div className="pointer-events-none absolute -left-60 bottom-0 size-[560px] rounded-full bg-emerald-400/[0.045] blur-3xl" />

      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-20">
        <div className="relative z-10">
          <h1 className="hero-name mt-2 whitespace-nowrap font-display text-[clamp(2.35rem,7vw,5.2rem)] font-semibold leading-[0.92] tracking-[-0.065em] text-slate-50">
            Gabriel{" "}
            <span className="text-sky-400 [text-shadow:0_0_48px_rgba(56,189,248,0.22)]">
              Reyes
            </span>
          </h1>

          <p className="hero-rise mt-6 max-w-[600px] text-pretty text-[20px] leading-[1.45] tracking-[-0.015em] text-slate-300 [animation-delay:120ms] sm:text-[24px]">
            IT graduate building toward NOC work. I document Cisco Packet Tracer
            labs with the topology, configs, and verification output. Looking for
            my first NOC role.
          </p>

          <div className="hero-rise mt-7 flex flex-col gap-3 sm:flex-row [animation-delay:220ms]">
            <ButtonLink
              href={site.resumeUrl}
              download
              icon={<Download className="size-3.5" />}
              ariaLabel="Download Gabriel Reyes's CV as a PDF"
            >
              Download CV
            </ButtonLink>
            <ButtonLink
              href="/labs"
              variant="secondary"
              icon={
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              }
            >
              View labs
            </ButtonLink>
          </div>

          <div className="hero-rise mt-8 flex flex-col gap-3 border-t border-white/[0.07] pt-5 font-mono text-[11px] tracking-[0.06em] text-slate-500 [animation-delay:300ms] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
            <span className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="inline-flex items-center gap-2 uppercase tracking-[0.12em]">
                <MapPin className="size-3.5 text-sky-400/80" />
                {site.locationShort}
              </span>
              <span className="inline-flex items-center gap-2 uppercase tracking-[0.12em]">
                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                {site.study}
              </span>
            </span>
            <span className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-1.5 text-sky-300/90 transition-colors hover:text-sky-200"
              >
                {site.email}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-300/90 transition-colors hover:text-sky-200"
              >
                <LinkedinIcon className="size-3.5" />
                LinkedIn
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-300/90 transition-colors hover:text-sky-200"
              >
                <GithubIcon className="size-3.5" />
                GitHub
              </a>
            </span>
          </div>
        </div>

        <div className="hero-rise relative mx-auto w-full max-w-[440px] [animation-delay:160ms] lg:justify-self-end">
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-sky-400/[0.08] blur-3xl" />

          <div className="portrait-frame relative aspect-[4/5] overflow-hidden rounded-[4px] border border-sky-400/30 bg-[#071019] shadow-[0_40px_120px_-46px_rgba(56,189,248,0.42)]">
            <Image
              src="/images/gabriel-reyes-graduation.jpg"
              alt="Gabriel Reyes, BSIT graduate"
              fill
              priority
              sizes="(min-width: 1024px) 440px, (min-width: 640px) 70vw, 92vw"
              className="portrait-photo"
            />
            <div className="portrait-shade" />
            <div className="portrait-vignette" />
            <span className="portrait-scan" />

            <span className="pointer-events-none absolute left-3 top-3 size-6 border-l border-t border-sky-200/65" />
            <span className="pointer-events-none absolute right-3 top-3 size-6 border-r border-t border-sky-200/65" />
            <span className="pointer-events-none absolute bottom-3 left-3 size-6 border-b border-l border-sky-200/65" />
            <span className="pointer-events-none absolute bottom-3 right-3 size-6 border-b border-r border-sky-200/65" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4 pt-16">
              <div className="flex items-center gap-2.5">
                <span className="flex items-end gap-[3px]" aria-hidden="true">
                  <span className="h-2 w-[3px] bg-sky-300/70" />
                  <span className="h-3 w-[3px] bg-sky-300/85" />
                  <span className="h-4 w-[3px] bg-sky-300" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-sky-200/90">
                  Link active
                </span>
              </div>
              <div className="text-right">
                <span className="block font-display text-[28px] font-semibold leading-none tracking-[-0.05em] text-slate-100">
                  GR
                </span>
                <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">
                  2026
                </span>
              </div>
            </div>
          </div>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Gabriel Reyes on LinkedIn"
            className="absolute -right-2 -top-3 inline-flex items-center gap-2 rounded-sm border border-sky-400/25 bg-[#071019]/95 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-200 shadow-[0_12px_40px_-18px_rgba(56,189,248,0.8)] backdrop-blur transition-colors hover:border-sky-400/50 hover:bg-sky-400/[0.08] hover:text-sky-200"
          >
            <LinkedinIcon className="size-4" />
            LinkedIn
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-3 border-y border-white/[0.07] py-4 sm:flex-row sm:items-center sm:gap-6">
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-sky-300/80">
            Tools I use
          </span>
          <ToolMarquee />
        </div>
      </div>
    </section>
  );
}

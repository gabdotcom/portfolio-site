import {
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
  Network,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { StatusPill } from "@/components/status-pill";
import type { LabCardData } from "@/lib/lab-shared";
import { site } from "@/lib/site";

export function Hero({ labs }: { labs: LabCardData[] }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-64 size-[760px] rounded-full bg-sky-400/[0.13] blur-3xl" />
      <div className="pointer-events-none absolute -left-60 bottom-0 size-[560px] rounded-full bg-emerald-400/[0.045] blur-3xl" />

      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-20">
        <div className="relative z-10">
          <div className="hero-rise">
            <StatusPill>{site.status}</StatusPill>
          </div>

          <h1 className="hero-rise mt-7 font-display text-[clamp(3.6rem,10.5vw,6.2rem)] font-semibold leading-[0.88] tracking-[-0.07em] text-slate-50 [animation-delay:60ms]">
            Gabriel
            <span className="block text-sky-400 [text-shadow:0_0_48px_rgba(56,189,248,0.22)]">
              Reyes
            </span>
          </h1>

          <p className="hero-rise mt-7 max-w-[600px] text-pretty text-[21px] leading-[1.4] tracking-[-0.015em] text-slate-300 [animation-delay:120ms] sm:text-[25px]">
            I build, break, and document{" "}
            <span className="text-sky-300">Cisco networks</span> — and I&rsquo;m
            looking for my first NOC role.
          </p>

          <p className="hero-rise mt-4 max-w-[570px] text-pretty text-sm leading-relaxed text-slate-400 [animation-delay:180ms] sm:text-[15px]">
            BSIT graduate based in Makati City. Five Packet Tracer labs with the
            configs, verification output, and the failures left in. Currently
            studying for CCNA 200-301.
          </p>

          <div className="hero-rise mt-7 flex flex-col gap-3 sm:flex-row [animation-delay:240ms]">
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
              icon={<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />}
            >
              View labs
            </ButtonLink>
          </div>

          <div className="hero-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] pt-5 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500 [animation-delay:300ms]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-3 text-sky-400/80" />
              {site.locationShort}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              {site.study}
            </span>
            <span className="inline-flex items-center gap-2">
              <Network className="size-3 text-sky-400/70" />
              5 documented labs
            </span>
          </div>

          <div className="hero-rise mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] tracking-[0.06em] text-slate-500 [animation-delay:340ms]">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-1.5 text-sky-300/90 transition-colors hover:text-sky-200"
            >
              {site.email}
            </a>
            <span className="text-slate-700">/</span>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sky-300/90 transition-colors hover:text-sky-200"
            >
              <LinkedinIcon className="size-3" />
              LinkedIn
            </a>
            <span className="text-slate-700">/</span>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sky-300/90 transition-colors hover:text-sky-200"
            >
              <GithubIcon className="size-3" />
              GitHub
            </a>
          </div>
        </div>

        <div className="hero-rise relative mx-auto w-full max-w-[440px] [animation-delay:160ms] lg:justify-self-end">
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-sky-400/[0.08] blur-3xl" />

          <div className="portrait-frame relative aspect-[4/5] overflow-hidden rounded-[4px] border border-sky-400/30 bg-[#071019] shadow-[0_40px_120px_-46px_rgba(56,189,248,0.42)]">
            <Image
              src="/images/gabriel-reyes.jpg"
              alt="Gabriel Reyes, BSIT graduate and aspiring network operations engineer"
              fill
              priority
              sizes="(min-width: 1024px) 440px, (min-width: 640px) 70vw, 92vw"
              className="portrait-photo"
            />
            <div className="portrait-tint" />
            <div className="portrait-shade" />
            <div className="portrait-vignette" />

            <span className="pointer-events-none absolute left-3 top-3 size-6 border-l border-t border-sky-200/65" />
            <span className="pointer-events-none absolute right-3 top-3 size-6 border-r border-t border-sky-200/65" />
            <span className="pointer-events-none absolute bottom-3 left-3 size-6 border-b border-l border-sky-200/65" />
            <span className="pointer-events-none absolute bottom-3 right-3 size-6 border-b border-r border-sky-200/65" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4 pt-16">
              <div>
                <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-sky-200/90">
                  {site.locationShort}
                </span>
                <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.14em] text-slate-300/80">
                  Network operations
                </span>
              </div>
              <span className="rounded-sm border border-sky-300/30 bg-[#05090e]/60 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-sky-200/90 backdrop-blur">
                CCNA track
              </span>
            </div>
          </div>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="absolute -right-2 -top-3 hidden items-center gap-1.5 rounded-sm border border-white/10 bg-[#071019]/90 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-400 backdrop-blur transition-colors hover:border-sky-400/30 hover:text-sky-300 sm:inline-flex"
          >
            <LinkedinIcon className="size-3" />
            LinkedIn
            <ArrowUpRight className="size-2.5" />
          </a>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 border-y border-white/[0.07] py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-sky-300/80">
            Selected work · index
          </span>

          <div className="hidden flex-wrap items-center gap-x-7 gap-y-2 sm:flex">
            {labs.slice(0, 3).map((lab) => (
              <Link
                key={lab.meta.slug}
                href={`/labs/${lab.meta.slug}`}
                className="group flex items-baseline gap-2 text-[13px] text-slate-300 transition-colors hover:text-sky-200"
              >
                <span>{lab.meta.title}</span>
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-slate-600">
                  {lab.meta.category}
                </span>
              </Link>
            ))}
          </div>

          <Link
            href="/labs"
            className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400 transition-colors hover:text-sky-300"
          >
            All five labs
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

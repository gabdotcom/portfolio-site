import type { Metadata } from "next";
import {
  ArrowUpRight,
  Briefcase,
  Clock,
  Download,
  FileText,
  Mail,
  MapPin,
  Network,
  Phone,
  Send,
  Terminal,
} from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { CopyEmail } from "@/components/copy-email";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { StatusPill } from "@/components/status-pill";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Gabriel Reyes about entry-level NOC and network operations roles, lab walkthroughs, or networking feedback. Email and LinkedIn are the fastest routes.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: "/contact",
    title: `Contact · ${site.name} / Network Portfolio`,
    description:
      "Open to entry-level NOC and network operations roles in Metro Manila. Email, LinkedIn, and the lab archive are the fastest routes.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Contact Gabriel Reyes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact · ${site.name} / Network Portfolio`,
    description:
      "Open to entry-level NOC and network operations roles in Metro Manila. Email, LinkedIn, and the lab archive are the fastest routes.",
    images: ["/og.png"],
  },
};

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
    note: "Best for roles, referrals, and detailed questions.",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "gabriel-reyes",
    href: site.linkedin,
    icon: LinkedinIcon,
    note: "The professional profile and the fastest direct message.",
    external: true,
  },
  {
    label: "GitHub",
    value: site.githubHandle,
    href: site.github,
    icon: GithubIcon,
    note: "Code, lab archive, and commit history.",
    external: true,
  },
  {
    label: "Lab archive",
    value: "networking-labs-portfolio",
    href: site.labRepo,
    icon: Network,
    note: "The raw READMEs, configs, and .pkt files.",
    external: true,
  },
];

const roleCards = [
  {
    icon: Briefcase,
    title: "Roles",
    body: "Entry-level NOC, network operations, junior network engineer, or infrastructure team.",
  },
  {
    icon: Network,
    title: "Labs",
    body: "Walkthroughs, design feedback, or a second opinion on a topology.",
  },
  {
    icon: FileText,
    title: "Handover",
    body: "How the docs are structured, what to add next, or how I can help a team document better.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute -left-32 -top-32 size-[460px] rounded-full bg-sky-400/[0.05] blur-3xl" />
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1fr_400px] lg:items-start">
          <div>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
              <Link href="/" className="transition-colors hover:text-slate-300">
                Home
              </Link>
              <span className="text-slate-700">/</span>
              <span className="text-slate-400">Contact</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <StatusPill>{site.status}</StatusPill>
              <StatusPill tone="accent">{site.study}</StatusPill>
            </div>

            <Reveal>
              <h1 className="mt-5 max-w-2xl text-balance font-display text-4xl font-semibold tracking-[-0.045em] text-slate-100 sm:text-5xl lg:text-[3.6rem]">
                Let&apos;s talk{" "}
                <span className="text-sky-400">networks.</span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-slate-400 sm:text-base">
                I&apos;m open to entry-level NOC and network operations roles in
                Metro Manila, happy to walk through any lab, and always up for
                feedback from people who do this work every day.
              </p>
            </Reveal>

            <div className="mt-8 rounded-md border border-sky-400/20 bg-[#060d14]/80 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                  <Mail className="size-3.5 text-sky-400/70" />
                  Direct line
                </span>
                <CopyEmail email={site.email} />
              </div>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 block break-all font-display text-xl font-semibold tracking-[-0.02em] text-slate-100 transition-colors hover:text-sky-200 sm:text-2xl"
              >
                {site.email}
              </a>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="size-3 text-slate-600" />
                  {site.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3 text-slate-600" />
                  {site.location}
                </span>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
                Usually the fastest route. Include the role, the team, or the
                lab you want to discuss.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.06] pt-4 sm:flex-row">
                <ButtonLink
                  href={`mailto:${site.email}?subject=Entry-level%20NOC%20role`}
                  external
                  size="sm"
                  icon={<Send className="size-3.5" />}
                >
                  Start an email
                </ButtonLink>
                <ButtonLink
                  href={site.resumeUrl}
                  download
                  variant="secondary"
                  size="sm"
                  icon={<Download className="size-3.5" />}
                >
                  Download CV
                </ButtonLink>
                <ButtonLink
                  href={site.linkedin}
                  external
                  variant="secondary"
                  size="sm"
                  icon={<LinkedinIcon className="size-3.5" />}
                >
                  LinkedIn
                </ButtonLink>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {roleCards.map((item) => (
                <div
                  key={item.title}
                  className="rounded-md border border-white/[0.07] bg-[#060d14]/60 p-4"
                >
                  <item.icon className="size-4 text-sky-400/70" />
                  <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-300">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="space-y-4">
              <div className="hud-frame overflow-hidden rounded-md border border-white/[0.08] bg-[#050c12]">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                  <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">
                    <Terminal className="size-3 text-sky-400/70" />
                    open_channels
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-emerald-300">
                    <span className="size-1.5 animate-pulse-dot rounded-full bg-emerald-400" />
                    live
                  </span>
                </div>
                <ul className="divide-y divide-white/[0.05]">
                  {channels.map((channel) => (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="group flex items-start gap-3 px-4 py-4 transition-colors hover:bg-sky-400/[0.03]"
                      >
                        <channel.icon className="mt-0.5 size-4 shrink-0 text-sky-400/70" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block truncate font-mono text-[11px] text-slate-300">
                            {channel.value}
                          </span>
                          <span className="mt-1 block text-[11px] leading-relaxed text-slate-500">
                            {channel.note}
                          </span>
                        </span>
                        <ArrowUpRight className="mt-1 size-3 shrink-0 text-slate-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={site.resumeUrl}
                      download
                      className="group flex items-start gap-3 px-4 py-4 transition-colors hover:bg-sky-400/[0.03]"
                    >
                      <Download className="mt-0.5 size-4 shrink-0 text-sky-400/70" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                          CV
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] text-slate-300">
                          gabriel-reyes-resume.pdf
                        </span>
                        <span className="mt-1 block text-[11px] leading-relaxed text-slate-500">
                          One page, NOC-focused, updated December 2026.
                        </span>
                      </span>
                      <ArrowUpRight className="mt-1 size-3 shrink-0 text-slate-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-md border border-white/[0.07] bg-[#060d14]/70 p-5">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                  <Clock className="size-3.5 text-sky-400/70" />
                  Response time
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-400">
                  Best effort — usually within a couple of days. If it is
                  urgent, put the deadline in the subject line.
                </p>
              </div>

              <div className="rounded-md border border-sky-400/15 bg-sky-400/[0.03] p-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-sky-300/80">
                  message template
                </p>
                <pre className="mt-3 whitespace-pre-wrap font-mono text-[10px] leading-[1.9] text-slate-400">
                  <span className="text-slate-600">subject:</span> entry-level NOC role{"\n"}
                  {"\n"}
                  <span className="text-slate-600">role:</span> {"<title / team>"}{"\n"}
                  <span className="text-slate-600">focus:</span> {"<NOC / routing / switching>"}{"\n"}
                  <span className="text-slate-600">link:</span> {"<job description>"}{"\n"}
                  <span className="text-slate-600">note:</span> {"<anything you want me to see>"}
                </pre>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="hud-frame relative overflow-hidden rounded-md border border-sky-400/15 bg-[#060d14] p-7 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-sky-400/[0.07] blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-sky-300/80">
                  <span className="h-px w-6 bg-sky-400/40" />
                  or start with the evidence
                </div>
                <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-[-0.035em] text-slate-100 sm:text-4xl">
                  The labs are the fastest way to see how I work.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                  Start with the multi-switch trunking lab if you want the
                  widest view, or the SSH lab if security is the immediate
                  focus.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row lg:justify-end">
                <ButtonLink
                  href="/labs"
                  icon={<ArrowUpRight className="size-3.5" />}
                >
                  Explore labs
                </ButtonLink>
                <ButtonLink
                  href={site.github}
                  external
                  variant="secondary"
                  icon={<GithubIcon className="size-3.5" />}
                >
                  GitHub
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

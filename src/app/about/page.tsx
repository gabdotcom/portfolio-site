import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Bug,
  FileText,
  GitBranch,
  Layers,
  Mail,
  Network,
  ShieldCheck,
  Terminal,
  Waypoints,
  Wrench,
} from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { StatusPill } from "@/components/status-pill";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Gabriel is an IT graduate moving from web development into network engineering — studying CCNA, documenting Packet Tracer labs, and building toward cybersecurity.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "profile",
    url: "/about",
    title: "About · Gabriel / Network Portfolio",
    description:
      "An IT graduate moving from web development into network engineering — CCNA in progress, labs documented in public.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "GAB//NET — about Gabriel" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About · Gabriel / Network Portfolio",
    description:
      "An IT graduate moving from web development into network engineering — CCNA in progress, labs documented in public.",
    images: ["/og.png"],
  },
};

const principles = [
  {
    icon: Waypoints,
    title: "Verify, don't assume",
    description:
      "A ping that works is not a design. I check TTLs, trunk tables, MAC tables, and interface states until the packet path is explainable end to end.",
    accent: "text-cyan-300",
    border: "border-cyan-400/20",
  },
  {
    icon: Bug,
    title: "The failure is the lesson",
    description:
      "Expected timeouts and blocked paths are part of the lab. If I can't explain why something failed, I haven't finished learning it.",
    accent: "text-rose-300",
    border: "border-rose-400/20",
  },
  {
    icon: FileText,
    title: "Write for the next person",
    description:
      "Every lab ships with a topology, addressing plan, configs, verification output, and notes. The write-up is the proof of understanding.",
    accent: "text-emerald-300",
    border: "border-emerald-400/20",
  },
];

const documentation = [
  {
    number: "01",
    icon: Layers,
    title: "Design first",
    description:
      "Addressing plan, VLAN map, trunk plan, and the reason each choice exists — before a single command.",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Configure deliberately",
    description:
      "Device by device. If a command is in the config, I can explain what it changes and what breaks without it.",
  },
  {
    number: "03",
    icon: Terminal,
    title: "Verify with output",
    description:
      "Ping and TTL checks, show interfaces trunk, show vlan brief, show ip route — the evidence goes in the README.",
  },
  {
    number: "04",
    icon: GitBranch,
    title: "Publish the artifact",
    description:
      "README, configs, topology image, and the .pkt file land in the public archive as a single reviewable unit.",
  },
];

const coverage = [
  { label: "VLANs & broadcast domains", status: "Documented" },
  { label: "802.1Q trunking", status: "Documented" },
  { label: "Router-on-a-stick", status: "Documented" },
  { label: "SVI & VTY management", status: "Documented" },
  { label: "SSH hardening", status: "Documented" },
  { label: "STP & EtherChannel", status: "Next" },
  { label: "OSPF & dynamic routing", status: "Next" },
  { label: "ACLs & port security", status: "Queued" },
];

const statusStyles: Record<string, string> = {
  Documented: "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300",
  Next: "border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-300",
  Queued: "border-white/[0.08] bg-white/[0.02] text-slate-500",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-emerald-400/[0.035] blur-3xl" />
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1fr_360px] lg:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
              <Link href="/" className="transition-colors hover:text-slate-300">
                Home
              </Link>
              <span className="text-slate-700">/</span>
              <span className="text-slate-400">About</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <StatusPill>{site.status}</StatusPill>
              <StatusPill tone="accent">{site.study}</StatusPill>
            </div>

            <Reveal>
              <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl font-semibold tracking-[-0.045em] text-slate-100 sm:text-5xl lg:text-[3.6rem]">
                From web apps to{" "}
                <span className="text-cyan-300">network paths.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-sm leading-relaxed text-slate-400 sm:text-base">
                I&apos;m {site.name} — an IT graduate with a web development
                background, now studying for CCNA and building a public Packet
                Tracer lab archive. The goal is simple: understand networks from
                the inside, prove it in writing, then move toward defending
                them.
              </p>
              <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-slate-500">
                I&apos;m looking for an entry-level network role — NOC, network
                administration, IT support, or MSP work — where the
                fundamentals matter every day and there is a team to learn
                from.
              </p>
            </Reveal>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <ButtonLink
                href="/labs"
                icon={<ArrowRight className="size-3.5" />}
              >
                See the lab archive
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="secondary"
                icon={<Mail className="size-3.5" />}
              >
                Get in touch
              </ButtonLink>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="hud-frame overflow-hidden rounded-md border border-cyan-400/15 bg-[#050c12] shadow-[0_30px_100px_-50px_rgba(34,211,238,0.35)]">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">
                  <Terminal className="size-3 text-cyan-400/70" />
                  profile.json
                </span>
                <span className="size-1.5 animate-pulse-dot rounded-full bg-emerald-400" />
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[11px] leading-[2] text-slate-400">
                <span className="text-slate-600">{"{"}</span>
                {"\n  "}
                <span className="text-cyan-300">&quot;name&quot;</span>
                <span className="text-slate-600">: </span>
                <span className="text-emerald-300">&quot;{site.name}&quot;</span>
                <span className="text-slate-600">,</span>
                {"\n  "}
                <span className="text-cyan-300">&quot;background&quot;</span>
                <span className="text-slate-600">: </span>
                <span className="text-emerald-300">
                  &quot;IT graduate · web development&quot;
                </span>
                <span className="text-slate-600">,</span>
                {"\n  "}
                <span className="text-cyan-300">&quot;focus&quot;</span>
                <span className="text-slate-600">: </span>
                <span className="text-emerald-300">
                  &quot;CCNA 200-301&quot;
                </span>
                <span className="text-slate-600">,</span>
                {"\n  "}
                <span className="text-cyan-300">&quot;track&quot;</span>
                <span className="text-slate-600">: </span>
                <span className="text-emerald-300">
                  &quot;network engineering → cybersecurity&quot;
                </span>
                <span className="text-slate-600">,</span>
                {"\n  "}
                <span className="text-cyan-300">&quot;status&quot;</span>
                <span className="text-slate-600">: </span>
                <span className="text-emerald-300">
                  &quot;open to entry-level roles&quot;
                </span>
                {"\n"}
                <span className="text-slate-600">{"}"}</span>
              </pre>
              <div className="border-t border-white/[0.07] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                  <span className="size-1 rounded-full bg-cyan-400" />
                  last updated · December 2026
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-white/[0.06] bg-[#040a0f]/60">
        <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="01 / the pivot"
              title="The layer underneath the application."
              description="Web development taught me how systems are assembled. Networking taught me what carries them — and where things actually fail."
            />
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className="space-y-4 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                <p>
                  I started on the application side: building interfaces,
                  shipping features, and learning how much work hides behind a
                  simple request. That background still shapes how I approach
                  infrastructure — I like systems that can be explained,
                  tested, and handed over cleanly.
                </p>
                <p>
                  The move toward networking was deliberate. Every outage,
                  performance problem, and breach eventually lands somewhere
                  below the app. Learning VLANs, trunking, routing, and device
                  management felt like turning over the board and finally
                  seeing how the pieces connect.
                </p>
                <p>
                  Packet Tracer is my workbench. Each lab starts with a design
                  constraint, gets configured device by device, verified with
                  real output, and then deliberately broken so the failure mode
                  is understood. The README is the receipt.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-3 sm:grid-cols-2">
                {principles.map((principle) => (
                  <div
                    key={principle.title}
                    className={`rounded-md border bg-[#060d14]/80 p-5 ${principle.border}`}
                  >
                    <principle.icon className={`size-4 ${principle.accent}`} />
                    <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-slate-100">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="02 / process"
            title="A lab is a small engineering deliverable."
            description="The point is not to collect commands. It is to make a design decision, prove it, and leave something another engineer can review."
          />
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {documentation.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.06}>
              <div className="h-full bg-[#060d14] p-6">
                <div className="flex items-start justify-between">
                  <span className="grid size-9 place-items-center rounded-sm border border-cyan-400/20 bg-cyan-400/[0.06] text-cyan-300">
                    <item.icon className="size-4" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-slate-600">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[#040a0f]/60">
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="03 / current focus"
                title="What is on the bench right now."
                description="CCNA 200-301 is the spine. The labs are how each topic turns from a definition into something I can build and troubleshoot."
              />
              <div className="mt-7 flex flex-wrap gap-2">
                <StatusPill tone="accent">{site.target}</StatusPill>
                <StatusPill>{site.status}</StatusPill>
              </div>
              <div className="mt-7 rounded-md border border-white/[0.07] bg-[#060d14]/80 p-5">
                <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                  <ShieldCheck className="size-3.5 text-cyan-400/70" />
                  Long-term direction
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                  Cybersecurity, approached from the network side. The goal is
                  to defend systems by understanding exactly how they are
                  built, configured, and broken.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-md border border-white/[0.07] bg-[#060d14]/80">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                  <Network className="size-3.5 text-cyan-400/70" />
                  lab coverage map
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-slate-600">
                  not exam progress
                </span>
              </div>
              <ul className="divide-y divide-white/[0.05]">
                {coverage.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <span className="text-[13px] text-slate-300">
                      {item.label}
                    </span>
                    <span
                      className={`shrink-0 rounded-sm border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] ${
                        statusStyles[item.status]
                      }`}
                    >
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-white/[0.07] px-5 py-4">
                <Link
                  href={`${site.labRepo}/blob/main/ROADMAP.md`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500 transition-colors hover:text-cyan-300"
                >
                  Public roadmap
                  <ArrowUpRight className="size-3" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="hud-frame relative overflow-hidden rounded-md border border-cyan-400/15 bg-[#060d14] p-7 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-cyan-400/[0.07] blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300/80">
                  <span className="h-px w-6 bg-cyan-400/40" />
                  04 / next step
                </div>
                <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-[-0.035em] text-slate-100 sm:text-4xl">
                  If the labs look like the work, let&apos;s talk.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                  I&apos;m open to entry-level network roles and happy to walk
                  through any lab — the design choices, the failures, and what
                  I would do differently in production.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row lg:justify-end">
                <ButtonLink
                  href={`mailto:${site.email}`}
                  external
                  icon={<Mail className="size-3.5" />}
                >
                  Email me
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

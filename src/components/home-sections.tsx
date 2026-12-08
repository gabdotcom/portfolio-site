import {
  ArrowRight,
  ArrowUpRight,
  Bug,
  FileText,
  Hammer,
  Mail,
  Network,
  Route,
  Settings2,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { LabCard } from "@/components/lab-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { StatusPill } from "@/components/status-pill";
import type { LabCardData } from "@/lib/lab-shared";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FeaturedLabs({ labs }: { labs: LabCardData[] }) {
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="01 / selected work"
          title="Proof of work, not just a certificate."
          description="Every lab has a topology, working configuration, verification output, and a write-up. Not screenshots and a vague description — the full path from design to proof."
          action={
            <ButtonLink
              href="/labs"
              variant="secondary"
              size="sm"
              icon={<ArrowRight className="size-3.5" />}
            >
              All labs
            </ButtonLink>
          }
        />
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {labs.map((lab, index) => (
          <Reveal key={lab.meta.slug} delay={index * 0.08}>
            <LabCard lab={lab} className="h-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function LabMethod() {
  const steps = [
    {
      number: "01",
      icon: Hammer,
      title: "Build it",
      description:
        "Theory first, then reproduce the topology in Packet Tracer: devices, addressing, VLANs, trunks, routes. No copy-paste without understanding.",
    },
    {
      number: "02",
      icon: Bug,
      title: "Break it on purpose",
      description:
        "Misconfigure a trunk. Prune the management VLAN. Watch the first ping time out. Troubleshooting is the skill interviews actually test.",
    },
    {
      number: "03",
      icon: FileText,
      title: "Document it",
      description:
        "Configs, show output, verification, and what I'd do differently. If I can't explain it in writing, I don't know it yet.",
    },
  ];

  return (
    <section className="border-y border-white/[0.06] bg-[#040a0f]/60">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="02 / method"
            title="Build it. Break it. Document it."
            description="A lab isn't finished when the ping succeeds. It's finished when the failure is understood."
          />
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <div className="group relative h-full bg-[#060d14] p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid size-10 place-items-center rounded-sm border border-cyan-400/20 bg-cyan-400/[0.06] text-cyan-300">
                    <step.icon className="size-4" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-slate-600">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-slate-100">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
                <div className="mt-7 h-px w-full bg-gradient-to-r from-cyan-400/30 via-white/[0.05] to-transparent" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  {
    title: "Switching",
    icon: Network,
    accent: "text-cyan-300",
    tags: ["VLANs", "802.1Q", "Access / trunk", "Native VLAN", "Broadcast domains"],
  },
  {
    title: "Routing",
    icon: Route,
    accent: "text-emerald-300",
    tags: ["Router-on-a-stick", "Subinterfaces", "SVIs", "Inter-VLAN", "Gateways"],
  },
  {
    title: "Management",
    icon: Settings2,
    accent: "text-sky-300",
    tags: ["SVI", "VTY", "Telnet → SSH", "RSA keys", "In-band access"],
  },
  {
    title: "Security",
    icon: ShieldCheck,
    accent: "text-amber-300",
    tags: ["SSHv2", "Device hardening", "Access control", "ACLs next"],
  },
];

export function Toolbox() {
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="03 / toolbox"
          title="The stack behind the labs."
          description="A growing toolkit built around Cisco fundamentals, with a web-development background doing the quiet lifting."
        />
      </Reveal>

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.06}>
              <div className="h-full rounded-md border border-white/[0.07] bg-[#071019]/70 p-5 transition-colors hover:border-cyan-400/20">
                <div className="flex items-center gap-2.5">
                  <group.icon className={cn("size-4", group.accent)} />
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-300">
                    {group.title}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-white/[0.06] bg-white/[0.02] px-2 py-1 font-mono text-[9px] text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="hud-frame flex h-full flex-col rounded-md border border-cyan-400/15 bg-[#050c12] p-5">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                <Terminal className="size-3 text-cyan-400/70" />
                next_in_queue
              </span>
              <span className="size-1.5 animate-pulse-dot rounded-full bg-amber-300" />
            </div>
            <div className="mt-4 flex-1 font-mono text-[11px] leading-[2.1] text-slate-400">
              <p>
                <span className="text-cyan-400">&gt;</span> cat roadmap/next
              </p>
              <p className="text-slate-500">STP &amp; EtherChannel</p>
              <p className="text-slate-500">OSPF &amp; dynamic routing</p>
              <p className="text-slate-500">ACLs &amp; port security</p>
              <p className="text-slate-500">DHCP, NAT, IPv6</p>
              <p className="mt-2 text-emerald-300/80">status: building toward CCNA</p>
            </div>
            <Link
              href={`${site.labRepo}/blob/main/ROADMAP.md`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500 transition-colors hover:text-cyan-300"
            >
              Open the public roadmap
              <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const pathSteps = [
  {
    period: "Before",
    title: "Web development",
    description:
      "Learned how applications are built and shipped. That background still shapes how I document and build this site.",
    status: "done",
  },
  {
    period: "Foundation",
    title: "IT graduate",
    description:
      "A broad IT base — then a deliberate pivot toward the infrastructure layer underneath the applications.",
    status: "done",
  },
  {
    period: "Now",
    title: "CCNA + Packet Tracer",
    description:
      "Studying the CCNA blueprint, rebuilding each topic as a lab, and publishing the evidence in public.",
    status: "current",
  },
  {
    period: "Next",
    title: "Network engineer",
    description:
      "Targeting an entry-level NOC, network admin, IT support, or MSP role where the fundamentals matter every day.",
    status: "next",
  },
  {
    period: "Long term",
    title: "Cybersecurity",
    description:
      "The goal is to defend networks from the inside — by understanding exactly how they are built, configured, and broken.",
    status: "target",
  },
];

export function CareerPath() {
  return (
    <section className="border-y border-white/[0.06] bg-[#040a0f]/60">
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="04 / trajectory"
              title="Web dev roots. Network engineer trajectory."
              description="The path is deliberate: learn the network, prove it in labs, then move toward defending it."
            />
            <div className="mt-7">
              <StatusPill tone="accent">{site.target}</StatusPill>
            </div>
          </div>
        </Reveal>

        <div className="relative">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-cyan-400/50 via-white/[0.08] to-transparent" />
          <div className="space-y-8">
            {pathSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <div className="relative pl-8">
                  <span
                    className={cn(
                      "absolute left-0 top-1.5 size-[15px] rounded-full border",
                      step.status === "current"
                        ? "border-cyan-300 bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.55)]"
                        : step.status === "done"
                          ? "border-emerald-400/50 bg-[#0a1a18]"
                          : "border-slate-600 bg-[#05090e]",
                    )}
                  >
                    {step.status === "done" ? (
                      <span className="absolute inset-[3px] rounded-full bg-emerald-400/70" />
                    ) : null}
                    {step.status === "current" ? (
                      <span className="absolute -inset-1 animate-ping rounded-full border border-cyan-400/30" />
                    ) : null}
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                      {step.period}
                    </span>
                    {step.status === "current" ? (
                      <span className="rounded-sm border border-cyan-400/25 bg-cyan-400/[0.07] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-cyan-300">
                        in progress
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-slate-100">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <div className="hud-frame relative overflow-hidden rounded-md border border-cyan-400/15 bg-[#060d14] p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-cyan-400/[0.07] blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(34,211,238,0.03)_40%,rgba(34,211,238,0.03)_41%,transparent_41%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300/80">
                <span className="h-px w-6 bg-cyan-400/40" />
                05 / the front door
              </div>
              <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-[-0.035em] text-slate-100 sm:text-4xl">
                The lab archive is the proof. This site is the tour.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                The raw READMEs, configs, topology files, and commit history are
                public on GitHub. If you want the short version, start with the
                featured labs. If you want the evidence, pull the source.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink
                href={site.labRepo}
                external
                icon={<ArrowUpRight className="size-3.5" />}
              >
                Lab archive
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
          </div>
        </div>
      </Reveal>
    </section>
  );
}

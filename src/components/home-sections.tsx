import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Bug,
  Building2,
  Download,
  FileText,
  GraduationCap,
  Hammer,
  Mail,
  MapPin,
  Network,
  Route,
  Server,
  Settings2,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { LabCard } from "@/components/lab-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { LabCardData } from "@/lib/lab-shared";
import { timeline } from "@/lib/profile";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FeaturedLabs({ labs }: { labs: LabCardData[] }) {
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="01 / labs"
          title="Selected labs."
          description="Each lab includes the topology, device configs, verification output, and notes on what failed."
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
          <Reveal key={lab.meta.slug} delay={(index % 3) * 70}>
            <LabCard lab={lab} className="h-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const kindLabels = {
  work: "Internship",
  project: "Capstone",
  practice: "Independent practice",
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-white/[0.06] bg-[#040a0f]/60"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="02 / experience"
                title="Experience."
                description="A capstone, an internship, and independent network study."
              />
              <div className="mt-7 rounded-md border border-sky-400/15 bg-[#060d14]/80 p-5">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                  <MapPin className="size-3.5 text-sky-400/70" />
                  Based in
                </div>
                <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-slate-100">
                  {site.location}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                  Open to NOC, network operations, and junior network roles in
                  Metro Manila.
                </p>

                <div className="mt-5 flex flex-col gap-2.5 border-t border-white/[0.06] pt-4 font-mono text-[9px] uppercase tracking-[0.12em]">
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-sky-300"
                  >
                    <Mail className="size-3 text-sky-400/70" />
                    {site.email}
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-sky-300"
                  >
                    <LinkedinIcon className="size-3 text-sky-400/70" />
                    LinkedIn
                  </a>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-sky-300"
                  >
                    <GithubIcon className="size-3 text-sky-400/70" />
                    github.com/{site.githubHandle}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-sky-400/50 via-white/[0.08] to-transparent" />

            <div className="space-y-9">
              {timeline.map((item) => {
                if (item.type === "education") {
                  const education = item.education;

                  return (
                    <Reveal key="education">
                      <div className="relative pl-9">
                        <span className="absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border border-emerald-400/50 bg-[#061019]">
                          <span className="size-1.5 rounded-full bg-emerald-400/80" />
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-emerald-300/80">
                          {education.period}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-slate-100 sm:text-2xl">
                          {education.degree}
                        </h3>
                        <p className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-slate-400">
                          <GraduationCap className="size-3.5 text-slate-500" />
                          {education.school}
                          <span className="text-slate-700">·</span>
                          <span className="text-slate-500">
                            {education.location}
                          </span>
                        </p>
                        <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-slate-400">
                          {education.details}
                        </p>
                      </div>
                    </Reveal>
                  );
                }

                const entry = item.entry;

                return (
                  <Reveal key={`${entry.org}-${entry.role}`}>
                    <div className="relative pl-9">
                      <span className="absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border border-sky-300/60 bg-[#061019]">
                        <span className="size-1.5 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.65)]" />
                      </span>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-sky-300/80">
                          {entry.period}
                        </span>
                        <span className="rounded-sm border border-white/[0.08] bg-white/[0.025] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-slate-500">
                          {kindLabels[entry.kind]}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-slate-100 sm:text-2xl">
                        {entry.role}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[13px] text-slate-400">
                        {entry.kind === "work" ? (
                          <Building2 className="size-3.5 text-slate-500" />
                        ) : entry.kind === "project" ? (
                          <Briefcase className="size-3.5 text-slate-500" />
                        ) : (
                          <Network className="size-3.5 text-slate-500" />
                        )}
                        {entry.org}
                        <span className="text-slate-700">·</span>
                        <span className="text-slate-500">
                          {entry.location}
                        </span>
                      </p>

                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
                        {entry.summary}
                      </p>

                      <ul className="mt-3 max-w-2xl space-y-2">
                        {entry.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="relative pl-4 text-[13px] leading-relaxed text-slate-400 before:absolute before:left-0 before:top-[0.62em] before:size-1 before:rotate-45 before:bg-sky-400/60"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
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
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LabMethod() {
  const steps = [
    {
      number: "01",
      icon: Hammer,
      title: "Build",
      description:
        "Reproduce the topology in Packet Tracer: devices, addressing, VLANs, trunks, and routes. No copy-paste without understanding.",
    },
    {
      number: "02",
      icon: Bug,
      title: "Test",
      description:
        "Check the design with ping, TTL, trunk, VLAN, spanning-tree, and route output. Break it on purpose when that makes the failure easier to see.",
    },
    {
      number: "03",
      icon: FileText,
      title: "Document",
      description:
        "Write down the config, the verification output, and the failure. If I cannot explain it, I keep working.",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="03 / method"
          title="How I work."
          description="Each lab ends with verification output and notes on what failed."
        />
      </Reveal>

      <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">
        {steps.map((step, index) => (
          <Reveal key={step.number} delay={index * 80}>
            <div className="group relative h-full bg-[#060d14] p-6 sm:p-8">
              <div className="flex items-start justify-between">
                <span className="grid size-10 place-items-center rounded-sm border border-sky-400/20 bg-sky-400/[0.06] text-sky-300">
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
              <div className="mt-7 h-px w-full bg-gradient-to-r from-sky-400/30 via-white/[0.05] to-transparent" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const skillGroups = [
  {
    title: "Switching",
    icon: Network,
    accent: "text-sky-300",
    tags: [
      "VLANs",
      "802.1Q",
      "Native VLAN",
      "SVIs",
      "STP / PVST+",
      "VTP",
      "PortFast / BPDU Guard",
      "Trunk troubleshooting",
    ],
  },
  {
    title: "Routing",
    icon: Route,
    accent: "text-emerald-300",
    tags: ["Router-on-a-stick", "Subinterfaces", "Inter-VLAN", "Gateways", "Static routes"],
  },
  {
    title: "Operations",
    icon: Settings2,
    accent: "text-sky-300",
    tags: ["SVI / VTY", "Telnet → SSH", "RSA keys", "Device hardening", "In-band access"],
  },
  {
    title: "Systems & data",
    icon: Server,
    accent: "text-amber-300",
    tags: ["Windows Server", "Linux CLI", "SQL / MySQL", "Validation", "Troubleshooting"],
  },
];

export function Toolbox() {
  return (
    <section className="border-y border-white/[0.06] bg-[#040a0f]/60">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="04 / tools"
            title="Tools and skills."
            description="Networking fundamentals, systems, and full-stack development."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 60}>
                <div className="h-full rounded-md border border-white/[0.07] bg-[#071019]/70 p-5 transition-colors hover:border-sky-400/20">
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

          <Reveal>
            <div className="hud-frame flex h-full flex-col rounded-md border border-sky-400/15 bg-[#050c12] p-5">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                  <Terminal className="size-3 text-sky-400/70" />
                  next_in_queue
                </span>
                <span className="size-1.5 animate-pulse-dot rounded-full bg-amber-300" />
              </div>
              <div className="mt-4 flex-1 font-mono text-[11px] leading-[2.1] text-slate-400">
                <p>
                  <span className="text-sky-400">&gt;</span> cat roadmap/next
                </p>
                <p className="text-slate-500">EtherChannel</p>
                <p className="text-slate-500">OSPF &amp; dynamic routing</p>
                <p className="text-slate-500">ACLs &amp; port security</p>
                <p className="text-slate-500">DHCP, NAT, IPv6</p>
                <p className="mt-2 text-emerald-300/80">status: building toward CCNA</p>
              </div>
              <Link
                href={`${site.labRepo}/blob/main/README.md`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500 transition-colors hover:text-sky-300"
              >
                Browse the lab index
                <ArrowUpRight className="size-3" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const quickFacts = [
  { label: "Based in", value: "Legazpi City, PH" },
  { label: "Education", value: "BSIT · June 2026" },
  { label: "Target", value: "Entry-level NOC" },
  { label: "Studying", value: "CCNA 200-301" },
];

export function AboutPreview() {
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <Reveal>
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-sky-300/80">
              <span className="h-px w-6 bg-sky-400/40" />
              05 / about
            </div>
            <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-[-0.035em] text-slate-100 sm:text-4xl">
              I document what I build.
            </h2>
            <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              <p>
                I started on the application side, building interfaces and
                learning how much work sits behind a simple request. That
                background still shapes how I approach infrastructure.
              </p>
              <p>
                Networking is where the pieces connect. I&rsquo;m studying CCNA
                topics, building Packet Tracer labs, and writing down what broke
                and why. Long term, I want to work in network security.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <ButtonLink
                href="/about"
                icon={<ArrowRight className="size-3.5" />}
              >
                More about me
              </ButtonLink>
              <ButtonLink
                href={site.linkedin}
                external
                variant="secondary"
                icon={<LinkedinIcon className="size-3.5" />}
              >
                LinkedIn
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-white/[0.07] bg-white/[0.07]">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="bg-[#060d14] p-5">
                <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">
                  {fact.label}
                </p>
                <p className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-slate-100">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-md border border-sky-400/15 bg-sky-400/[0.03] p-5">
            <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-sky-300/80">
              <ShieldCheck className="size-3.5" />
              Long-term direction
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
              Network security and infrastructure. I want to understand how
              systems are built, configured, and broken before defending them.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-5 pb-8 pt-4 sm:px-8 sm:pb-12"
    >
      <Reveal>
        <div className="hud-frame relative overflow-hidden rounded-md border border-sky-400/15 bg-[#060d14] p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-sky-400/[0.08] blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(56,189,248,0.035)_40%,rgba(56,189,248,0.035)_41%,transparent_41%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-sky-300/80">
                <span className="h-px w-6 bg-sky-400/40" />
                06 / contact
              </div>
              <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-[-0.035em] text-slate-100 sm:text-4xl">
                Open to entry-level NOC roles in Metro Manila.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                Download the CV or review the labs.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-3 text-sky-400/70" />
                  {site.locationShort}
                </span>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-sky-300/90 transition-colors hover:text-sky-200"
                >
                  <Mail className="size-3" />
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col lg:items-stretch">
              <ButtonLink
                href={site.resumeUrl}
                download
                icon={<Download className="size-3.5" />}
              >
                Download CV
              </ButtonLink>
              <ButtonLink
                href={`mailto:${site.email}?subject=Entry-level%20NOC%20role`}
                external
                variant="secondary"
                icon={<Mail className="size-3.5" />}
              >
                Email me
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="ghost"
                icon={<ArrowUpRight className="size-3.5" />}
              >
                All contact options
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

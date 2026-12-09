import type { Metadata } from "next";
import { ArrowUpRight, FlaskConical, Network, Route } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { GithubIcon } from "@/components/icons";
import { LabsExplorer } from "@/components/labs-explorer";
import { Reveal } from "@/components/reveal";
import { StatusPill } from "@/components/status-pill";
import { getAllLabs } from "@/lib/labs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Five documented Cisco Packet Tracer labs covering VLANs, 802.1Q trunking, router-on-a-stick, in-band management, and SSH hardening.",
  alternates: {
    canonical: "/labs",
  },
  openGraph: {
    type: "website",
    url: "/labs",
    title: `Labs · ${site.name} / Network Portfolio`,
    description:
      "Five documented Cisco Packet Tracer labs covering VLANs, 802.1Q trunking, router-on-a-stick, in-band management, and SSH hardening.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Gabriel Reyes lab archive" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Labs · ${site.name} / Network Portfolio`,
    description:
      "Five documented Cisco Packet Tracer labs covering VLANs, 802.1Q trunking, router-on-a-stick, in-band management, and SSH hardening.",
    images: ["/og.png"],
  },
};

export default function LabsPage() {
  const labs = getAllLabs();
  const cards = labs.map(({ meta, topology }) => ({ meta, topology }));

  const deviceCount = labs.reduce(
    (total, lab) => total + lab.topology.nodes.length,
    0,
  );
  const categories = new Set(labs.map((lab) => lab.meta.category));

  const stats = [
    { value: String(labs.length).padStart(2, "0"), label: "documented labs" },
    { value: String(deviceCount), label: "devices configured" },
    { value: String(categories.size), label: "network domains" },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[440px] rounded-full bg-cyan-400/[0.05] blur-3xl" />
        <div className="mx-auto w-full max-w-[1240px] px-5 pb-14 pt-12 sm:px-8 sm:pt-16">
          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
            <Link href="/" className="transition-colors hover:text-slate-300">
              Home
            </Link>
            <span className="text-slate-700">/</span>
            <span className="text-slate-400">Labs</span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <Reveal>
              <div>
                <StatusPill tone="accent">
                  <FlaskConical className="size-3" />
                  Curated lab archive
                </StatusPill>
                <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl font-semibold tracking-[-0.04em] text-slate-100 sm:text-5xl lg:text-[3.6rem]">
                  Five labs. One growing{" "}
                  <span className="text-cyan-300">network brain.</span>
                </h1>
                <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-slate-400 sm:text-base">
                  Each lab starts with a design decision and ends with proof:
                  the topology, the config, the verification output, and the
                  failure that had to be understood. Start anywhere — the
                  archive is ordered by dependency, not by date.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-white/[0.07] bg-white/[0.07] lg:w-[420px]">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[#060d14] px-4 py-4 sm:px-5 sm:py-5"
                  >
                    <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-slate-100">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-slate-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16">
        <LabsExplorer labs={cards} />

        <Reveal>
          <div className="mt-16 grid gap-6 rounded-md border border-white/[0.07] bg-[#060d14]/70 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-300/80">
                <span className="h-px w-6 bg-cyan-400/40" />
                Source of truth
              </div>
              <h2 className="mt-3 max-w-2xl text-balance font-display text-2xl font-semibold tracking-[-0.03em] text-slate-100">
                The site is the tour. GitHub is the evidence.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                Every lab here maps to a folder in the public archive with the
                original README, configuration file, Packet Tracer file, and
                commit history. Nothing is staged for the website.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-600">
                <span className="flex items-center gap-1.5">
                  <Network className="size-3 text-cyan-400/70" />
                  Labs are dependency-ordered
                </span>
                <span className="flex items-center gap-1.5">
                  <Route className="size-3 text-emerald-400/70" />
                  One concept per lab
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <ButtonLink
                href={site.labRepo}
                external
                icon={<GithubIcon className="size-3.5" />}
              >
                Open the archive
              </ButtonLink>
              <ButtonLink
                href={`${site.labRepo}/blob/main/ROADMAP.md`}
                external
                variant="secondary"
                icon={<ArrowUpRight className="size-3.5" />}
              >
                View roadmap
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
